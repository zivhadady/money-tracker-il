const { sendJson, readJsonBody } = require('./httpHelpers');
const pkg = require('../../package.json');
const vaultService = require('../services/vaultService');
const dashboardService = require('../services/dashboardService');
const transactionService = require('../services/transactionService');
const accountService = require('../services/accountService');
const budgetService = require('../services/budgetService');
const memberService = require('../services/memberService');
const { parseAndImportStatement } = require('../services/importService');
const { otpCoordinator } = require('../services/otpCoordinator');
const { searchOfficialFunds } = require('../services/gemelNetApiService');
const { seedDemoData, clearDemoData } = require('../db/seedService');

/**
 * Pick a set of query-string params as a plain object (missing -> '').
 * `defaults` overrides the empty-string fallback for specific keys.
 */
function pickQuery(searchParams, keys, defaults = {}) {
  const out = {};
  for (const key of keys) {
    out[key] = searchParams.get(key) || defaults[key] || '';
  }
  return out;
}

/**
 * Route table. Each handler receives a context object:
 *   { req, res, url, params, body() }
 * and returns either a payload (sent as 200) or `{ status, payload }`.
 * `:name` segments in the path are captured into `params` (numeric ids as Number).
 */
const routes = [
  // Health & vault (reachable while the vault is locked)
  ['GET', '/api/health', () => ({
    status: 'ok',
    service: pkg.name,
    version: pkg.version,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    vault: vaultService.getVaultStatus()
  })],
  ['GET', '/api/vault/status', () => vaultService.getVaultStatus()],
  ['POST', '/api/vault/setup', async ({ body }) => vaultService.setupVault((await body()).password)],
  ['POST', '/api/vault/unlock', async ({ body }) => vaultService.unlockVault((await body()).password)],
  ['POST', '/api/vault/lock', () => vaultService.lockCurrentVault()],

  // Metadata & dashboard
  ['GET', '/api/meta', () => accountService.getMeta()],
  ['GET', '/api/dashboard', ({ url }) => dashboardService.getDashboardAnalytics(
    pickQuery(url.searchParams, ['month', 'accountId', 'memberId', 'accountType'])
  )],

  // Transactions
  ['GET', '/api/transactions', ({ url }) => transactionService.listTransactions(
    pickQuery(url.searchParams, ['month', 'accountId', 'memberId', 'categoryId', 'flowType', 'search', 'limit'], { limit: 500 })
  )],
  ['POST', '/api/transactions', async ({ body }) => created(transactionService.createTransaction(await body()))],
  ['PATCH', '/api/transactions/:id', async ({ params, body }) =>
    transactionService.updateTransactionCategory(params.id, await body())],
  ['DELETE', '/api/transactions/:id', ({ params }) => transactionService.deleteTransaction(params.id)],

  // Accounts, sync & import
  ['POST', '/api/accounts', async ({ body }) => created(accountService.createAccount(await body()))],
  ['PATCH', '/api/accounts/:id', async ({ params, body }) => accountService.updateAccount(params.id, await body())],
  ['DELETE', '/api/accounts/:id', ({ params }) => accountService.deleteAccount(params.id)],
  ['POST', '/api/accounts/sync', async ({ body }) => {
    const { accountId, monthsBack, showBrowser } = await body();
    return accountService.syncAccounts({ accountId, monthsBack, showBrowser });
  }],
  ['POST', '/api/accounts/import', async ({ body }) => {
    const data = await body();
    if (!data.accountId || !data.content) {
      return { status: 400, payload: { error: 'חסר מזהה חשבון או תוכן קובץ' } };
    }
    const result = parseAndImportStatement({
      accountId: Number(data.accountId),
      content: String(data.content),
      defaultIsExpenseForCreditCard: data.defaultIsExpenseForCreditCard !== false
    });
    return {
      ...result,
      message: `יובאו בהצלחה ${result.importedCount} תנועות חדשות (${result.skippedDuplicates} כפילויות דולגו אוטומטית)`
    };
  }],

  // OTP for 2FA
  ['GET', '/api/otp/pending', () => ({ pending: otpCoordinator.getPendingList() })],
  ['POST', '/api/otp/submit', async ({ body }) => {
    const { accountId, code } = await body();
    if (!otpCoordinator.submitOtp(accountId, code)) {
      return { status: 400, payload: { error: 'לא נמצאה בקשת OTP ממתינה לחשבון זה' } };
    }
    return { submitted: true, message: 'קוד האימות נשלח לבנק! ממשיך במשיכת הנתונים...' };
  }],

  // Provident / pension funds search
  ['GET', '/api/funds/search', async ({ url }) => ({
    funds: await searchOfficialFunds(url.searchParams.get('q') || '', 20)
  })],

  // Household members
  ['POST', '/api/members', async ({ body }) => created(memberService.createMember(await body()))],

  // Budgets & savings goals
  ['GET', '/api/budgets', ({ url }) => budgetService.getBudgets(url.searchParams.get('month') || undefined)],
  ['PATCH', '/api/budgets/category', async ({ body }) => {
    const { categoryId, monthlyBudget } = await body();
    return budgetService.updateCategoryBudget(categoryId, monthlyBudget);
  }],
  ['POST', '/api/budgets/goals', async ({ body }) => created(budgetService.createSavingsGoal(await body()))],
  ['PATCH', '/api/budgets/goals/:id', async ({ params, body }) => budgetService.updateSavingsGoal(params.id, await body())],

  // Demo data
  ['POST', '/api/demo/seed', () => persisted(seedDemoData())],
  ['POST', '/api/demo/clear', () => persisted(clearDemoData())]
].map(([method, path, handler]) => compileRoute(method, path, handler));

function created(payload) {
  return { status: 201, payload };
}

function persisted(result) {
  vaultService.persistVault();
  return result;
}

function compileRoute(method, path, handler) {
  const names = [];
  const pattern = path.replace(/:(\w+)/g, (_, name) => {
    names.push(name);
    return '([^/]+)';
  });
  return { method, regex: new RegExp(`^${pattern}$`), names, handler };
}

function matchRoute(method, pathname) {
  for (const route of routes) {
    if (route.method !== method) continue;
    const match = route.regex.exec(pathname);
    if (!match) continue;
    const params = {};
    route.names.forEach((name, i) => {
      params[name] = name === 'id' ? Number(match[i + 1]) : match[i + 1];
    });
    return { route, params };
  }
  return null;
}

async function handleApi(req, res, parsedUrl) {
  const matched = matchRoute(req.method, parsedUrl.pathname);
  if (!matched) {
    return sendJson(res, 404, { error: 'נתיב API לא נמצא' });
  }

  let cachedBody;
  const result = await matched.route.handler({
    req,
    res,
    url: parsedUrl,
    params: matched.params,
    body: async () => (cachedBody ??= await readJsonBody(req))
  });

  // Handlers return either a bare payload (200) or { status, payload }.
  if (result && typeof result.status === 'number' && 'payload' in result) {
    return sendJson(res, result.status, result.payload);
  }
  return sendJson(res, 200, result);
}

module.exports = {
  handleApi
};
