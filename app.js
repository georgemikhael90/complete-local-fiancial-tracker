const STORAGE_KEY = "fintracker_v1";

const state = {
  accounts: [],
  transactions: [],
  recurring: [],
  adjustments: [],
  mortgagePayments: [],
  autoLoanPayments: [],
  studentLoanPayments: [],
  creditPayments: [],
  transfers: [],
  autoLoan: null,
  studentLoan: null,
  planners: {},
  settings: {
    theme: "sunrise",
    filterMonth: "all",
    filterYear: "all",
    tableColumnOrder: {},
    categories: {},
    lastSaved: null,
    financeSubtab: "all",
    oneDriveClientId: "",
  },
};

const selectors = {
  summaryIncome: document.getElementById("summary-income"),
  summaryExpense: document.getElementById("summary-expense"),
  summaryNet: document.getElementById("summary-net"),
  summaryBalance: document.getElementById("summary-balance"),
  accountForm: document.getElementById("account-form"),
  accountEditId: document.getElementById("account-edit-id"),
  accountName: document.getElementById("account-name"),
  accountType: document.getElementById("account-type"),
  accountOpening: document.getElementById("account-opening"),
  accountSubmit: document.getElementById("account-submit"),
  accountTable: document.getElementById("account-table"),
  incomeForm: document.getElementById("income-form"),
  incomeEditId: document.getElementById("income-edit-id"),
  incomeAmount: document.getElementById("income-amount"),
  incomeTax: document.getElementById("income-tax"),
  incomeDocCamera: document.getElementById("income-doc-camera"),
  incomeDocUpload: document.getElementById("income-doc-upload"),
  incomeDocFile: document.getElementById("income-doc-file"),
  incomeDocStatus: document.getElementById("income-doc-status"),
  incomeCategory: document.getElementById("income-category"),
  incomeSubCategory: document.getElementById("income-subcategory"),
  incomeAccount: document.getElementById("income-account"),
  incomeDatetime: document.getElementById("income-datetime"),
  incomeEffective: document.getElementById("income-effective"),
  incomeNote: document.getElementById("income-note"),
  incomeSubmit: document.getElementById("income-submit"),
  incomeExcludeAccount: document.getElementById("income-exclude-account"),
  incomeTable: document.getElementById("income-table"),
  expenseForm: document.getElementById("expense-form"),
  expenseEditId: document.getElementById("expense-edit-id"),
  expenseAmount: document.getElementById("expense-amount"),
  expenseTax: document.getElementById("expense-tax"),
  expenseDocCamera: document.getElementById("expense-doc-camera"),
  expenseDocUpload: document.getElementById("expense-doc-upload"),
  expenseDocFile: document.getElementById("expense-doc-file"),
  expenseDocStatus: document.getElementById("expense-doc-status"),
  expenseCategory: document.getElementById("expense-category"),
  expenseSubCategory: document.getElementById("expense-subcategory"),
  expenseAccount: document.getElementById("expense-account"),
  expenseDatetime: document.getElementById("expense-datetime"),
  expenseEffective: document.getElementById("expense-effective"),
  expenseNote: document.getElementById("expense-note"),
  expenseSubmit: document.getElementById("expense-submit"),
  expenseExcludeAccount: document.getElementById("expense-exclude-account"),
  expenseMortgageLink: document.getElementById("expense-mortgage-link"),
  expenseMortgageFields: document.getElementById("expense-mortgage-fields"),
  expenseMortgagePrincipal: document.getElementById("expense-mortgage-principal"),
  expenseMortgageInterest: document.getElementById("expense-mortgage-interest"),
  expenseMortgageEscrow: document.getElementById("expense-mortgage-escrow"),
  expenseMortgageHoa: document.getElementById("expense-mortgage-hoa"),
  expenseMortgagePmi: document.getElementById("expense-mortgage-pmi"),
  expenseMortgageReserve: document.getElementById("expense-mortgage-reserve"),
  expenseQuickFilterStudentLoan: document.getElementById("expense-quick-filter-student-loan"),
  expenseTable: document.getElementById("expense-table"),
  adjustmentForm: document.getElementById("adjustment-form"),
  adjustmentEditId: document.getElementById("adjustment-edit-id"),
  adjustmentType: document.getElementById("adjustment-type"),
  adjustmentAmount: document.getElementById("adjustment-amount"),
  adjustmentCategory: document.getElementById("adjustment-category"),
  adjustmentSubCategory: document.getElementById("adjustment-subcategory"),
  adjustmentAccount: document.getElementById("adjustment-account"),
  adjustmentDatetime: document.getElementById("adjustment-datetime"),
  adjustmentEffective: document.getElementById("adjustment-effective"),
  adjustmentNote: document.getElementById("adjustment-note"),
  adjustmentSubmit: document.getElementById("adjustment-submit"),
  adjustmentTable: document.getElementById("adjustment-table"),
  creditPaymentForm: document.getElementById("credit-payment-form"),
  creditPaymentEditId: document.getElementById("credit-payment-edit-id"),
  creditPaymentFrom: document.getElementById("credit-payment-from"),
  creditPaymentTo: document.getElementById("credit-payment-to"),
  creditPaymentAmount: document.getElementById("credit-payment-amount"),
  creditPaymentCategory: document.getElementById("credit-payment-category"),
  creditPaymentSubCategory: document.getElementById("credit-payment-subcategory"),
  creditPaymentDatetime: document.getElementById("credit-payment-datetime"),
  creditPaymentEffective: document.getElementById("credit-payment-effective"),
  creditPaymentNote: document.getElementById("credit-payment-note"),
  creditPaymentSubmit: document.getElementById("credit-payment-submit"),
  creditPaymentTable: document.getElementById("credit-payment-table"),
  transferForm: document.getElementById("transfer-form"),
  transferEditId: document.getElementById("transfer-edit-id"),
  transferFrom: document.getElementById("transfer-from"),
  transferTo: document.getElementById("transfer-to"),
  transferAmount: document.getElementById("transfer-amount"),
  transferCategory: document.getElementById("transfer-category"),
  transferSubCategory: document.getElementById("transfer-subcategory"),
  transferDatetime: document.getElementById("transfer-datetime"),
  transferEffective: document.getElementById("transfer-effective"),
  transferNote: document.getElementById("transfer-note"),
  transferSubmit: document.getElementById("transfer-submit"),
  transferTable: document.getElementById("transfer-table"),
  recurringForm: document.getElementById("recurring-form"),
  recurringEditId: document.getElementById("recurring-edit-id"),
  recurringType: document.getElementById("recurring-type"),
  recurringAmount: document.getElementById("recurring-amount"),
  recurringCategory: document.getElementById("recurring-category"),
  recurringSubCategory: document.getElementById("recurring-subcategory"),
  recurringAccount: document.getElementById("recurring-account"),
  recurringFrequency: document.getElementById("recurring-frequency"),
  recurringInterval: document.getElementById("recurring-interval"),
  recurringStart: document.getElementById("recurring-start"),
  recurringEnd: document.getElementById("recurring-end"),
  recurringNote: document.getElementById("recurring-note"),
  recurringSubmit: document.getElementById("recurring-submit"),
  recurringTable: document.getElementById("recurring-table"),
  resetButton: document.getElementById("reset-data"),
  newUserButton: document.getElementById("new-user"),
  exportJsonButton: document.getElementById("export-json"),
  importJsonButton: document.getElementById("import-json"),
  importJsonFile: document.getElementById("import-json-file"),
  importButton: document.getElementById("import-data"),
  exportButton: document.getElementById("export-data"),
  importFile: document.getElementById("import-file"),
  runRecurring: document.getElementById("run-recurring"),
  themeSelect: document.getElementById("theme-select"),
  filterMonth: document.getElementById("filter-month"),
  filterYear: document.getElementById("filter-year"),
  applyFilter: document.getElementById("apply-filter"),
  clearFilter: document.getElementById("clear-filter"),
  lastSaved: document.getElementById("last-saved"),
  oneDriveClientId: document.getElementById("onedrive-client-id"),
  oneDriveConnect: document.getElementById("onedrive-connect"),
  oneDriveSave: document.getElementById("onedrive-save"),
  oneDriveLoad: document.getElementById("onedrive-load"),
  oneDriveDisconnect: document.getElementById("onedrive-disconnect"),
  oneDriveStatus: document.getElementById("onedrive-status"),
  storageStatus: document.getElementById("storage-status"),
  tabs: Array.from(document.querySelectorAll(".tab")),
  tabPanels: Array.from(document.querySelectorAll(".tab-panel")),
  mortgageForm: document.getElementById("mortgage-form"),
  mortgageLoan: document.getElementById("mortgage-loan"),
  mortgageRate: document.getElementById("mortgage-rate"),
  mortgageRateType: document.getElementById("mortgage-rate-type"),
  mortgageTerm: document.getElementById("mortgage-term"),
  mortgageStart: document.getElementById("mortgage-start"),
  mortgageFrequency: document.getElementById("mortgage-frequency"),
  mortgageExtra: document.getElementById("mortgage-extra"),
  mortgageBudget: document.getElementById("mortgage-budget"),
  mortgageReserve: document.getElementById("mortgage-reserve"),
  escrowEditId: document.getElementById("escrow-edit-id"),
  escrowName: document.getElementById("escrow-name"),
  escrowAmount: document.getElementById("escrow-amount"),
  escrowStart: document.getElementById("escrow-start"),
  escrowEnd: document.getElementById("escrow-end"),
  escrowIncrease: document.getElementById("escrow-increase"),
  escrowSubmit: document.getElementById("escrow-submit"),
  escrowTable: document.getElementById("escrow-table"),
  mortgageHoa: document.getElementById("mortgage-hoa"),
  mortgageHoaFrequency: document.getElementById("mortgage-hoa-frequency"),
  mortgageHoaStart: document.getElementById("mortgage-hoa-start"),
  mortgageHoaEnd: document.getElementById("mortgage-hoa-end"),
  mortgagePmi: document.getElementById("mortgage-pmi"),
  mortgagePmiRate: document.getElementById("mortgage-pmi-rate"),
  mortgagePmiEnd: document.getElementById("mortgage-pmi-end"),
  mortgagePmiEnabled: document.getElementById("mortgage-pmi-enabled"),
  mortgageHoaEnabled: document.getElementById("mortgage-hoa-enabled"),
  mortgageRateDate: document.getElementById("mortgage-rate-date"),
  mortgageRateNew: document.getElementById("mortgage-rate-new"),
  mortgageRateAdd: document.getElementById("mortgage-rate-add"),
  mortgageRateTable: document.getElementById("mortgage-rate-table"),
  mortgageMonthlyPi: document.getElementById("mortgage-monthly-pi"),
  mortgageMonthlyEscrow: document.getElementById("mortgage-monthly-escrow"),
  mortgageMonthlyExtra: document.getElementById("mortgage-monthly-extra"),
  mortgageMonthlyReserve: document.getElementById("mortgage-monthly-reserve"),
  mortgageMonthlyTotal: document.getElementById("mortgage-monthly-total"),
  mortgageMonthlyLeftover: document.getElementById("mortgage-monthly-leftover"),
  mortgageTimeReduced: document.getElementById("mortgage-time-reduced"),
  mortgageTimeRemaining: document.getElementById("mortgage-time-remaining"),
  mortgageTable: document.getElementById("mortgage-table"),
  mortgageExport: document.getElementById("mortgage-export"),
  mortgagePaymentForm: document.getElementById("mortgage-payment-form"),
  mortgagePaymentEditId: document.getElementById("mortgage-payment-edit-id"),
  mortgagePaymentExcludeAccount: document.getElementById("mortgage-payment-exclude-account"),
  mortgagePaymentAccount: document.getElementById("mortgage-payment-account"),
  mortgagePaymentDatetime: document.getElementById("mortgage-payment-datetime"),
  mortgagePaymentTotal: document.getElementById("mortgage-payment-total"),
  mortgagePaymentPrincipal: document.getElementById("mortgage-payment-principal"),
  mortgagePaymentInterest: document.getElementById("mortgage-payment-interest"),
  mortgagePaymentEscrow: document.getElementById("mortgage-payment-escrow"),
  mortgagePaymentHoa: document.getElementById("mortgage-payment-hoa"),
  mortgagePaymentPmi: document.getElementById("mortgage-payment-pmi"),
  mortgagePaymentReserve: document.getElementById("mortgage-payment-reserve"),
  mortgagePaymentNote: document.getElementById("mortgage-payment-note"),
  mortgagePaymentSubmit: document.getElementById("mortgage-payment-submit"),
  mortgagePaymentTable: document.getElementById("mortgage-payment-table"),
  mortgageEnableEdits: document.getElementById("mortgage-enable-edits"),
  mortgageAutoAllocate: document.getElementById("mortgage-auto-allocate"),
  mortgagePerPaymentView: document.getElementById("mortgage-per-payment-view"),
  mortgageStartFromLoan: document.getElementById("mortgage-start-from-loan"),
  mortgageExportSchedule: document.getElementById("mortgage-export-schedule"),
  autoLoanForm: document.getElementById("auto-loan-form"),
  autoLoanVehiclePrice: document.getElementById("auto-loan-vehicle-price"),
  autoLoanDownPayment: document.getElementById("auto-loan-down-payment"),
  autoLoanTradeValue: document.getElementById("auto-loan-trade-value"),
  autoLoanTradePayoff: document.getElementById("auto-loan-trade-payoff"),
  autoLoanRebate: document.getElementById("auto-loan-rebate"),
  autoLoanSalesTaxRate: document.getElementById("auto-loan-sales-tax-rate"),
  autoLoanTitleFee: document.getElementById("auto-loan-title-fee"),
  autoLoanRegistrationFee: document.getElementById("auto-loan-registration-fee"),
  autoLoanDocFee: document.getElementById("auto-loan-doc-fee"),
  autoLoanOtherFee: document.getElementById("auto-loan-other-fee"),
  autoLoanGap: document.getElementById("auto-loan-gap"),
  autoLoanWarranty: document.getElementById("auto-loan-warranty"),
  autoLoanApr: document.getElementById("auto-loan-apr"),
  autoLoanTermMonths: document.getElementById("auto-loan-term-months"),
  autoLoanFirstPaymentDate: document.getElementById("auto-loan-first-payment-date"),
  autoLoanFrequency: document.getElementById("auto-loan-frequency"),
  autoLoanExtraPrincipal: document.getElementById("auto-loan-extra-principal"),
  autoLoanMonthlyBudget: document.getElementById("auto-loan-monthly-budget"),
  autoLoanAmountFinanced: document.getElementById("auto-loan-amount-financed"),
  autoLoanEstimatedPayment: document.getElementById("auto-loan-estimated-payment"),
  autoLoanMonthlyEquivalent: document.getElementById("auto-loan-monthly-equivalent"),
  autoLoanTotalInterest: document.getElementById("auto-loan-total-interest"),
  autoLoanTotalCost: document.getElementById("auto-loan-total-cost"),
  autoLoanMonthlyLeftover: document.getElementById("auto-loan-monthly-leftover"),
  autoLoanTimeRemaining: document.getElementById("auto-loan-time-remaining"),
  autoLoanTimeReduced: document.getElementById("auto-loan-time-reduced"),
  autoLoanTable: document.getElementById("auto-loan-table"),
  autoLoanChartBreakdown: document.getElementById("auto-loan-chart-breakdown"),
  autoLoanChartBalance: document.getElementById("auto-loan-chart-balance"),
  autoLoanPaymentForm: document.getElementById("auto-loan-payment-form"),
  autoLoanPaymentEditId: document.getElementById("auto-loan-payment-edit-id"),
  autoLoanPaymentExcludeAccount: document.getElementById("auto-loan-payment-exclude-account"),
  autoLoanPaymentAccount: document.getElementById("auto-loan-payment-account"),
  autoLoanPaymentDatetime: document.getElementById("auto-loan-payment-datetime"),
  autoLoanPaymentTotal: document.getElementById("auto-loan-payment-total"),
  autoLoanPaymentPrincipal: document.getElementById("auto-loan-payment-principal"),
  autoLoanPaymentInterest: document.getElementById("auto-loan-payment-interest"),
  autoLoanPaymentExtraPrincipal: document.getElementById("auto-loan-payment-extra-principal"),
  autoLoanPaymentNote: document.getElementById("auto-loan-payment-note"),
  autoLoanPaymentSubmit: document.getElementById("auto-loan-payment-submit"),
  autoLoanPaymentTable: document.getElementById("auto-loan-payment-table"),
  autoLoanEnableEdits: document.getElementById("auto-loan-enable-edits"),
  autoLoanAutoAllocate: document.getElementById("auto-loan-auto-allocate"),
  studentLoanForm: document.getElementById("student-loan-form"),
  studentLoanProgram: document.getElementById("student-loan-program"),
  studentLoanPrincipal: document.getElementById("student-loan-principal"),
  studentLoanRate: document.getElementById("student-loan-rate"),
  studentLoanOriginationRate: document.getElementById("student-loan-origination-rate"),
  studentLoanFinanceFee: document.getElementById("student-loan-finance-fee"),
  studentLoanDisbursementDate: document.getElementById("student-loan-disbursement-date"),
  studentLoanInSchoolMonths: document.getElementById("student-loan-in-school-months"),
  studentLoanGraceMonths: document.getElementById("student-loan-grace-months"),
  studentLoanDefermentMonths: document.getElementById("student-loan-deferment-months"),
  studentLoanSubsidizedInterest: document.getElementById("student-loan-subsidized-interest"),
  studentLoanAccrueDeferment: document.getElementById("student-loan-accrue-deferment"),
  studentLoanCapitalizeInterest: document.getElementById("student-loan-capitalize-interest"),
  studentLoanPlan: document.getElementById("student-loan-plan"),
  studentLoanTermYears: document.getElementById("student-loan-term-years"),
  studentLoanExtraPayment: document.getElementById("student-loan-extra-payment"),
  studentLoanMonthlyBudget: document.getElementById("student-loan-monthly-budget"),
  studentLoanGraduatedIncrease: document.getElementById("student-loan-graduated-increase"),
  studentLoanForgivenessMonths: document.getElementById("student-loan-forgiveness-months"),
  studentLoanIdrFields: document.getElementById("student-loan-idr-fields"),
  studentLoanAgi: document.getElementById("student-loan-agi"),
  studentLoanFamilySize: document.getElementById("student-loan-family-size"),
  studentLoanPovertyGuideline: document.getElementById("student-loan-poverty-guideline"),
  studentLoanPovertyMultiplier: document.getElementById("student-loan-poverty-multiplier"),
  studentLoanIdrPercent: document.getElementById("student-loan-idr-percent"),
  studentLoanStartBalance: document.getElementById("student-loan-start-balance"),
  studentLoanEstimatedPayment: document.getElementById("student-loan-estimated-payment"),
  studentLoanTotalInterest: document.getElementById("student-loan-total-interest"),
  studentLoanTotalPaid: document.getElementById("student-loan-total-paid"),
  studentLoanForgiven: document.getElementById("student-loan-forgiven"),
  studentLoanMonthlyLeftover: document.getElementById("student-loan-monthly-leftover"),
  studentLoanTimeRemaining: document.getElementById("student-loan-time-remaining"),
  studentLoanTimeReduced: document.getElementById("student-loan-time-reduced"),
  studentLoanTable: document.getElementById("student-loan-table"),
  studentLoanChartBreakdown: document.getElementById("student-loan-chart-breakdown"),
  studentLoanChartBalance: document.getElementById("student-loan-chart-balance"),
  studentLoanPaymentForm: document.getElementById("student-loan-payment-form"),
  studentLoanPaymentEditId: document.getElementById("student-loan-payment-edit-id"),
  studentLoanPaymentExcludeAccount: document.getElementById("student-loan-payment-exclude-account"),
  studentLoanPaymentAccount: document.getElementById("student-loan-payment-account"),
  studentLoanPaymentDatetime: document.getElementById("student-loan-payment-datetime"),
  studentLoanPaymentTotal: document.getElementById("student-loan-payment-total"),
  studentLoanPaymentPrincipal: document.getElementById("student-loan-payment-principal"),
  studentLoanPaymentInterest: document.getElementById("student-loan-payment-interest"),
  studentLoanPaymentExtra: document.getElementById("student-loan-payment-extra"),
  studentLoanPaymentNote: document.getElementById("student-loan-payment-note"),
  studentLoanPaymentSubmit: document.getElementById("student-loan-payment-submit"),
  studentLoanPaymentTable: document.getElementById("student-loan-payment-table"),
  studentLoanEnableEdits: document.getElementById("student-loan-enable-edits"),
  studentLoanAutoAllocate: document.getElementById("student-loan-auto-allocate"),
  plannerDebtForm: document.getElementById("planner-debt-form"),
  plannerDebtStrategy: document.getElementById("planner-debt-strategy"),
  plannerDebtExtra: document.getElementById("planner-debt-extra"),
  plannerDebtMaxMonths: document.getElementById("planner-debt-max-months"),
  plannerDebtMonths: document.getElementById("planner-debt-months"),
  plannerDebtInterest: document.getElementById("planner-debt-interest"),
  plannerDebtSavings: document.getElementById("planner-debt-savings"),
  plannerDebtChartBalance: document.getElementById("planner-debt-chart-balance"),
  plannerDebtChartPaid: document.getElementById("planner-debt-chart-paid"),
  plannerNetworthForm: document.getElementById("planner-networth-form"),
  plannerNetworthMonths: document.getElementById("planner-networth-months"),
  plannerNetworthAssets: document.getElementById("planner-networth-assets"),
  plannerNetworthLiabilities: document.getElementById("planner-networth-liabilities"),
  plannerNetworthCurrent: document.getElementById("planner-networth-current"),
  plannerNetworthChartMain: document.getElementById("planner-networth-chart-main"),
  plannerEmergencyForm: document.getElementById("planner-emergency-form"),
  plannerEmergencyTargetMonths: document.getElementById("planner-emergency-target-months"),
  plannerEmergencyCurrent: document.getElementById("planner-emergency-current"),
  plannerEmergencyExpenses: document.getElementById("planner-emergency-expenses"),
  plannerEmergencyContrib: document.getElementById("planner-emergency-contrib"),
  plannerEmergencyApy: document.getElementById("planner-emergency-apy"),
  plannerEmergencyTarget: document.getElementById("planner-emergency-target"),
  plannerEmergencyGap: document.getElementById("planner-emergency-gap"),
  plannerEmergencyTime: document.getElementById("planner-emergency-time"),
  plannerEmergencyChart: document.getElementById("planner-emergency-chart"),
  plannerRetirementForm: document.getElementById("planner-retirement-form"),
  plannerRetireAgeCurrent: document.getElementById("planner-retire-age-current"),
  plannerRetireAgeTarget: document.getElementById("planner-retire-age-target"),
  plannerRetireBalance: document.getElementById("planner-retire-balance"),
  plannerRetireContrib: document.getElementById("planner-retire-contrib"),
  plannerRetireSalary: document.getElementById("planner-retire-salary"),
  plannerRetireMatchRate: document.getElementById("planner-retire-match-rate"),
  plannerRetireMatchCap: document.getElementById("planner-retire-match-cap"),
  plannerRetireReturn: document.getElementById("planner-retire-return"),
  plannerRetireInflation: document.getElementById("planner-retire-inflation"),
  plannerRetireSalaryGrowth: document.getElementById("planner-retire-salary-growth"),
  plannerRetireIncomeTarget: document.getElementById("planner-retire-income-target"),
  plannerRetireProjected: document.getElementById("planner-retire-projected"),
  plannerRetireReal: document.getElementById("planner-retire-real"),
  plannerRetireRequired: document.getElementById("planner-retire-required"),
  plannerRetireGap: document.getElementById("planner-retire-gap"),
  plannerRetireChart: document.getElementById("planner-retire-chart"),
  plannerSinkingForm: document.getElementById("planner-sinking-form"),
  plannerSinkingLines: document.getElementById("planner-sinking-lines"),
  plannerSinkingNeed: document.getElementById("planner-sinking-need"),
  plannerSinkingMonthly: document.getElementById("planner-sinking-monthly"),
  plannerSinkingChart: document.getElementById("planner-sinking-chart"),
  plannerSinkingTable: document.getElementById("planner-sinking-table"),
  plannerTaxForm: document.getElementById("planner-tax-form"),
  plannerTaxStatus: document.getElementById("planner-tax-status"),
  plannerTaxIncome: document.getElementById("planner-tax-income"),
  plannerTaxPretax: document.getElementById("planner-tax-pretax"),
  plannerTaxAdjustments: document.getElementById("planner-tax-adjustments"),
  plannerTaxCredits: document.getElementById("planner-tax-credits"),
  plannerTaxStateRate: document.getElementById("planner-tax-state-rate"),
  plannerTaxTaxable: document.getElementById("planner-tax-taxable"),
  plannerTaxFederal: document.getElementById("planner-tax-federal"),
  plannerTaxState: document.getElementById("planner-tax-state"),
  plannerTaxNet: document.getElementById("planner-tax-net"),
  plannerTaxChart: document.getElementById("planner-tax-chart"),
  plannerCashflowForm: document.getElementById("planner-cashflow-form"),
  plannerCashflowMonths: document.getElementById("planner-cashflow-months"),
  plannerCashflowOpening: document.getElementById("planner-cashflow-opening"),
  plannerCashflowIncomeGrowth: document.getElementById("planner-cashflow-income-growth"),
  plannerCashflowExpenseGrowth: document.getElementById("planner-cashflow-expense-growth"),
  plannerCashflow30: document.getElementById("planner-cashflow-30"),
  plannerCashflow60: document.getElementById("planner-cashflow-60"),
  plannerCashflow90: document.getElementById("planner-cashflow-90"),
  plannerCashflowChart: document.getElementById("planner-cashflow-chart"),
};

let charts = {
  flow: null,
  categories: null,
  accounts: null,
  mortgageBreakdown: null,
  mortgageBalance: null,
  autoLoanBreakdown: null,
  autoLoanBalance: null,
  studentLoanBreakdown: null,
  studentLoanBalance: null,
  plannerDebtBalance: null,
  plannerDebtPaid: null,
  plannerNetWorth: null,
  plannerEmergency: null,
  plannerRetirement: null,
  plannerSinking: null,
  plannerTax: null,
  plannerCashflow: null,
};

let expandedPanel = null;
let panelExpandBackdrop = null;
const activeColumnDrag = {
  tableId: null,
  column: null,
};

const tableColumnFilters = {
  "account-table": [],
  "income-table": [],
  "expense-table": [],
  "adjustment-table": [],
  "credit-payment-table": [],
  "transfer-table": [],
  "recurring-table": [],
  "mortgage-table": [],
};

const tableSortState = {
  "account-table": { column: null, direction: "asc" },
  "income-table": { column: null, direction: "asc" },
  "expense-table": { column: null, direction: "asc" },
  "adjustment-table": { column: null, direction: "asc" },
  "credit-payment-table": { column: null, direction: "asc" },
  "transfer-table": { column: null, direction: "asc" },
  "recurring-table": { column: null, direction: "asc" },
  "mortgage-table": { column: null, direction: "asc" },
};

const tableFilterSourceRows = {
  "account-table": [],
  "income-table": [],
  "expense-table": [],
  "adjustment-table": [],
  "credit-payment-table": [],
  "transfer-table": [],
  "recurring-table": [],
  "mortgage-table": [],
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const EXCEL_DEVELOPER_FOOTER = "Developed by George Mikhael, you can contact me for further improvement email me : georgemikhael@hotmail.co.uk";
const ONEDRIVE_AUTH_KEY = "fintracker_onedrive_auth_v1";
const ONEDRIVE_SCOPES = "openid profile offline_access User.Read Files.ReadWrite.AppFolder";
const ONEDRIVE_AUTH_URL = "https://login.microsoftonline.com/common/oauth2/v2.0/authorize";
const ONEDRIVE_TOKEN_URL = "https://login.microsoftonline.com/common/oauth2/v2.0/token";
const ONEDRIVE_FILE_PATH = "PersonalFinancialTracker/finance-data-latest.json";
const ONEDRIVE_FILE_ENDPOINT = `https://graph.microsoft.com/v1.0/me/drive/special/approot:/${ONEDRIVE_FILE_PATH}:/content`;
const ONEDRIVE_PROFILE_ENDPOINT = "https://graph.microsoft.com/v1.0/me?$select=displayName,userPrincipalName";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DEFAULT_FINANCE_CATEGORY_OPTIONS = {
  income: ["Salary", "Bonus", "Freelance", "Interest", "Dividend", "Reimbursement", "Gift", "Other Income"],
  expense: ["Housing", "Utilities", "Groceries", "Transport", "Insurance", "Healthcare", "Debt Payment", "Entertainment", "Education", "Mortgage Payment", "Student Loan Payment", "Other Expense"],
  adjustment: ["Manual Adjustment", "Correction", "Fee Reversal", "Refund", "Chargeback", "Opening Balance Fix"],
  creditPayment: ["Credit Payment", "Debt Paydown", "Card Payoff"],
  transfer: ["Transfer", "Savings Allocation", "Emergency Fund", "Investment Move"],
  recurring: ["Subscription", "Salary", "Rent", "Utilities", "Insurance", "Loan Payment", "Other Recurring"],
};

const oneDriveAuth = {
  clientId: "",
  accessToken: "",
  refreshToken: "",
  expiresAt: 0,
  accountLabel: "",
};

// iOS / mobile detection helpers
function isIOS() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function isMobile() {
  return window.innerWidth <= 900 || isIOS();
}

// WKWebView detection — true when running inside the native iOS app
const isInWebView = !!(
  window.webkit &&
  window.webkit.messageHandlers &&
  window.webkit.messageHandlers.fileDownload
);

const hasNativeOCR = !!(
  window.webkit &&
  window.webkit.messageHandlers &&
  window.webkit.messageHandlers.nativeOCR
);
const nativeOcrPending = new Map();
let tesseractLoadPromise = null;

// File download — routes to native iOS share sheet when in WKWebView,
// otherwise uses a standard browser blob-link download.
function triggerDownload(blob, filename) {
  if (isInWebView) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = (e.target.result || "").split(",")[1] || "";
      window.webkit.messageHandlers.fileDownload.postMessage({
        base64,
        filename,
        mimeType: blob.type || "application/octet-stream",
      });
      setStorageStatus(
        `Storage: Ready to save ${filename}. Pick iCloud Drive, OneDrive, or On My iPhone in Files.`,
        "success"
      );
    };
    reader.readAsDataURL(blob);
    return;
  }
  // Browser / PWA fallback
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 300);
  setStorageStatus(`Storage: Downloaded ${filename}.`, "success");
}

// Excel workbook export — uses XLSX.write + triggerDownload in WKWebView
// (XLSX.writeFile triggers a browser download that WKWebView cannot intercept)
function exportWorkbook(workbook, filename) {
  if (isInWebView) {
    const xlsxData = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob(
      [xlsxData],
      { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }
    );
    triggerDownload(blob, filename);
    return;
  }
  XLSX.writeFile(workbook, filename);
}

function openLocalFilePicker(inputEl) {
  if (!inputEl) return;
  if (typeof inputEl.showPicker === "function") {
    inputEl.showPicker();
    return;
  }
  inputEl.click();
}

function uid() {
  return (crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

function normalizeSubCategory(value) {
  return String(value || "").trim();
}

function categoryWithSub(category, subCategory) {
  const base = String(category || "").trim() || "Uncategorized";
  const sub = normalizeSubCategory(subCategory);
  return sub ? `${base} / ${sub}` : base;
}

function setSelectValueWithFallback(selectEl, value) {
  if (!selectEl) return;
  const normalized = String(value || "").trim();
  if (!normalized) {
    if (selectEl.options.length) selectEl.value = selectEl.options[0].value;
    return;
  }
  const exists = Array.from(selectEl.options).some((option) => option.value === normalized);
  if (!exists) {
    const option = document.createElement("option");
    option.value = normalized;
    option.textContent = normalized;
    selectEl.appendChild(option);
  }
  selectEl.value = normalized;
}

function getCategorySelectByType(type) {
  if (type === "income") return selectors.incomeCategory;
  if (type === "expense") return selectors.expenseCategory;
  if (type === "adjustment") return selectors.adjustmentCategory;
  if (type === "creditPayment") return selectors.creditPaymentCategory;
  if (type === "transfer") return selectors.transferCategory;
  if (type === "recurring") return selectors.recurringCategory;
  return null;
}

function ensureFinanceCategories() {
  if (!state.settings.categories || typeof state.settings.categories !== "object") {
    state.settings.categories = {};
  }
  Object.keys(DEFAULT_FINANCE_CATEGORY_OPTIONS).forEach((type) => {
    const saved = state.settings.categories[type];
    if (Array.isArray(saved) && saved.length) {
      state.settings.categories[type] = saved
        .map((item) => String(item || "").trim())
        .filter((item, index, arr) => item && arr.indexOf(item) === index);
      return;
    }
    state.settings.categories[type] = DEFAULT_FINANCE_CATEGORY_OPTIONS[type].slice();
  });
}

function getCategories(type) {
  ensureFinanceCategories();
  return state.settings.categories[type] || [];
}

function renderCategorySelect(type) {
  const selectEl = getCategorySelectByType(type);
  if (!selectEl) return;
  const options = getCategories(type);
  selectEl.innerHTML = options.map((option) => `<option value="${option}">${option}</option>`).join("");
  if (!options.length) {
    const fallback = document.createElement("option");
    fallback.value = "Uncategorized";
    fallback.textContent = "Uncategorized";
    selectEl.appendChild(fallback);
  }
}

function renderAllCategorySelects() {
  Object.keys(DEFAULT_FINANCE_CATEGORY_OPTIONS).forEach((type) => renderCategorySelect(type));
}

function replaceCategoryInTransactions(type, fromCategory, toCategory) {
  const now = new Date().toISOString();
  state.transactions.forEach((entry) => {
    if (entry.type !== type) return;
    if (String(entry.category || "").trim() !== fromCategory) return;
    entry.category = toCategory;
    entry.updatedAt = now;
  });
}

function migrateCategoryRecords(type, fromCategory, toCategory) {
  if (!fromCategory || !toCategory || fromCategory === toCategory) return;
  const now = new Date().toISOString();

  if (type === "income" || type === "expense") {
    replaceCategoryInTransactions(type, fromCategory, toCategory);
    return;
  }

  if (type === "adjustment") {
    state.adjustments.forEach((entry) => {
      if (String(entry.category || "").trim() !== fromCategory) return;
      entry.category = toCategory;
      entry.updatedAt = now;
    });
    return;
  }

  if (type === "recurring") {
    state.recurring.forEach((entry) => {
      if (String(entry.category || "").trim() !== fromCategory) return;
      entry.category = toCategory;
    });
    return;
  }

  if (type === "creditPayment") {
    state.creditPayments.forEach((item) => {
      if (String(item.category || "").trim() !== fromCategory) return;
      item.category = toCategory;
      item.updatedAt = now;
      const expenseTx = state.transactions.find((entry) => entry.id === item.expenseId);
      if (expenseTx) {
        expenseTx.category = toCategory;
        expenseTx.updatedAt = now;
      }
      const incomeTx = state.transactions.find((entry) => entry.id === item.incomeId);
      if (incomeTx) {
        incomeTx.category = toCategory;
        incomeTx.updatedAt = now;
      }
    });
    return;
  }

  if (type === "transfer") {
    state.transfers.forEach((item) => {
      if (String(item.category || "").trim() !== fromCategory) return;
      item.category = toCategory;
      item.updatedAt = now;
      const expenseTx = state.transactions.find((entry) => entry.id === item.expenseId);
      if (expenseTx) {
        expenseTx.category = toCategory;
        expenseTx.updatedAt = now;
      }
      const incomeTx = state.transactions.find((entry) => entry.id === item.incomeId);
      if (incomeTx) {
        incomeTx.category = toCategory;
        incomeTx.updatedAt = now;
      }
    });
  }
}

function initCategoryActionControls() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category-action]");
    if (!button) return;
    const action = button.dataset.categoryAction;
    const container = button.closest("[data-category-type]");
    if (!container) return;
    const type = container.dataset.categoryType;
    if (!type) return;
    ensureFinanceCategories();
    const categories = getCategories(type);
    const selectEl = getCategorySelectByType(type);
    if (!selectEl) return;

    if (action === "add") {
      const label = prompt("New category name:");
      const next = String(label || "").trim();
      if (!next) return;
      if (categories.includes(next)) {
        alert("Category already exists.");
        return;
      }
      state.settings.categories[type].push(next);
      renderCategorySelect(type);
      selectEl.value = next;
      saveState();
      return;
    }

    const selected = String(selectEl.value || "").trim();
    if (!selected) return;

    if (action === "edit") {
      const label = prompt("Rename category:", selected);
      const next = String(label || "").trim();
      if (!next || next === selected) return;
      if (categories.includes(next)) {
        alert("Category already exists.");
        return;
      }
      migrateCategoryRecords(type, selected, next);
      state.settings.categories[type] = categories.map((item) => (item === selected ? next : item));
      renderCategorySelect(type);
      selectEl.value = next;
      saveState();
      populateFilterOptions();
      renderAll();
      return;
    }

    if (action === "remove") {
      if (!confirm(`Remove category "${selected}"?`)) return;
      state.settings.categories[type] = categories.filter((item) => item !== selected);
      if (!state.settings.categories[type].length) {
        state.settings.categories[type] = DEFAULT_FINANCE_CATEGORY_OPTIONS[type].slice(0, 1);
      }
      const replacement = state.settings.categories[type][0];
      migrateCategoryRecords(type, selected, replacement);
      renderCategorySelect(type);
      saveState();
      populateFilterOptions();
      renderAll();
    }
  });
}

function initFinanceCategorySelects() {
  ensureFinanceCategories();
  renderAllCategorySelects();
}

function refreshFinanceCategorySelects() {
  const pairs = [
    [selectors.incomeCategory, selectors.incomeCategory ? selectors.incomeCategory.value : ""],
    [selectors.expenseCategory, selectors.expenseCategory ? selectors.expenseCategory.value : ""],
    [selectors.adjustmentCategory, selectors.adjustmentCategory ? selectors.adjustmentCategory.value : ""],
    [selectors.creditPaymentCategory, selectors.creditPaymentCategory ? selectors.creditPaymentCategory.value : ""],
    [selectors.transferCategory, selectors.transferCategory ? selectors.transferCategory.value : ""],
    [selectors.recurringCategory, selectors.recurringCategory ? selectors.recurringCategory.value : ""],
  ];
  renderAllCategorySelects();
  pairs.forEach(([selectEl, value]) => {
    setSelectValueWithFallback(selectEl, value);
  });
}

function syncFinanceFormHeights() {
  const financePanel = document.querySelector('.tab-panel[data-panel="finance"]');
  if (!financePanel || !financePanel.classList.contains("active")) return;
  const targetFormIds = [
    "account-form",
    "income-form",
    "expense-form",
    "adjustment-form",
    "credit-payment-form",
    "transfer-form",
    "recurring-form",
  ];
  const forms = targetFormIds
    .map((id) => document.getElementById(id))
    .filter((form) => form && financePanel.contains(form));
  const allPanels = Array.from(new Set(forms.map((form) => form.closest(".panel")).filter(Boolean)));
  if (!allPanels.length) return;

  allPanels.forEach((panel) => {
    panel.style.minHeight = "";
  });

  const panels = allPanels.filter((panel) => !panel.classList.contains("finance-section-hidden"));
  if (!panels.length) return;

  const tallestPanelHeight = Math.max(...panels.map((panel) => panel.scrollHeight), 0);
  if (tallestPanelHeight <= 0) return;
  panels.forEach((panel) => {
    panel.style.minHeight = `${tallestPanelHeight}px`;
  });
}

function nowLocalInput() {
  const now = new Date();
  return toLocalInputValue(now);
}

function toLocalInputValue(date) {
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

function todayDateInput() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().slice(0, 10);
}

function setStorageStatus(message, tone) {
  if (!selectors.storageStatus) return;
  selectors.storageStatus.textContent = message;
  selectors.storageStatus.classList.remove("meta-error", "meta-success");
  if (tone === "error") selectors.storageStatus.classList.add("meta-error");
  if (tone === "success") selectors.storageStatus.classList.add("meta-success");
}

function setDocCaptureStatus(type, message, tone) {
  const target = type === "income" ? selectors.incomeDocStatus : selectors.expenseDocStatus;
  if (!target) return;
  target.textContent = message;
  target.classList.remove("meta-error", "meta-success");
  if (tone === "error") target.classList.add("meta-error");
  if (tone === "success") target.classList.add("meta-success");
}

function appendNoteWithSource(currentNote, extraNote) {
  const base = String(currentNote || "").trim();
  if (!extraNote) return base;
  if (!base) return extraNote;
  if (base.includes(extraNote)) return base;
  return `${base} | ${extraNote}`;
}

function parseMoneyValue(rawValue) {
  const numeric = Number(String(rawValue || "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
}

function extractAmountsFromText(rawText) {
  const text = String(rawText || "");
  const lines = text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  let tax = 0;
  let total = 0;
  const moneyPattern = /(?:\$|USD\s*)?-?\d{1,3}(?:,\d{3})*(?:\.\d{2})|(?:\$|USD\s*)?-?\d+\.\d{2}/gi;
  lines.forEach((line) => {
    const lower = line.toLowerCase();
    const values = [...line.matchAll(moneyPattern)]
      .map((match) => parseMoneyValue(match[0]))
      .filter((value) => value > 0);
    if (!values.length) return;

    if (/(sales\s*tax|tax\b|gst\b|hst\b|vat\b)/i.test(lower)) {
      tax = Math.max(tax, ...values);
    }
    if (/(grand\s*total|total\s*due|amount\s*due|amount\s*paid|payment|deposit|check\s*amount|total\b)/i.test(lower)) {
      total = Math.max(total, ...values);
    }
  });

  if (!total) {
    const allValues = [...text.matchAll(moneyPattern)]
      .map((match) => parseMoneyValue(match[0]))
      .filter((value) => value > 0);
    if (allValues.length) total = Math.max(...allValues);
  }

  if (tax > total) tax = 0;
  return { total, tax };
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(file);
  });
}

function ensureNativeOCRCallback() {
  if (window.__nativeOcrResult) return;
  window.__nativeOcrResult = (payload) => {
    const requestId = String(payload?.requestId || "");
    if (!requestId || !nativeOcrPending.has(requestId)) return;
    const pending = nativeOcrPending.get(requestId);
    nativeOcrPending.delete(requestId);
    if (payload?.error) {
      pending.reject(new Error(String(payload.error)));
      return;
    }
    pending.resolve(String(payload?.text || ""));
  };
}

function runNativeOCR(imageDataUrl) {
  return new Promise((resolve, reject) => {
    if (!hasNativeOCR) {
      reject(new Error("Native OCR is unavailable."));
      return;
    }
    ensureNativeOCRCallback();
    const requestId = uid();
    nativeOcrPending.set(requestId, { resolve, reject });
    try {
      window.webkit.messageHandlers.nativeOCR.postMessage({
        requestId,
        imageDataUrl,
      });
    } catch (error) {
      nativeOcrPending.delete(requestId);
      reject(error);
    }
  });
}

function ensureTesseractLoaded() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (!tesseractLoadPromise) {
    tesseractLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      script.async = true;
      script.onload = () => {
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error("OCR library loaded without API."));
      };
      script.onerror = () => reject(new Error("Could not load OCR library."));
      document.head.appendChild(script);
    });
  }
  return tesseractLoadPromise;
}

async function runBrowserOCR(file) {
  const Tesseract = await ensureTesseractLoaded();
  const result = await Tesseract.recognize(file, "eng");
  return String(result?.data?.text || "");
}

function applyParsedDocumentToForm(type, parsed) {
  const amountValue = parsed.total > 0 ? parsed.total.toFixed(2) : "";
  const taxValue = parsed.tax > 0 ? parsed.tax.toFixed(2) : "";
  if (type === "expense") {
    if (amountValue) selectors.expenseAmount.value = amountValue;
    if (selectors.expenseTax && taxValue) selectors.expenseTax.value = taxValue;
    const sourceNote = `Receipt OCR total ${amountValue || "N/A"}${taxValue ? ` tax ${taxValue}` : ""}`;
    selectors.expenseNote.value = appendNoteWithSource(selectors.expenseNote.value, sourceNote);
  } else {
    if (amountValue) selectors.incomeAmount.value = amountValue;
    if (selectors.incomeTax && taxValue) selectors.incomeTax.value = taxValue;
    const sourceNote = `Check OCR total ${amountValue || "N/A"}${taxValue ? ` tax ${taxValue}` : ""}`;
    selectors.incomeNote.value = appendNoteWithSource(selectors.incomeNote.value, sourceNote);
  }
}

async function processCapturedDocument(type, file) {
  if (!file) return;
  setDocCaptureStatus(type, "Scanning document...", "success");
  try {
    let text = "";
    const imageDataUrl = await fileToDataUrl(file);
    if (hasNativeOCR) {
      text = await runNativeOCR(imageDataUrl);
    } else {
      text = await runBrowserOCR(file);
    }
    const parsed = extractAmountsFromText(text);
    applyParsedDocumentToForm(type, parsed);
    const msg = parsed.total > 0
      ? `Detected total ${currency.format(parsed.total)}${parsed.tax > 0 ? ` and tax ${currency.format(parsed.tax)}` : ""}.`
      : "OCR finished. Could not confidently detect totals; review image and enter values.";
    setDocCaptureStatus(type, msg, parsed.total > 0 ? "success" : "error");
  } catch (error) {
    setDocCaptureStatus(type, `Scan failed: ${getErrorMessage(error, "Unable to read document.")}`, "error");
  }
}

function setupDocumentCaptureHandlers() {
  const wireCapture = (type, cameraButton, uploadButton, fileInput) => {
    if (!cameraButton || !uploadButton || !fileInput) return;
    cameraButton.addEventListener("click", () => {
      fileInput.setAttribute("capture", "environment");
      fileInput.click();
    });
    uploadButton.addEventListener("click", () => {
      fileInput.removeAttribute("capture");
      fileInput.click();
    });
    fileInput.addEventListener("change", async () => {
      const [file] = fileInput.files || [];
      if (file) await processCapturedDocument(type, file);
      fileInput.value = "";
    });
  };

  wireCapture("expense", selectors.expenseDocCamera, selectors.expenseDocUpload, selectors.expenseDocFile);
  wireCapture("income", selectors.incomeDocCamera, selectors.incomeDocUpload, selectors.incomeDocFile);
}

function setOneDriveStatus(message, tone) {
  if (!selectors.oneDriveStatus) return;
  selectors.oneDriveStatus.textContent = message;
  selectors.oneDriveStatus.classList.remove("meta-error", "meta-success");
  if (tone === "error") selectors.oneDriveStatus.classList.add("meta-error");
  if (tone === "success") selectors.oneDriveStatus.classList.add("meta-success");
}

function updateOneDriveUiState() {
  const hasClientId = Boolean(String(oneDriveAuth.clientId || "").trim());
  const isConnected = Boolean(String(oneDriveAuth.refreshToken || oneDriveAuth.accessToken || "").trim());
  if (selectors.oneDriveSave) selectors.oneDriveSave.disabled = !hasClientId;
  if (selectors.oneDriveLoad) selectors.oneDriveLoad.disabled = !hasClientId;
  if (selectors.oneDriveDisconnect) selectors.oneDriveDisconnect.disabled = !isConnected;
}

function persistOneDriveAuth() {
  try {
    localStorage.setItem(ONEDRIVE_AUTH_KEY, JSON.stringify(oneDriveAuth));
  } catch {
    setOneDriveStatus("OneDrive token storage is blocked by the browser.", "error");
  }
}

function loadOneDriveAuth() {
  try {
    const raw = localStorage.getItem(ONEDRIVE_AUTH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      oneDriveAuth.clientId = String(parsed.clientId || "");
      oneDriveAuth.accessToken = String(parsed.accessToken || "");
      oneDriveAuth.refreshToken = String(parsed.refreshToken || "");
      oneDriveAuth.expiresAt = Number(parsed.expiresAt || 0);
      oneDriveAuth.accountLabel = String(parsed.accountLabel || "");
    }
  } catch {
    oneDriveAuth.clientId = "";
    oneDriveAuth.accessToken = "";
    oneDriveAuth.refreshToken = "";
    oneDriveAuth.expiresAt = 0;
    oneDriveAuth.accountLabel = "";
  }
  if (!oneDriveAuth.clientId && state.settings.oneDriveClientId) {
    oneDriveAuth.clientId = String(state.settings.oneDriveClientId || "").trim();
  }
  if (selectors.oneDriveClientId) {
    selectors.oneDriveClientId.value = oneDriveAuth.clientId || "";
  }
  if (oneDriveAuth.refreshToken || oneDriveAuth.accessToken) {
    const label = oneDriveAuth.accountLabel || "Signed in";
    setOneDriveStatus(`OneDrive: ${label}`, "success");
  } else if (oneDriveAuth.clientId) {
    setOneDriveStatus("OneDrive: Client ID ready. Tap Connect OneDrive.");
  } else {
    setOneDriveStatus("OneDrive: Not connected");
  }
  updateOneDriveUiState();
}

function getOneDriveClientId() {
  const fromInput = selectors.oneDriveClientId ? String(selectors.oneDriveClientId.value || "").trim() : "";
  if (fromInput) return fromInput;
  return String(oneDriveAuth.clientId || "").trim();
}

function toBase64Url(uint8) {
  const bytes = uint8 instanceof Uint8Array ? uint8 : new Uint8Array(uint8);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function buildPkcePair() {
  const random = new Uint8Array(64);
  crypto.getRandomValues(random);
  const verifier = toBase64Url(random);
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  const challenge = toBase64Url(new Uint8Array(digest));
  return { verifier, challenge };
}

function buildOneDriveRedirectUri() {
  return new URL("./onedrive-callback.html", window.location.href).toString();
}

function waitForOneDriveAuthCode(popup, expectedState) {
  return new Promise((resolve, reject) => {
    const timeoutId = window.setTimeout(() => {
      cleanup();
      reject(new Error("OneDrive login timed out. Please try again."));
    }, 180000);

    const closePollId = window.setInterval(() => {
      if (popup.closed) {
        cleanup();
        reject(new Error("OneDrive login window was closed."));
      }
    }, 400);

    function cleanup() {
      window.clearTimeout(timeoutId);
      window.clearInterval(closePollId);
      window.removeEventListener("message", onMessage);
    }

    function onMessage(event) {
      if (event.origin !== window.location.origin) return;
      const data = event.data || {};
      if (data.source !== "fintracker-onedrive-auth") return;
      cleanup();
      if (data.state !== expectedState) {
        reject(new Error("OneDrive sign-in state check failed. Please retry."));
        return;
      }
      if (data.error) {
        reject(new Error(data.errorDescription || data.error));
        return;
      }
      if (!data.code) {
        reject(new Error("OneDrive sign-in did not return an authorization code."));
        return;
      }
      resolve(String(data.code));
    }

    window.addEventListener("message", onMessage);
  });
}

function startOneDriveRedirectFlow(clientId, authorizeUrl, verifier, stateToken) {
  // Store PKCE state for when we return from the OAuth redirect
  try {
    sessionStorage.setItem("_od_verifier", verifier);
    sessionStorage.setItem("_od_state", stateToken);
    sessionStorage.setItem("_od_client_id", clientId);
  } catch (_) { /* ignore storage errors */ }
  window.location.href = authorizeUrl.toString();
  // Page navigates away — return a never-resolving promise
  return new Promise(() => {});
}

async function requestOneDriveAuthorizationCode(clientId) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Secure browser crypto APIs are required for OneDrive sign-in.");
  }
  const { verifier, challenge } = await buildPkcePair();
  const stateTokenBytes = new Uint8Array(24);
  crypto.getRandomValues(stateTokenBytes);
  const stateToken = toBase64Url(stateTokenBytes);
  const redirectUri = buildOneDriveRedirectUri();

  const authorizeUrl = new URL(ONEDRIVE_AUTH_URL);
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("response_mode", "query");
  authorizeUrl.searchParams.set("scope", ONEDRIVE_SCOPES);
  authorizeUrl.searchParams.set("code_challenge", challenge);
  authorizeUrl.searchParams.set("code_challenge_method", "S256");
  authorizeUrl.searchParams.set("state", stateToken);
  authorizeUrl.searchParams.set("prompt", "select_account");

  // Native WKWebView: delegate auth to Swift's ASWebAuthenticationSession
  if (isInWebView && window.webkit.messageHandlers.oneDriveAuth) {
    authorizeUrl.searchParams.set("redirect_uri", "fintracker://auth/callback");
    return new Promise((resolve, reject) => {
      window.__oneDriveAuthResolve = (code) => {
        delete window.__oneDriveAuthResolve;
        delete window.__oneDriveAuthReject;
        resolve({ code, verifier, redirectUri: "fintracker://auth/callback" });
      };
      window.__oneDriveAuthReject = (errorMsg) => {
        delete window.__oneDriveAuthResolve;
        delete window.__oneDriveAuthReject;
        reject(new Error(errorMsg));
      };
      window.webkit.messageHandlers.oneDriveAuth.postMessage({
        authUrl: authorizeUrl.toString(),
        expectedState: stateToken
      });
    });
  }

  // On iOS, popups are blocked after async work — use redirect flow
  if (isIOS()) {
    return startOneDriveRedirectFlow(clientId, authorizeUrl, verifier, stateToken);
  }

  const popup = window.open(authorizeUrl.toString(), "fintracker-onedrive", "width=500,height=740");
  if (!popup) {
    // Popup blocked on desktop too — fall back to redirect flow
    return startOneDriveRedirectFlow(clientId, authorizeUrl, verifier, stateToken);
  }

  const code = await waitForOneDriveAuthCode(popup, stateToken);
  return { code, verifier, redirectUri };
}

// Called on startup: complete OneDrive sign-in after redirect from callback page
async function handleOneDriveRedirectReturn() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("_od_code");
  const returnedState = params.get("_od_state");
  const returnedError = params.get("_od_error");

  if (!code && !returnedState && !returnedError) return;

  // Clean the URL so it doesn't persist on refresh
  window.history.replaceState({}, "", window.location.pathname);

  if (returnedError) {
    setOneDriveStatus(`OneDrive: ${returnedError}`, "error");
    updateOneDriveUiState();
    return;
  }

  let storedVerifier, storedState, storedClientId;
  try {
    storedVerifier = sessionStorage.getItem("_od_verifier") || "";
    storedState = sessionStorage.getItem("_od_state") || "";
    storedClientId = sessionStorage.getItem("_od_client_id") || "";
    sessionStorage.removeItem("_od_verifier");
    sessionStorage.removeItem("_od_state");
    sessionStorage.removeItem("_od_client_id");
  } catch (_) { /* ignore */ }

  if (!storedState || returnedState !== storedState) {
    setOneDriveStatus("OneDrive: Security check failed. Please retry.", "error");
    updateOneDriveUiState();
    return;
  }

  const clientId = storedClientId || state.settings.oneDriveClientId;
  if (!clientId) {
    setOneDriveStatus("OneDrive: Client ID missing. Please re-enter it.", "error");
    updateOneDriveUiState();
    return;
  }

  try {
    const redirectUri = buildOneDriveRedirectUri();
    const tokenPayload = await requestOneDriveToken({
      client_id: clientId,
      grant_type: "authorization_code",
      code: code,
      redirect_uri: redirectUri,
      code_verifier: storedVerifier,
    });
    applyOneDriveTokenPayload(tokenPayload, clientId);
    await fetchOneDriveProfile();
    const label = oneDriveAuth.accountLabel || "Signed in";
    setOneDriveStatus(`OneDrive: ${label}`, "success");
    updateOneDriveUiState();
  } catch (error) {
    setOneDriveStatus(`OneDrive: ${getErrorMessage(error, "Connection failed.")}`, "error");
    updateOneDriveUiState();
  }
}

async function requestOneDriveToken(params) {
  const body = new URLSearchParams(params);
  const response = await fetch(ONEDRIVE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error_description || payload.error || "OneDrive token request failed.");
  }
  return payload;
}

function applyOneDriveTokenPayload(tokenPayload, clientId) {
  oneDriveAuth.clientId = clientId;
  oneDriveAuth.accessToken = String(tokenPayload.access_token || "");
  if (tokenPayload.refresh_token) {
    oneDriveAuth.refreshToken = String(tokenPayload.refresh_token || "");
  }
  const expiresIn = Math.max(60, Number(tokenPayload.expires_in || 3600));
  oneDriveAuth.expiresAt = Date.now() + (expiresIn - 30) * 1000;
  state.settings.oneDriveClientId = clientId;
  persistOneDriveAuth();
  saveState();
}

function isOneDriveTokenActive() {
  return Boolean(oneDriveAuth.accessToken) && Date.now() < Number(oneDriveAuth.expiresAt || 0);
}

async function refreshOneDriveAccessToken() {
  if (!oneDriveAuth.refreshToken || !oneDriveAuth.clientId) return false;
  try {
    const tokenPayload = await requestOneDriveToken({
      client_id: oneDriveAuth.clientId,
      grant_type: "refresh_token",
      refresh_token: oneDriveAuth.refreshToken,
      scope: ONEDRIVE_SCOPES,
    });
    applyOneDriveTokenPayload(tokenPayload, oneDriveAuth.clientId);
    return true;
  } catch {
    return false;
  }
}

async function fetchOneDriveProfile() {
  if (!oneDriveAuth.accessToken) return;
  const response = await fetch(ONEDRIVE_PROFILE_ENDPOINT, {
    headers: { Authorization: `Bearer ${oneDriveAuth.accessToken}` },
  });
  if (!response.ok) return;
  const payload = await response.json().catch(() => ({}));
  oneDriveAuth.accountLabel = String(payload.displayName || payload.userPrincipalName || "Signed in");
  persistOneDriveAuth();
}

async function ensureOneDriveAccessToken(interactive) {
  const clientId = getOneDriveClientId();
  if (!clientId) {
    throw new Error("Paste your Azure App Client ID first.");
  }
  oneDriveAuth.clientId = clientId;
  state.settings.oneDriveClientId = clientId;
  persistOneDriveAuth();
  saveState();

  if (isOneDriveTokenActive()) return oneDriveAuth.accessToken;
  if (await refreshOneDriveAccessToken()) return oneDriveAuth.accessToken;
  if (!interactive) {
    throw new Error("OneDrive session expired. Connect again.");
  }

  setOneDriveStatus("OneDrive: Waiting for sign-in...", "success");
  const { code, verifier, redirectUri } = await requestOneDriveAuthorizationCode(clientId);
  const tokenPayload = await requestOneDriveToken({
    client_id: clientId,
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    code_verifier: verifier,
    scope: ONEDRIVE_SCOPES,
  });
  applyOneDriveTokenPayload(tokenPayload, clientId);
  await fetchOneDriveProfile();
  const label = oneDriveAuth.accountLabel || "Signed in";
  setOneDriveStatus(`OneDrive: ${label}`, "success");
  updateOneDriveUiState();
  return oneDriveAuth.accessToken;
}

async function oneDriveFetch(url, options, interactive) {
  let token = await ensureOneDriveAccessToken(interactive);
  let response = await fetch(url, {
    ...(options || {}),
    headers: {
      ...((options && options.headers) || {}),
      Authorization: `Bearer ${token}`,
    },
  });
  if (response.status === 401 && await refreshOneDriveAccessToken()) {
    token = oneDriveAuth.accessToken;
    response = await fetch(url, {
      ...(options || {}),
      headers: {
        ...((options && options.headers) || {}),
        Authorization: `Bearer ${token}`,
      },
    });
  }
  return response;
}

function clearOneDriveSession() {
  const keepClientId = getOneDriveClientId();
  oneDriveAuth.clientId = keepClientId;
  oneDriveAuth.accessToken = "";
  oneDriveAuth.refreshToken = "";
  oneDriveAuth.expiresAt = 0;
  oneDriveAuth.accountLabel = "";
  state.settings.oneDriveClientId = keepClientId;
  persistOneDriveAuth();
  saveState();
  setOneDriveStatus("OneDrive: Not connected");
  updateOneDriveUiState();
}

function formatDateTime(value) {
  if (!value) return "-";
  const date = new Date(value);
  return date.toLocaleString();
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString();
}

function appendDeveloperFooterRow(sheet) {
  if (!sheet || typeof XLSX === "undefined") return;
  XLSX.utils.sheet_add_aoa(sheet, [[EXCEL_DEVELOPER_FOOTER]], { origin: -1 });
}

function pluralize(count, singular) {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}

function formatDurationMonths(months) {
  const total = Math.max(0, Number(months || 0));
  const years = Math.floor(total / 12);
  const remMonths = total % 12;
  return `${pluralize(years, "year")} ${pluralize(remMonths, "month")}`;
}

function estimateRemainingMonthsFromSchedule(schedule) {
  if (!Array.isArray(schedule) || schedule.length === 0) return 0;
  const dates = schedule
    .map((row) => new Date(`${row.date}T00:00:00`))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => a - b);
  if (dates.length < 2) return Math.max(1, schedule.length);
  const first = dates[0];
  const last = dates[dates.length - 1];
  const months = (last.getFullYear() - first.getFullYear()) * 12 + (last.getMonth() - first.getMonth()) + 1;
  return Math.max(1, months);
}

function removeExtraPrincipalFromOverrides(overrides) {
  const cleaned = {};
  Object.entries(overrides || {}).forEach(([key, value]) => {
    cleaned[key] = {
      ...(value || {}),
      extraPrincipal: 0,
    };
  });
  return cleaned;
}

function normalizeFilterValue(value) {
  return String(value || "").trim().toLowerCase();
}

function parseFilterTokens(value) {
  const raw = normalizeFilterValue(value);
  if (!raw) return [];
  return raw.split(",").map((token) => token.trim()).filter(Boolean);
}

function rowMatchesColumnFilters(tableId, rowValues) {
  const filters = tableColumnFilters[tableId] || [];
  return filters.every((filter, index) => {
    const tokens = parseFilterTokens(filter);
    if (!tokens.length) return true;
    const rowValue = normalizeFilterValue(rowValues[index]);
    return tokens.some((token) => rowValue.includes(token));
  });
}

function parseSortableValue(value) {
  const raw = String(value === undefined || value === null ? "" : value).trim();
  if (!raw || raw === "-") return { kind: "empty", value: "" };

  const numericRaw = raw.replace(/[$,%\s,]/g, "");
  if (/^[-+]?\d*\.?\d+$/.test(numericRaw)) {
    return { kind: "number", value: Number(numericRaw) };
  }

  const maybeDate = new Date(raw);
  if (!Number.isNaN(maybeDate.getTime()) && /[/:T\-]/.test(raw)) {
    return { kind: "date", value: maybeDate.getTime() };
  }

  return { kind: "string", value: raw.toLowerCase() };
}

function compareSortableValues(a, b) {
  const parsedA = parseSortableValue(a);
  const parsedB = parseSortableValue(b);

  if (parsedA.kind === "empty" && parsedB.kind !== "empty") return 1;
  if (parsedA.kind !== "empty" && parsedB.kind === "empty") return -1;
  if (parsedA.kind === "empty" && parsedB.kind === "empty") return 0;

  if (parsedA.kind === parsedB.kind) {
    if (parsedA.kind === "string") {
      return parsedA.value.localeCompare(parsedB.value, undefined, { numeric: true, sensitivity: "base" });
    }
    if (parsedA.value < parsedB.value) return -1;
    if (parsedA.value > parsedB.value) return 1;
    return 0;
  }

  const order = { number: 0, date: 1, string: 2 };
  return (order[parsedA.kind] ?? 9) - (order[parsedB.kind] ?? 9);
}

function filterAndSortRows(tableId, rows) {
  const filtered = rows.filter((row) => rowMatchesColumnFilters(tableId, row.values));
  const sort = tableSortState[tableId] || { column: null, direction: "asc" };
  if (sort.column === null || Number.isNaN(Number(sort.column))) return filtered;
  const sortColumn = Number(sort.column);
  const sortDirection = sort.direction === "desc" ? -1 : 1;
  return filtered.slice().sort((a, b) => {
    const base = compareSortableValues(a.values[sortColumn], b.values[sortColumn]);
    return base * sortDirection;
  });
}

function rerenderFilteredTable(tableId) {
  if (tableId === "account-table") return renderAccounts();
  if (tableId === "income-table") return renderTransactions("income");
  if (tableId === "expense-table") return renderTransactions("expense");
  if (tableId === "adjustment-table") return renderAdjustments();
  if (tableId === "credit-payment-table") return renderCreditPayments();
  if (tableId === "transfer-table") return renderTransfers();
  if (tableId === "recurring-table") return renderRecurring();
  if (tableId === "mortgage-table") {
    const projection = getMortgageProjectionInput();
    if (!projection) return;
    const schedule = calculateMortgageSchedule(projection);
    renderMortgage(schedule, projection);
  }
}

function moveItem(array, fromIndex, toIndex) {
  if (fromIndex === toIndex) return array.slice();
  const copy = array.slice();
  const [item] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, item);
  return copy;
}

function getTableHeaderCells(table) {
  const headerRow = table ? table.querySelector("thead tr:not(.filter-row)") : null;
  return headerRow ? Array.from(headerRow.children) : [];
}

function getColumnOrderForTable(tableId, table) {
  if (!tableId || !table) return [];
  if (!state.settings.tableColumnOrder || typeof state.settings.tableColumnOrder !== "object") {
    state.settings.tableColumnOrder = {};
  }
  const headerCells = getTableHeaderCells(table);
  if (!headerCells.length) return [];

  const allColumns = headerCells
    .map((cell, index) => {
      if (cell.dataset.column === undefined) cell.dataset.column = String(index);
      return Number(cell.dataset.column);
    })
    .filter((column) => !Number.isNaN(column));
  const saved = Array.isArray(state.settings.tableColumnOrder[tableId])
    ? state.settings.tableColumnOrder[tableId]
      .map((value) => Number(value))
      .filter((value) => !Number.isNaN(value))
    : [];
  const deduped = [];
  saved.forEach((column) => {
    if (allColumns.includes(column) && !deduped.includes(column)) deduped.push(column);
  });
  allColumns.forEach((column) => {
    if (!deduped.includes(column)) deduped.push(column);
  });
  state.settings.tableColumnOrder[tableId] = deduped;
  return deduped;
}

function reorderRowByColumnOrder(row, columnOrder) {
  if (!row || !Array.isArray(columnOrder) || !columnOrder.length) return;
  const cells = Array.from(row.children);
  if (!cells.length) return;
  const indexByColumn = new Map();
  cells.forEach((cell, index) => {
    const column = Number(cell.dataset.column);
    if (Number.isNaN(column)) {
      cell.dataset.column = String(index);
      indexByColumn.set(index, index);
      return;
    }
    indexByColumn.set(column, index);
  });

  const columnsInRow = cells.map((cell, index) => {
    const parsed = Number(cell.dataset.column);
    return Number.isNaN(parsed) ? index : parsed;
  });
  const desiredColumns = columnOrder.filter((column) => indexByColumn.has(column));
  columnsInRow.forEach((column) => {
    if (!desiredColumns.includes(column)) desiredColumns.push(column);
  });
  desiredColumns.forEach((column) => {
    const originalIndex = indexByColumn.get(column);
    if (originalIndex === undefined) return;
    row.appendChild(cells[originalIndex]);
  });
}

function syncSortOptionsForTable(tableId) {
  const tbody = document.getElementById(tableId);
  if (!tbody) return;
  const table = tbody.closest("table");
  if (!table) return;
  const tools = table.closest(".table-wrap")?.previousElementSibling;
  if (!tools || !tools.classList.contains("table-tools")) return;
  const columnSelect = tools.querySelector(".table-sort-select");
  if (!columnSelect) return;

  const filterInputs = Array.from(document.querySelectorAll(`.column-filter[data-table="${tableId}"]`));
  const sortableColumns = Array.from(
    new Set(
      filterInputs
        .map((input) => Number(input.dataset.column))
        .filter((column) => !Number.isNaN(column))
    )
  );
  const columnOrder = getColumnOrderForTable(tableId, table);
  const orderedSortable = columnOrder.filter((column) => sortableColumns.includes(column));
  const currentValue = columnSelect.value;
  const optionsHtml = [
    `<option value="">Sort: None</option>`,
    ...orderedSortable.map((column) => {
      const header = table.querySelector(`thead tr:not(.filter-row) th[data-column="${column}"]`);
      const label = header ? header.textContent.trim() : `Column ${column + 1}`;
      return `<option value="${column}">${label}</option>`;
    }),
  ].join("");
  columnSelect.innerHTML = optionsHtml;
  columnSelect.value = orderedSortable.includes(Number(currentValue)) ? currentValue : "";
}

function applyColumnOrderToTable(tableId) {
  const tbody = document.getElementById(tableId);
  if (!tbody) return;
  const table = tbody.closest("table");
  if (!table) return;
  const columnOrder = getColumnOrderForTable(tableId, table);
  if (!columnOrder.length) return;

  const headerRow = table.querySelector("thead tr:not(.filter-row)");
  const filterRow = table.querySelector("thead tr.filter-row");
  reorderRowByColumnOrder(headerRow, columnOrder);
  reorderRowByColumnOrder(filterRow, columnOrder);
  Array.from(tbody.querySelectorAll("tr")).forEach((row) => reorderRowByColumnOrder(row, columnOrder));
  syncSortOptionsForTable(tableId);
}

function applyColumnOrderToAllTables() {
  Object.keys(tableColumnFilters).forEach((tableId) => applyColumnOrderToTable(tableId));
}

function clearColumnDropTarget(tableId) {
  if (!tableId) return;
  const tbody = document.getElementById(tableId);
  if (!tbody) return;
  const table = tbody.closest("table");
  if (!table) return;
  table.querySelectorAll("thead tr:not(.filter-row) th.col-drop-target").forEach((cell) => {
    cell.classList.remove("col-drop-target");
  });
}

function initColumnDragAndDrop() {
  Object.keys(tableColumnFilters).forEach((tableId) => {
    const tbody = document.getElementById(tableId);
    if (!tbody) return;
    const table = tbody.closest("table");
    if (!table || table.dataset.columnDnDInit === "1") return;
    const headerCells = getTableHeaderCells(table);
    if (!headerCells.length) return;

    headerCells.forEach((cell, index) => {
      if (cell.dataset.column === undefined) cell.dataset.column = String(index);
      cell.draggable = true;
      cell.classList.add("draggable-col");
      if (!cell.title) cell.title = "Drag to reorder column";
    });

    table.addEventListener("dragstart", (event) => {
      const cell = event.target.closest("thead tr:not(.filter-row) th.draggable-col");
      if (!cell) return;
      const sourceColumn = Number(cell.dataset.column);
      if (Number.isNaN(sourceColumn)) return;
      activeColumnDrag.tableId = tableId;
      activeColumnDrag.column = sourceColumn;
      cell.classList.add("is-dragging-col");
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", `${sourceColumn}`);
      }
    });

    table.addEventListener("dragover", (event) => {
      const cell = event.target.closest("thead tr:not(.filter-row) th.draggable-col");
      if (!cell) return;
      if (activeColumnDrag.tableId !== tableId) return;
      event.preventDefault();
      clearColumnDropTarget(tableId);
      cell.classList.add("col-drop-target");
    });

    table.addEventListener("drop", (event) => {
      const targetCell = event.target.closest("thead tr:not(.filter-row) th.draggable-col");
      if (!targetCell) return;
      if (activeColumnDrag.tableId !== tableId) return;
      event.preventDefault();
      const sourceColumn = Number(activeColumnDrag.column);
      const targetColumn = Number(targetCell.dataset.column);
      clearColumnDropTarget(tableId);
      if (Number.isNaN(sourceColumn) || Number.isNaN(targetColumn) || sourceColumn === targetColumn) return;
      const currentOrder = getColumnOrderForTable(tableId, table);
      const sourceIndex = currentOrder.indexOf(sourceColumn);
      const targetIndex = currentOrder.indexOf(targetColumn);
      if (sourceIndex < 0 || targetIndex < 0) return;
      state.settings.tableColumnOrder[tableId] = moveItem(currentOrder, sourceIndex, targetIndex);
      saveState();
      applyColumnOrderToTable(tableId);
    });

    table.addEventListener("dragend", () => {
      clearColumnDropTarget(tableId);
      table.querySelectorAll("thead tr:not(.filter-row) th.is-dragging-col").forEach((cell) => {
        cell.classList.remove("is-dragging-col");
      });
      activeColumnDrag.tableId = null;
      activeColumnDrag.column = null;
    });

    table.dataset.columnDnDInit = "1";
  });
}

function initTableSortControls() {
  Object.keys(tableColumnFilters).forEach((tableId) => {
    const tbody = document.getElementById(tableId);
    if (!tbody) return;
    const table = tbody.closest("table");
    const tableWrap = tbody.closest(".table-wrap");
    if (!table || !tableWrap) return;
    if (tableWrap.previousElementSibling && tableWrap.previousElementSibling.classList.contains("table-tools")) return;

    const filterInputs = Array.from(document.querySelectorAll(`.column-filter[data-table="${tableId}"]`));
    const sortableColumns = Array.from(
      new Set(
        filterInputs
          .map((input) => Number(input.dataset.column))
          .filter((column) => !Number.isNaN(column))
      )
    ).sort((a, b) => a - b);
    if (!sortableColumns.length) return;

    const headerCells = getTableHeaderCells(table);
    headerCells.forEach((cell, index) => {
      if (cell.dataset.column === undefined) cell.dataset.column = String(index);
    });
    const columnOrder = getColumnOrderForTable(tableId, table);
    const orderedSortableColumns = columnOrder.filter((column) => sortableColumns.includes(column));
    const tools = document.createElement("div");
    tools.className = "table-tools";
    tools.dataset.table = tableId;

    const filterHint = document.createElement("span");
    filterHint.className = "table-filter-hint";
    filterHint.textContent = "Multi-filter: use multiple filter fields, or comma-separated values in one field.";

    const columnSelect = document.createElement("select");
    columnSelect.className = "table-sort-select";
    columnSelect.innerHTML = `
      <option value="">Sort: None</option>
      ${orderedSortableColumns.map((column) => {
    const header = table.querySelector(`thead tr:not(.filter-row) th[data-column="${column}"]`);
    const label = header ? header.textContent.trim() : `Column ${column + 1}`;
    return `<option value="${column}">${label}</option>`;
  }).join("")}
    `;

    const directionSelect = document.createElement("select");
    directionSelect.className = "table-sort-select";
    directionSelect.innerHTML = `
      <option value="asc">Ascending</option>
      <option value="desc">Descending</option>
    `;

    const clearButton = document.createElement("button");
    clearButton.type = "button";
    clearButton.className = "ghost table-sort-clear";
    clearButton.textContent = "Clear Sort";

    const sortConfig = tableSortState[tableId] || { column: null, direction: "asc" };
    columnSelect.value = sortConfig.column === null ? "" : String(sortConfig.column);
    directionSelect.value = sortConfig.direction || "asc";
    directionSelect.disabled = columnSelect.value === "";

    columnSelect.addEventListener("change", () => {
      const chosen = columnSelect.value;
      if (chosen === "") {
        tableSortState[tableId] = { column: null, direction: directionSelect.value || "asc" };
      } else {
        tableSortState[tableId] = { column: Number(chosen), direction: directionSelect.value || "asc" };
      }
      directionSelect.disabled = chosen === "";
      rerenderFilteredTable(tableId);
    });

    directionSelect.addEventListener("change", () => {
      const currentColumn = columnSelect.value === "" ? null : Number(columnSelect.value);
      tableSortState[tableId] = { column: currentColumn, direction: directionSelect.value || "asc" };
      rerenderFilteredTable(tableId);
    });

    clearButton.addEventListener("click", () => {
      tableSortState[tableId] = { column: null, direction: "asc" };
      columnSelect.value = "";
      directionSelect.value = "asc";
      directionSelect.disabled = true;
      rerenderFilteredTable(tableId);
    });

    tools.appendChild(filterHint);
    tools.appendChild(columnSelect);
    tools.appendChild(directionSelect);
    tools.appendChild(clearButton);
    tableWrap.parentNode.insertBefore(tools, tableWrap);
  });
}

function ensureColumnFilterDatalist(input) {
  const tableId = input.dataset.table;
  const column = input.dataset.column;
  if (!tableId || column === undefined) return null;
  const listId = `filter-list-${tableId}-${column}`;
  input.setAttribute("list", listId);
  let list = document.getElementById(listId);
  if (!list) {
    list = document.createElement("datalist");
    list.id = listId;
    document.body.appendChild(list);
  }
  return list;
}

function updateColumnFilterOptions(tableId) {
  const sourceRows = tableFilterSourceRows[tableId] || [];
  const inputs = document.querySelectorAll(`.column-filter[data-table="${tableId}"]`);
  inputs.forEach((input) => {
    const list = ensureColumnFilterDatalist(input);
    if (!list) return;
    const column = Number(input.dataset.column);
    if (Number.isNaN(column)) return;
    const options = Array.from(
      new Set(
        sourceRows
          .map((row) => String((row && row[column] !== undefined) ? row[column] : "").trim())
          .filter((value) => value.length > 0)
      )
    ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
    list.innerHTML = "";
    options.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      list.appendChild(option);
    });
  });
}

function initColumnFilters() {
  document.querySelectorAll(".column-filter").forEach((input) => {
    const tableId = input.dataset.table;
    const column = Number(input.dataset.column);
    if (!tableId || Number.isNaN(column)) return;
    ensureColumnFilterDatalist(input);
    if (!tableColumnFilters[tableId]) tableColumnFilters[tableId] = [];
    tableColumnFilters[tableId][column] = normalizeFilterValue(input.value);
  });

  document.addEventListener("input", (event) => {
    const input = event.target.closest(".column-filter");
    if (!input) return;
    const tableId = input.dataset.table;
    const column = Number(input.dataset.column);
    if (!tableId || Number.isNaN(column)) return;
    if (!tableColumnFilters[tableId]) tableColumnFilters[tableId] = [];
    tableColumnFilters[tableId][column] = normalizeFilterValue(input.value);
    rerenderFilteredTable(tableId);
  });
}

function applyExpenseCategoryQuickFilter(category) {
  const input = document.querySelector('.column-filter[data-table="expense-table"][data-column="2"]');
  if (!input) return;
  input.value = category;
  if (!tableColumnFilters["expense-table"]) tableColumnFilters["expense-table"] = [];
  tableColumnFilters["expense-table"][2] = normalizeFilterValue(category);
  rerenderFilteredTable("expense-table");
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    applyData(data);
    if (typeof state.settings.oneDriveClientId !== "string") {
      state.settings.oneDriveClientId = "";
    }
    if (typeof state.settings.financeSubtab !== "string" || !state.settings.financeSubtab.trim()) {
      state.settings.financeSubtab = "all";
    }
    if (state.mortgage && !state.mortgage.scheduleOverrides) {
      state.mortgage.scheduleOverrides = {};
    }
    if (state.mortgage && state.mortgage.viewFromStart === undefined) {
      state.mortgage.viewFromStart = true;
    }
    if (state.mortgage && !state.mortgage.escrowItems) {
      const items = [];
      if (state.mortgage.insuranceAnnual) {
        items.push({
          id: uid(),
          name: "Home Insurance",
          annualAmount: Number(state.mortgage.insuranceAnnual || 0),
          startDate: state.mortgage.insuranceStart || "",
          endDate: state.mortgage.insuranceEnd || "",
          annualIncrease: Number(state.mortgage.insuranceIncrease || 0),
        });
      }
      if (state.mortgage.taxAnnual) {
        items.push({
          id: uid(),
          name: "City Tax",
          annualAmount: Number(state.mortgage.taxAnnual || 0),
          startDate: state.mortgage.taxStart || "",
          endDate: state.mortgage.taxEnd || "",
          annualIncrease: Number(state.mortgage.taxIncrease || 0),
        });
      }
      if (items.length) state.mortgage.escrowItems = items;
    }
    if (state.autoLoan && !state.autoLoan.scheduleOverrides) {
      state.autoLoan.scheduleOverrides = {};
    }
    if (state.studentLoan && !state.studentLoan.scheduleOverrides) {
      state.studentLoan.scheduleOverrides = {};
    }
  } catch {
    state.accounts = [];
    state.transactions = [];
    state.recurring = [];
    state.adjustments = [];
    state.mortgage = null;
    state.mortgagePayments = [];
    state.autoLoanPayments = [];
    state.studentLoanPayments = [];
    state.creditPayments = [];
    state.transfers = [];
    state.autoLoan = null;
    state.studentLoan = null;
    state.planners = {};
  }
}

function applyData(data) {
  state.accounts = data.accounts || [];
  state.transactions = (data.transactions || []).map((entry) => ({
    ...entry,
    taxAmount: Number(entry.taxAmount || 0),
  }));
  state.recurring = data.recurring || [];
  state.adjustments = data.adjustments || [];
  state.mortgagePayments = data.mortgagePayments || [];
  state.autoLoanPayments = data.autoLoanPayments || [];
  state.studentLoanPayments = data.studentLoanPayments || [];
  state.creditPayments = data.creditPayments || [];
  state.transfers = data.transfers || [];
  state.autoLoan = data.autoLoan || null;
  state.studentLoan = data.studentLoan || null;
  state.planners = data.planners || {};
  state.settings = { ...state.settings, ...(data.settings || {}) };
  state.mortgage = data.mortgage || null;
}

function updateLastSaved() {
  if (!selectors.lastSaved) return;
  if (!state.settings.lastSaved) {
    selectors.lastSaved.textContent = "";
    return;
  }
  const date = new Date(state.settings.lastSaved);
  selectors.lastSaved.textContent = `Last saved: ${date.toLocaleString()}`;
}

function saveState() {
  state.settings.lastSaved = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateLastSaved();
}

function applyTheme(theme) {
  state.settings.theme = theme;
  document.documentElement.dataset.theme = theme;
  selectors.themeSelect.value = theme;
  saveState();
}

function getAccountById(id) {
  return state.accounts.find((account) => account.id === id);
}

function getAccountBalance(accountId) {
  const account = getAccountById(accountId);
  if (!account) return 0;
  const opening = Number(account.openingBalance || 0);
  const openingSign = account.type === "credit" ? -1 : 1;
  const incomeTotal = state.transactions
    .filter((entry) => entry.type === "income" && entry.accountId === accountId && !entry.excludeFromAccounts)
    .reduce((sum, entry) => sum + Number(entry.amount), 0);
  const expenseTotal = state.transactions
    .filter((entry) => entry.type === "expense" && entry.accountId === accountId && !entry.excludeFromAccounts)
    .reduce((sum, entry) => sum + Number(entry.amount), 0);
  const adjustmentTotal = state.adjustments
    .filter((entry) => entry.accountId === accountId)
    .reduce((sum, entry) => {
      const sign = entry.direction === "decrease" ? -1 : 1;
      return sum + sign * Number(entry.amount);
    }, 0);
  const adjustmentSign = account.type === "credit" ? -1 : 1;
  return openingSign * opening + incomeTotal - expenseTotal + adjustmentSign * adjustmentTotal;
}

function getAccountBalanceFromEntries(accountId, entries, includeOpening) {
  const account = getAccountById(accountId);
  if (!account) return 0;
  const opening = includeOpening ? Number(account.openingBalance || 0) : 0;
  const openingSign = account.type === "credit" ? -1 : 1;
  const incomeTotal = entries
    .filter((entry) => entry.type === "income" && entry.accountId === accountId && !entry.excludeFromAccounts)
    .reduce((sum, entry) => sum + Number(entry.amount), 0);
  const expenseTotal = entries
    .filter((entry) => entry.type === "expense" && entry.accountId === accountId && !entry.excludeFromAccounts)
    .reduce((sum, entry) => sum + Number(entry.amount), 0);
  const adjustmentTotal = entries
    .filter((entry) => entry.kind === "adjustment" && entry.accountId === accountId)
    .reduce((sum, entry) => {
      const sign = entry.direction === "decrease" ? -1 : 1;
      return sum + sign * Number(entry.amount);
    }, 0);
  const adjustmentSign = account.type === "credit" ? -1 : 1;
  return openingSign * opening + incomeTotal - expenseTotal + adjustmentSign * adjustmentTotal;
}

function getTransactionBalanceDelta(entry) {
  if (!entry || entry.excludeFromAccounts) return 0;
  const amount = Number(entry.amount || 0);
  if (!Number.isFinite(amount)) return 0;
  if (entry.type === "income") return amount;
  if (entry.type === "expense") return -amount;
  return 0;
}

function getAdjustmentBalanceDelta(entry, account) {
  if (!entry || !account) return 0;
  const amount = Number(entry.amount || 0);
  if (!Number.isFinite(amount)) return 0;
  const directionSign = entry.direction === "decrease" ? -1 : 1;
  const accountSign = account.type === "credit" ? -1 : 1;
  return directionSign * amount * accountSign;
}

function getLedgerSortMeta(entry) {
  const effectiveSource = entry && entry.effectiveDate ? `${entry.effectiveDate}T00:00:00` : "";
  const primaryDate = new Date(effectiveSource || entry?.datetime || entry?.dateTime || entry?.date || 0);
  const secondaryDate = new Date(entry?.datetime || entry?.dateTime || entry?.date || effectiveSource || 0);
  const createdDate = new Date(entry?.createdAt || 0);
  const primary = Number.isNaN(primaryDate.getTime()) ? 0 : primaryDate.getTime();
  const secondary = Number.isNaN(secondaryDate.getTime()) ? primary : secondaryDate.getTime();
  const created = Number.isNaN(createdDate.getTime()) ? 0 : createdDate.getTime();
  return { primary, secondary, created };
}

function getTransactionBalanceSnapshots() {
  const runningBalances = new Map(
    state.accounts.map((account) => {
      const openingSign = account.type === "credit" ? -1 : 1;
      return [account.id, openingSign * Number(account.openingBalance || 0)];
    })
  );
  const ledgerEntries = [
    ...state.transactions.map((entry) => ({ kind: "transaction", entry })),
    ...state.adjustments.map((entry) => ({ kind: "adjustment", entry })),
  ].filter((item) => item.entry && item.entry.accountId);

  ledgerEntries.sort((a, b) => {
    const aMeta = getLedgerSortMeta(a.entry);
    const bMeta = getLedgerSortMeta(b.entry);
    if (aMeta.primary !== bMeta.primary) return aMeta.primary - bMeta.primary;
    if (aMeta.secondary !== bMeta.secondary) return aMeta.secondary - bMeta.secondary;
    if (aMeta.created !== bMeta.created) return aMeta.created - bMeta.created;
    if (a.kind !== b.kind) return a.kind.localeCompare(b.kind);
    return String(a.entry.id || "").localeCompare(String(b.entry.id || ""));
  });

  const snapshots = new Map();
  ledgerEntries.forEach((item) => {
    const account = getAccountById(item.entry.accountId);
    if (!account) return;
    const openingSign = account.type === "credit" ? -1 : 1;
    const current = runningBalances.has(account.id)
      ? runningBalances.get(account.id)
      : openingSign * Number(account.openingBalance || 0);
    const delta = item.kind === "transaction"
      ? getTransactionBalanceDelta(item.entry)
      : getAdjustmentBalanceDelta(item.entry, account);
    const next = current + delta;
    if (item.kind === "transaction") {
      snapshots.set(item.entry.id, { before: current, after: next });
    }
    runningBalances.set(account.id, next);
  });
  return snapshots;
}

function resetForms() {
  selectors.accountEditId.value = "";
  selectors.accountSubmit.textContent = "Add Account";
  selectors.accountForm.reset();

  selectors.incomeEditId.value = "";
  selectors.incomeSubmit.textContent = "Add Income";
  selectors.incomeForm.reset();
  setSelectValueWithFallback(selectors.incomeCategory, selectors.incomeCategory.value);
  selectors.incomeSubCategory.value = "";
  selectors.incomeDatetime.value = nowLocalInput();
  selectors.incomeEffective.value = todayDateInput();
  if (selectors.incomeTax) selectors.incomeTax.value = 0;
  selectors.incomeExcludeAccount.checked = false;
  setDocCaptureStatus("income", "Use camera/upload to read check amount and auto-fill income.");

  selectors.expenseEditId.value = "";
  selectors.expenseSubmit.textContent = "Add Expense";
  selectors.expenseForm.reset();
  setSelectValueWithFallback(selectors.expenseCategory, selectors.expenseCategory.value);
  selectors.expenseSubCategory.value = "";
  selectors.expenseDatetime.value = nowLocalInput();
  selectors.expenseEffective.value = todayDateInput();
  if (selectors.expenseTax) selectors.expenseTax.value = 0;
  selectors.expenseMortgageLink.checked = false;
  selectors.expenseMortgageFields.classList.add("hidden");
  selectors.expenseExcludeAccount.checked = false;
  setDocCaptureStatus("expense", "Use camera/upload to read total and tax, then auto-fill expense.");

  selectors.recurringEditId.value = "";
  selectors.recurringSubmit.textContent = "Add Recurring";
  selectors.recurringForm.reset();
  setSelectValueWithFallback(selectors.recurringCategory, selectors.recurringCategory.value);
  selectors.recurringSubCategory.value = "";
  selectors.recurringInterval.value = 1;
  selectors.recurringStart.value = nowLocalInput();

  selectors.adjustmentEditId.value = "";
  selectors.adjustmentSubmit.textContent = "Add Change";
  selectors.adjustmentForm.reset();
  setSelectValueWithFallback(selectors.adjustmentCategory, selectors.adjustmentCategory.value);
  selectors.adjustmentSubCategory.value = "";
  selectors.adjustmentDatetime.value = nowLocalInput();
  selectors.adjustmentEffective.value = todayDateInput();

  if (selectors.creditPaymentForm) {
    selectors.creditPaymentEditId.value = "";
    selectors.creditPaymentSubmit.textContent = "Add Credit Payment";
    selectors.creditPaymentForm.reset();
    setSelectValueWithFallback(selectors.creditPaymentCategory, selectors.creditPaymentCategory.value);
    selectors.creditPaymentSubCategory.value = "";
    selectors.creditPaymentDatetime.value = nowLocalInput();
    selectors.creditPaymentEffective.value = todayDateInput();
  }

  if (selectors.transferForm) {
    selectors.transferEditId.value = "";
    selectors.transferSubmit.textContent = "Add Transfer";
    selectors.transferForm.reset();
    setSelectValueWithFallback(selectors.transferCategory, selectors.transferCategory.value);
    selectors.transferSubCategory.value = "";
    selectors.transferDatetime.value = nowLocalInput();
    selectors.transferEffective.value = todayDateInput();
  }

  if (selectors.mortgagePaymentForm) {
    selectors.mortgagePaymentForm.reset();
    selectors.mortgagePaymentDatetime.value = nowLocalInput();
    selectors.mortgagePaymentEditId.value = "";
    selectors.mortgagePaymentSubmit.textContent = "Add Mortgage Payment";
    selectors.mortgagePaymentExcludeAccount.checked = false;
  }

  if (selectors.autoLoanPaymentForm) {
    selectors.autoLoanPaymentForm.reset();
    selectors.autoLoanPaymentDatetime.value = nowLocalInput();
    selectors.autoLoanPaymentEditId.value = "";
    selectors.autoLoanPaymentSubmit.textContent = "Add Auto Loan Payment";
    selectors.autoLoanPaymentExcludeAccount.checked = false;
  }

  if (selectors.studentLoanPaymentForm) {
    selectors.studentLoanPaymentForm.reset();
    selectors.studentLoanPaymentDatetime.value = nowLocalInput();
    selectors.studentLoanPaymentEditId.value = "";
    selectors.studentLoanPaymentSubmit.textContent = "Add Student Loan Payment";
    selectors.studentLoanPaymentExcludeAccount.checked = false;
  }
}

function updateAccountOptions() {
  const options = state.accounts
    .map((account) => `<option value="${account.id}">${account.name} (${account.type})</option>`)
    .join("");
  const placeholder = `<option value="" disabled selected>Select account</option>`;
  const html = state.accounts.length ? `${placeholder}${options}` : `<option value="" disabled selected>No accounts yet</option>`;
  selectors.incomeAccount.innerHTML = html;
  selectors.expenseAccount.innerHTML = html;
  selectors.recurringAccount.innerHTML = html;
  selectors.adjustmentAccount.innerHTML = html;
  if (selectors.mortgagePaymentAccount) selectors.mortgagePaymentAccount.innerHTML = html;
  if (selectors.autoLoanPaymentAccount) selectors.autoLoanPaymentAccount.innerHTML = html;
  if (selectors.studentLoanPaymentAccount) selectors.studentLoanPaymentAccount.innerHTML = html;

  const debitOptions = state.accounts
    .filter((account) => account.type === "debit")
    .map((account) => `<option value="${account.id}">${account.name} (debit)</option>`)
    .join("");
  const creditOptions = state.accounts
    .filter((account) => account.type === "credit")
    .map((account) => `<option value="${account.id}">${account.name} (credit)</option>`)
    .join("");
  if (selectors.creditPaymentFrom) {
    selectors.creditPaymentFrom.innerHTML = debitOptions ? `${placeholder}${debitOptions}` : `<option value="" disabled selected>No debit accounts</option>`;
  }
  if (selectors.creditPaymentTo) {
    selectors.creditPaymentTo.innerHTML = creditOptions ? `${placeholder}${creditOptions}` : `<option value="" disabled selected>No credit accounts</option>`;
  }
  if (selectors.transferFrom) selectors.transferFrom.innerHTML = html;
  if (selectors.transferTo) selectors.transferTo.innerHTML = html;

  const disableForms = state.accounts.length === 0;
  selectors.incomeSubmit.disabled = disableForms;
  selectors.expenseSubmit.disabled = disableForms;
  selectors.recurringSubmit.disabled = disableForms;
  selectors.adjustmentSubmit.disabled = disableForms;
  if (selectors.mortgagePaymentSubmit) selectors.mortgagePaymentSubmit.disabled = disableForms;
  if (selectors.autoLoanPaymentSubmit) selectors.autoLoanPaymentSubmit.disabled = disableForms;
  if (selectors.studentLoanPaymentSubmit) selectors.studentLoanPaymentSubmit.disabled = disableForms;
  if (selectors.creditPaymentSubmit) selectors.creditPaymentSubmit.disabled = disableForms;
  if (selectors.transferSubmit) selectors.transferSubmit.disabled = disableForms;
}

function renderAccounts() {
  const rows = state.accounts.map((account) => {
    const balance = getAccountBalance(account.id);
    return {
      values: [account.name, account.type, currency.format(balance)],
      html: `
        <tr>
          <td>${account.name}</td>
          <td>${account.type}</td>
          <td>${currency.format(balance)}</td>
          <td>
            <div class="action-btns">
              <button data-action="edit-account" data-id="${account.id}">Edit</button>
              <button data-action="delete-account" data-id="${account.id}">Delete</button>
            </div>
          </td>
        </tr>
      `,
    };
  });
  tableFilterSourceRows["account-table"] = rows.map((row) => row.values);

  selectors.accountTable.innerHTML = filterAndSortRows("account-table", rows)
    .map((row) => row.html)
    .join("");
  updateColumnFilterOptions("account-table");
  applyColumnOrderToTable("account-table");
}

function inFilter(entry) {
  if (!entry) return false;
  const effective = entry.effectiveDate
    ? new Date(`${entry.effectiveDate}T00:00:00`)
    : new Date(entry.datetime || entry.dateTime || entry.date);
  if (Number.isNaN(effective.getTime())) return false;
  const monthFilter = state.settings.filterMonth;
  const yearFilter = state.settings.filterYear;

  if (monthFilter !== "all" && effective.getMonth() + 1 !== Number(monthFilter)) return false;
  if (yearFilter !== "all" && effective.getFullYear() !== Number(yearFilter)) return false;
  return true;
}

function isAllTimeFilter() {
  return state.settings.filterMonth === "all" && state.settings.filterYear === "all";
}

function getFilteredTransactions(type) {
  return state.transactions
    .filter((entry) => entry.type === type)
    .filter((entry) => (isAllTimeFilter() ? true : inFilter(entry)));
}

function getFilteredAdjustments() {
  return state.adjustments
    .filter((entry) => (isAllTimeFilter() ? true : inFilter(entry)));
}

function renderTransactions(type) {
  const target = type === "income" ? selectors.incomeTable : selectors.expenseTable;
  const tableId = type === "income" ? "income-table" : "expense-table";
  const balanceSnapshots = getTransactionBalanceSnapshots();
  const rows = getFilteredTransactions(type)
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((entry) => {
      const account = getAccountById(entry.accountId);
      const accountName = account ? account.name : "(deleted)";
      const balanceSnapshot = balanceSnapshots.get(entry.id);
      const beforeBalance = balanceSnapshot && Number.isFinite(balanceSnapshot.before)
        ? currency.format(balanceSnapshot.before)
        : "-";
      const afterBalance = balanceSnapshot && Number.isFinite(balanceSnapshot.after)
        ? currency.format(balanceSnapshot.after)
        : "-";
      const amount = currency.format(Number(entry.amount));
      const taxAmount = Number(entry.taxAmount || 0);
      const taxDisplay = taxAmount ? currency.format(taxAmount) : "-";
      const baseCategory = String(entry.category || "Uncategorized");
      const subCategory = normalizeSubCategory(entry.subCategory);
      const categoryLabel = categoryWithSub(baseCategory, subCategory);
      const entryDate = formatDateTime(entry.datetime);
      const effectiveDate = formatDate(entry.effectiveDate);
      const lastEdit = formatDateTime(entry.updatedAt || entry.createdAt);
      const note = entry.note || "-";
      return {
        values: [
          amount,
          taxDisplay,
          baseCategory,
          subCategory || "-",
          accountName,
          beforeBalance,
          afterBalance,
          entryDate,
          effectiveDate,
          lastEdit,
          note,
        ],
        html: `
        <tr>
          <td>${amount}</td>
          <td>${taxDisplay}</td>
          <td>${categoryLabel}</td>
          <td>${subCategory || "-"}</td>
          <td>${accountName}</td>
          <td>${beforeBalance}</td>
          <td>${afterBalance}</td>
          <td>${entryDate}</td>
          <td>${effectiveDate}</td>
          <td>${lastEdit}</td>
          <td>${note}</td>
          <td>
            <div class="action-btns">
              <button data-action="edit-transaction" data-id="${entry.id}">Edit</button>
              <button data-action="delete-transaction" data-id="${entry.id}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      };
    });
  tableFilterSourceRows[tableId] = rows.map((row) => row.values);

  target.innerHTML = filterAndSortRows(tableId, rows)
    .map((row) => row.html)
    .join("");
  updateColumnFilterOptions(tableId);
  applyColumnOrderToTable(tableId);
}

function renderRecurring() {
  const rows = state.recurring
    .map((item) => {
      const account = getAccountById(item.accountId);
      const accountName = account ? account.name : "(deleted)";
      const nextRun = item.nextRun ? formatDateTime(item.nextRun) : "-";
      const amount = currency.format(Number(item.amount));
      const baseCategory = String(item.category || "Recurring");
      const subCategory = normalizeSubCategory(item.subCategory);
      const categoryLabel = categoryWithSub(baseCategory, subCategory);
      const frequency = `${item.frequency} / ${item.interval}`;
      const note = item.note || "-";
      return {
        values: [item.type, amount, baseCategory, subCategory || "-", accountName, frequency, nextRun, note],
        html: `
        <tr>
          <td>${item.type}</td>
          <td>${amount}</td>
          <td>${categoryLabel}</td>
          <td>${subCategory || "-"}</td>
          <td>${accountName}</td>
          <td>${frequency}</td>
          <td>${nextRun}</td>
          <td>${note}</td>
          <td>
            <div class="action-btns">
              <button data-action="edit-recurring" data-id="${item.id}">Edit</button>
              <button data-action="delete-recurring" data-id="${item.id}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      };
    });

  tableFilterSourceRows["recurring-table"] = state.recurring
    .map((item) => {
      const account = getAccountById(item.accountId);
      const accountName = account ? account.name : "(deleted)";
      const nextRun = item.nextRun ? formatDateTime(item.nextRun) : "-";
      const amount = currency.format(Number(item.amount));
      const baseCategory = String(item.category || "Recurring");
      const subCategory = normalizeSubCategory(item.subCategory);
      const frequency = `${item.frequency} / ${item.interval}`;
      const note = item.note || "-";
      return [item.type, amount, baseCategory, subCategory || "-", accountName, frequency, nextRun, note];
    });

  selectors.recurringTable.innerHTML = filterAndSortRows("recurring-table", rows).map((row) => row.html).join("");
  updateColumnFilterOptions("recurring-table");
  applyColumnOrderToTable("recurring-table");
}

function renderAdjustments() {
  const rows = getFilteredAdjustments()
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((item) => {
      const account = getAccountById(item.accountId);
      const accountName = account ? account.name : "(deleted)";
      const amount = currency.format(Number(item.amount));
      const baseCategory = String(item.category || "Manual Adjustment");
      const subCategory = normalizeSubCategory(item.subCategory);
      const categoryLabel = categoryWithSub(baseCategory, subCategory);
      const entryDate = formatDateTime(item.datetime);
      const effectiveDate = formatDate(item.effectiveDate);
      const lastEdit = formatDateTime(item.updatedAt || item.createdAt);
      const note = item.note || "-";
      return {
        values: [
          item.direction,
          baseCategory,
          subCategory || "-",
          amount,
          accountName,
          entryDate,
          effectiveDate,
          lastEdit,
          note,
        ],
        html: `
        <tr>
          <td>${item.direction}</td>
          <td>${categoryLabel}</td>
          <td>${subCategory || "-"}</td>
          <td>${amount}</td>
          <td>${accountName}</td>
          <td>${entryDate}</td>
          <td>${effectiveDate}</td>
          <td>${lastEdit}</td>
          <td>${note}</td>
          <td>
            <div class="action-btns">
              <button data-action="edit-adjustment" data-id="${item.id}">Edit</button>
              <button data-action="delete-adjustment" data-id="${item.id}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      };
    });
  tableFilterSourceRows["adjustment-table"] = rows.map((row) => row.values);

  selectors.adjustmentTable.innerHTML = filterAndSortRows("adjustment-table", rows)
    .map((row) => row.html)
    .join("");
  updateColumnFilterOptions("adjustment-table");
  applyColumnOrderToTable("adjustment-table");
}

function renderCreditPayments() {
  if (!selectors.creditPaymentTable) return;
  const rows = (state.creditPayments || [])
    .slice()
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((item) => {
      const from = getAccountById(item.fromAccountId);
      const to = getAccountById(item.toAccountId);
      const amount = currency.format(Number(item.amount));
      const baseCategory = String(item.category || "Credit Payment");
      const subCategory = normalizeSubCategory(item.subCategory);
      const categoryLabel = categoryWithSub(baseCategory, subCategory);
      const fromName = from ? from.name : "(deleted)";
      const toName = to ? to.name : "(deleted)";
      const entryDate = formatDateTime(item.datetime);
      const effectiveDate = formatDate(item.effectiveDate);
      const note = item.note || "-";
      return {
        values: [baseCategory, subCategory || "-", amount, fromName, toName, entryDate, effectiveDate, note],
        html: `
        <tr>
          <td>${categoryLabel}</td>
          <td>${subCategory || "-"}</td>
          <td>${amount}</td>
          <td>${fromName}</td>
          <td>${toName}</td>
          <td>${entryDate}</td>
          <td>${effectiveDate}</td>
          <td>${note}</td>
          <td>
            <div class="action-btns">
              <button data-action="edit-credit" data-id="${item.id}">Edit</button>
              <button data-action="delete-credit" data-id="${item.id}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      };
    });
  tableFilterSourceRows["credit-payment-table"] = (state.creditPayments || [])
    .slice()
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((item) => {
      const from = getAccountById(item.fromAccountId);
      const to = getAccountById(item.toAccountId);
      const amount = currency.format(Number(item.amount));
      const baseCategory = String(item.category || "Credit Payment");
      const subCategory = normalizeSubCategory(item.subCategory);
      const fromName = from ? from.name : "(deleted)";
      const toName = to ? to.name : "(deleted)";
      const entryDate = formatDateTime(item.datetime);
      const effectiveDate = formatDate(item.effectiveDate);
      const note = item.note || "-";
      return [baseCategory, subCategory || "-", amount, fromName, toName, entryDate, effectiveDate, note];
    });

  selectors.creditPaymentTable.innerHTML = filterAndSortRows("credit-payment-table", rows).map((row) => row.html).join("");
  updateColumnFilterOptions("credit-payment-table");
  applyColumnOrderToTable("credit-payment-table");
}

function renderTransfers() {
  if (!selectors.transferTable) return;
  const rows = (state.transfers || [])
    .slice()
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((item) => {
      const from = getAccountById(item.fromAccountId);
      const to = getAccountById(item.toAccountId);
      const amount = currency.format(Number(item.amount));
      const baseCategory = String(item.category || "Transfer");
      const subCategory = normalizeSubCategory(item.subCategory);
      const categoryLabel = categoryWithSub(baseCategory, subCategory);
      const fromName = from ? from.name : "(deleted)";
      const toName = to ? to.name : "(deleted)";
      const entryDate = formatDateTime(item.datetime);
      const effectiveDate = formatDate(item.effectiveDate);
      const note = item.note || "-";
      return {
        values: [baseCategory, subCategory || "-", amount, fromName, toName, entryDate, effectiveDate, note],
        html: `
        <tr>
          <td>${categoryLabel}</td>
          <td>${subCategory || "-"}</td>
          <td>${amount}</td>
          <td>${fromName}</td>
          <td>${toName}</td>
          <td>${entryDate}</td>
          <td>${effectiveDate}</td>
          <td>${note}</td>
          <td>
            <div class="action-btns">
              <button data-action="edit-transfer" data-id="${item.id}">Edit</button>
              <button data-action="delete-transfer" data-id="${item.id}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      };
    });
  tableFilterSourceRows["transfer-table"] = (state.transfers || [])
    .slice()
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((item) => {
      const from = getAccountById(item.fromAccountId);
      const to = getAccountById(item.toAccountId);
      const amount = currency.format(Number(item.amount));
      const baseCategory = String(item.category || "Transfer");
      const subCategory = normalizeSubCategory(item.subCategory);
      const fromName = from ? from.name : "(deleted)";
      const toName = to ? to.name : "(deleted)";
      const entryDate = formatDateTime(item.datetime);
      const effectiveDate = formatDate(item.effectiveDate);
      const note = item.note || "-";
      return [baseCategory, subCategory || "-", amount, fromName, toName, entryDate, effectiveDate, note];
    });

  selectors.transferTable.innerHTML = filterAndSortRows("transfer-table", rows).map((row) => row.html).join("");
  updateColumnFilterOptions("transfer-table");
  applyColumnOrderToTable("transfer-table");
}

function renderSummary() {
  const incomeTotal = getFilteredTransactions("income")
    .reduce((sum, entry) => sum + Number(entry.amount), 0);
  const expenseTotal = getFilteredTransactions("expense")
    .reduce((sum, entry) => sum + Number(entry.amount), 0);
  const net = incomeTotal - expenseTotal;
  const balanceTotal = state.accounts.reduce((sum, account) => sum + getAccountBalance(account.id), 0);

  selectors.summaryIncome.textContent = currency.format(incomeTotal);
  selectors.summaryExpense.textContent = currency.format(expenseTotal);
  selectors.summaryNet.textContent = currency.format(net);
  selectors.summaryBalance.textContent = currency.format(balanceTotal);
}

function groupByMonth(entries) {
  const map = new Map();
  entries.forEach((entry) => {
    const date = new Date(entry.datetime);
    if (Number.isNaN(date.getTime())) return;
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const current = map.get(key) || 0;
    map.set(key, current + Number(entry.amount));
  });
  return map;
}

function updateCharts() {
  const filteredIncome = getFilteredTransactions("income");
  const filteredExpense = getFilteredTransactions("expense");

  const incomeByMonth = groupByMonth(filteredIncome);
  const expenseByMonth = groupByMonth(filteredExpense);
  const months = Array.from(new Set([...incomeByMonth.keys(), ...expenseByMonth.keys()])).sort();

  const incomeData = months.map((month) => incomeByMonth.get(month) || 0);
  const expenseData = months.map((month) => expenseByMonth.get(month) || 0);

  const categoryMap = new Map();
  filteredExpense.forEach((entry) => {
    const key = entry.category || "Uncategorized";
    categoryMap.set(key, (categoryMap.get(key) || 0) + Number(entry.amount));
  });

  const categoryLabels = Array.from(categoryMap.keys());
  const categoryValues = Array.from(categoryMap.values());

  const accountLabels = state.accounts.map((account) => account.name);
  const includeOpening = isAllTimeFilter();
  const balanceEntries = [
    ...filteredIncome,
    ...filteredExpense,
    ...getFilteredAdjustments().map((item) => ({ ...item, kind: "adjustment" })),
  ];
  const accountValues = state.accounts.map((account) =>
    getAccountBalanceFromEntries(account.id, balanceEntries, includeOpening)
  );

  if (charts.flow) charts.flow.destroy();
  if (charts.categories) charts.categories.destroy();
  if (charts.accounts) charts.accounts.destroy();

  const flowCtx = document.getElementById("chart-flow").getContext("2d");
  charts.flow = new Chart(flowCtx, {
    type: "line",
    data: {
      labels: months,
      datasets: [
        {
          label: "Income",
          data: incomeData,
          borderColor: "#2c9a56",
          backgroundColor: "rgba(44, 154, 86, 0.2)",
          tension: 0.3,
        },
        {
          label: "Expenses",
          data: expenseData,
          borderColor: "#d45c2c",
          backgroundColor: "rgba(212, 92, 44, 0.2)",
          tension: 0.3,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "top" },
      },
    },
  });

  const categoryCtx = document.getElementById("chart-categories").getContext("2d");
  charts.categories = new Chart(categoryCtx, {
    type: "doughnut",
    data: {
      labels: categoryLabels,
      datasets: [
        {
          data: categoryValues,
          backgroundColor: ["#e07a5f", "#f2cc8f", "#81b29a", "#3d405b", "#f4a261"],
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" },
      },
    },
  });

  const accountsCtx = document.getElementById("chart-accounts").getContext("2d");
  charts.accounts = new Chart(accountsCtx, {
    type: "bar",
    data: {
      labels: accountLabels,
      datasets: [
        {
          label: "Balance",
          data: accountValues,
          backgroundColor: "rgba(44, 154, 86, 0.4)",
          borderColor: "#2c9a56",
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
      },
    },
  });
}

function renderAll() {
  updateAccountOptions();
  renderAccounts();
  renderTransactions("income");
  renderTransactions("expense");
  renderRecurring();
  renderAdjustments();
  renderCreditPayments();
  renderTransfers();
  renderSummary();
  updateCharts();
  updateLastSaved();
  renderMortgagePayments();
  renderAutoLoanPayments();
  renderStudentLoanPayments();
  renderEscrowItems();
  renderAutoLoan();
  renderStudentLoan();
  renderFinancialPlanners();
  applyColumnOrderToAllTables();
  syncFinanceFormHeights();
}

function collapseExpandedPanel() {
  if (!expandedPanel) return;
  const toggleButton = expandedPanel.querySelector(".panel-expand-toggle");
  if (toggleButton) toggleButton.textContent = "Enlarge";
  expandedPanel.classList.remove("panel-expanded");
  expandedPanel = null;
  document.body.classList.remove("panel-expanded-open");
  if (panelExpandBackdrop) {
    panelExpandBackdrop.remove();
    panelExpandBackdrop = null;
  }
}

function expandPanel(panel, toggleButton) {
  if (expandedPanel === panel) {
    collapseExpandedPanel();
    return;
  }
  collapseExpandedPanel();
  expandedPanel = panel;
  panel.classList.add("panel-expanded");
  if (toggleButton) toggleButton.textContent = "Exit Full Page";
  document.body.classList.add("panel-expanded-open");

  panelExpandBackdrop = document.createElement("div");
  panelExpandBackdrop.className = "panel-expand-backdrop";
  panelExpandBackdrop.addEventListener("click", collapseExpandedPanel);
  document.body.appendChild(panelExpandBackdrop);
}

function initPanelExpandToggles() {
  const panels = Array.from(document.querySelectorAll(".panel")).filter((panel) => panel.querySelector("form"));
  panels.forEach((panel) => {
    const header = panel.querySelector(".panel-header");
    if (!header || header.querySelector(".panel-expand-toggle")) return;
    header.classList.add("panel-header-actions");
    let content = header.querySelector(".panel-header-content");
    if (!content) {
      content = document.createElement("div");
      content.className = "panel-header-content";
      while (header.firstChild) {
        content.appendChild(header.firstChild);
      }
      header.appendChild(content);
    }
    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "ghost panel-expand-toggle";
    toggleButton.textContent = "Enlarge";
    toggleButton.addEventListener("click", () => expandPanel(panel, toggleButton));
    header.appendChild(toggleButton);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && expandedPanel) {
      collapseExpandedPanel();
    }
  });
}

function setActiveTab(tabId) {
  collapseExpandedPanel();
  selectors.tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabId);
  });
  selectors.tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === tabId);
  });
  if (tabId === "finance") {
    applyFinanceSubtab(state.settings.financeSubtab || "all", { persist: false, scroll: false });
    requestAnimationFrame(syncFinanceFormHeights);
  }
}

const TRACKER_SECTION_NAV_CONFIG = {
  finance: { mode: "filter", title: "Finance Subtabs" },
};

function slugifySection(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "section";
}

function getSectionNavLabel(panelId, heading) {
  const clean = String(heading || "").trim();
  if (panelId === "finance") {
    const financeMap = {
      Accounts: "Accounts",
      Income: "Income",
      Expenses: "Expenses",
      "Account Changes": "Changes",
      "Credit Payments": "Credit",
      Transfers: "Transfers",
      "Recurring Items": "Recurring",
      Charts: "Charts",
    };
    return financeMap[clean] || clean;
  }
  const quickMap = {
    "Mortgage Inputs": "Inputs",
    "Mortgage Charts": "Charts",
    "Payment Schedule": "Schedule",
    "Mortgage Payments": "Payments",
    "Auto Loan Inputs": "Inputs",
    "Auto Loan Charts": "Charts",
    "Auto Loan Payments": "Payments",
    "Auto Loan Payment Schedule": "Schedule",
    "Student Loan Inputs": "Inputs",
    "Student Loan Charts": "Charts",
    "Student Loan Payments": "Payments",
    "Student Loan Schedule": "Schedule",
  };
  return quickMap[clean] || clean;
}

function setTrackerSubtabActive(panelId, target) {
  const buttons = document.querySelectorAll(`.tracker-subtabs-shell[data-panel="${panelId}"] .tracker-subtab`);
  buttons.forEach((button) => {
    button.classList.toggle("active", button.dataset.target === target);
  });
}

function applyFinanceSubtab(target, options = {}) {
  const { persist = false, scroll = false } = options;
  const panel = document.querySelector('.tab-panel[data-panel="finance"]');
  if (!panel) return;
  const sections = Array.from(panel.querySelectorAll(':scope > section.panel[data-nav-section]'));
  if (!sections.length) return;

  const allowedTargets = new Set(["all", ...sections.map((section) => section.dataset.navSection)]);
  const nextTarget = allowedTargets.has(target) ? target : "all";

  sections.forEach((section) => {
    const matches = nextTarget === "all" || section.dataset.navSection === nextTarget;
    section.classList.toggle("finance-section-hidden", !matches);
    section.classList.toggle("finance-section-focus", nextTarget !== "all" && section.dataset.navSection === nextTarget);
  });

  setTrackerSubtabActive("finance", nextTarget);

  if (persist) {
    state.settings.financeSubtab = nextTarget;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore persistence errors so navigation still works.
    }
  }

  if (scroll && nextTarget !== "all") {
    const activeSection = sections.find((section) => section.dataset.navSection === nextTarget);
    if (activeSection) activeSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (panel.classList.contains("active")) {
    requestAnimationFrame(syncFinanceFormHeights);
  }
}

function buildTrackerSectionNav(panelId, config) {
  const panel = document.querySelector(`.tab-panel[data-panel="${panelId}"]`);
  if (!panel) return;
  if (panel.querySelector(`.tracker-subtabs-shell[data-panel="${panelId}"]`)) return;

  const sections = Array.from(panel.querySelectorAll(":scope > section.panel"))
    .filter((section) => section.querySelector(".panel-header h3"));
  if (!sections.length) return;

  const shell = document.createElement("div");
  shell.className = "tracker-subtabs-shell";
  shell.dataset.panel = panelId;

  const title = document.createElement("p");
  title.className = "tracker-subtabs-title";
  title.textContent = config.title;
  shell.appendChild(title);

  const nav = document.createElement("div");
  nav.className = "tracker-subtabs";
  nav.setAttribute("role", "tablist");
  shell.appendChild(nav);

  if (config.mode === "filter") {
    const allButton = document.createElement("button");
    allButton.type = "button";
    allButton.className = "ghost tracker-subtab";
    allButton.dataset.target = "all";
    allButton.textContent = "All";
    nav.appendChild(allButton);
  }

  sections.forEach((section, index) => {
    const heading = section.querySelector(".panel-header h3");
    const headingText = heading ? heading.textContent.trim() : `Section ${index + 1}`;
    const navSectionId = `${panelId}-${slugifySection(headingText)}-${index + 1}`;
    section.dataset.navSection = navSectionId;
    section.classList.add("tracker-section");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost tracker-subtab";
    button.dataset.target = navSectionId;
    button.textContent = getSectionNavLabel(panelId, headingText);
    nav.appendChild(button);
  });

  panel.insertBefore(shell, panel.firstChild);

  nav.addEventListener("click", (event) => {
    const button = event.target.closest(".tracker-subtab");
    if (!button) return;
    const target = button.dataset.target;
    if (!target) return;

    if (config.mode === "filter") {
      applyFinanceSubtab(target, { persist: true, scroll: true });
      return;
    }

    setTrackerSubtabActive(panelId, target);
    const section = sections.find((item) => item.dataset.navSection === target);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const firstTarget = config.mode === "filter" ? "all" : sections[0].dataset.navSection;
  if (firstTarget) setTrackerSubtabActive(panelId, firstTarget);
}

function initTrackerSectionNavigation() {
  Object.entries(TRACKER_SECTION_NAV_CONFIG).forEach(([panelId, config]) => {
    buildTrackerSectionNav(panelId, config);
  });
  applyFinanceSubtab(state.settings.financeSubtab || "all", { persist: false, scroll: false });
}

function monthKeyFromDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function endOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
}

function monthDiffCeil(fromDate, toDate) {
  const from = new Date(fromDate.getFullYear(), fromDate.getMonth(), 1);
  const to = new Date(toDate.getFullYear(), toDate.getMonth(), 1);
  const months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  return Math.max(0, months);
}

function computeFederalTax(taxableIncome, brackets) {
  let remaining = Math.max(0, taxableIncome);
  let lastLimit = 0;
  let tax = 0;
  for (let i = 0; i < brackets.length; i += 1) {
    const { limit, rate } = brackets[i];
    const span = Math.min(remaining, Math.max(0, limit - lastLimit));
    if (span > 0) tax += span * rate;
    remaining -= span;
    lastLimit = limit;
    if (remaining <= 0) break;
  }
  return Math.max(0, tax);
}

function getOutstandingLoanBalancesForDebtPlanner() {
  const debts = [];

  state.accounts
    .filter((account) => account.type === "credit")
    .forEach((account) => {
      const balance = getAccountBalance(account.id);
      const owed = Math.max(0, -balance);
      if (owed <= 0) return;
      debts.push({
        name: account.name,
        balance: owed,
        apr: 24,
        minimum: Math.max(25, owed * 0.02),
      });
    });

  if (state.mortgage) {
    const loanAmount = toNumber(state.mortgage.loanAmount);
    const paidPrincipal = (state.mortgagePayments || []).reduce((sum, item) => sum + toNumber(item.principal), 0);
    const owed = Math.max(0, loanAmount - paidPrincipal);
    if (owed > 0) {
      let minimum = 0;
      const projection = getMortgageProjectionInput();
      if (projection) {
        const schedule = calculateMortgageSchedule(projection);
        if (schedule.length) minimum = toNumber(schedule[0].totalPayment);
      }
      debts.push({
        name: "Mortgage",
        balance: owed,
        apr: toNumber(state.mortgage.annualRate),
        minimum: minimum > 0 ? minimum : Math.max(owed * 0.005, 100),
      });
    }
  }

  if (state.autoLoan) {
    const base = calculateAutoLoanBaseValues(state.autoLoan);
    const principalPaid = (state.autoLoanPayments || []).reduce(
      (sum, item) => sum + toNumber(item.principal) + toNumber(item.extraPrincipal),
      0
    );
    const owed = Math.max(0, toNumber(base.amountFinanced) - principalPaid);
    if (owed > 0) {
      let minimum = 0;
      const projection = getAutoLoanProjectionInput();
      if (projection) {
        const calc = calculateAutoLoanSchedule(projection);
        if (calc.schedule.length) minimum = toNumber(calc.schedule[0].payment);
      }
      debts.push({
        name: "Auto Loan",
        balance: owed,
        apr: toNumber(state.autoLoan.apr),
        minimum: minimum > 0 ? minimum : Math.max(owed * 0.02, 50),
      });
    }
  }

  if (state.studentLoan) {
    const calc = calculateStudentLoanSchedule(state.studentLoan);
    const startBalance = toNumber(calc.repaymentStartBalance);
    const principalPaid = (state.studentLoanPayments || []).reduce(
      (sum, item) => sum + toNumber(item.principal) + toNumber(item.extra),
      0
    );
    const owed = Math.max(0, startBalance - principalPaid);
    if (owed > 0) {
      const minimum = calc.schedule.length ? toNumber(calc.schedule[0].payment) : 0;
      debts.push({
        name: "Student Loan",
        balance: owed,
        apr: toNumber(state.studentLoan.annualRate),
        minimum: minimum > 0 ? minimum : Math.max(owed * 0.01, 25),
      });
    }
  }

  return debts;
}

function simulateDebtStrategy(debtsInput, strategy, extraBudget, maxMonths) {
  const debts = debtsInput
    .map((item) => ({
      name: item.name,
      balance: Math.max(0, toNumber(item.balance)),
      apr: Math.max(0, toNumber(item.apr)),
      minimum: Math.max(0, toNumber(item.minimum)),
    }))
    .filter((item) => item.balance > 0);

  let month = 0;
  let totalInterest = 0;
  let totalPrincipalPaid = 0;
  const balanceTrend = [];
  const principalTrend = [];
  const interestTrend = [];

  while (debts.some((d) => d.balance > 0.01) && month < maxMonths) {
    month += 1;
    let monthInterest = 0;
    let monthPayment = 0;

    debts.forEach((debt) => {
      if (debt.balance <= 0) return;
      const interest = debt.balance * (debt.apr / 100 / 12);
      debt.balance += interest;
      monthInterest += interest;
    });

    const active = debts.filter((d) => d.balance > 0.01);
    const ordered = active.slice().sort((a, b) => {
      if (strategy === "snowball") return a.balance - b.balance;
      if (b.apr !== a.apr) return b.apr - a.apr;
      return a.balance - b.balance;
    });

    active.forEach((debt) => {
      const pay = Math.min(debt.balance, debt.minimum);
      debt.balance -= pay;
      monthPayment += pay;
    });

    let extraLeft = Math.max(0, toNumber(extraBudget));
    ordered.forEach((debt) => {
      if (extraLeft <= 0 || debt.balance <= 0) return;
      const pay = Math.min(debt.balance, extraLeft);
      debt.balance -= pay;
      monthPayment += pay;
      extraLeft -= pay;
    });

    totalInterest += monthInterest;
    totalPrincipalPaid += Math.max(0, monthPayment - monthInterest);
    const totalBalance = debts.reduce((sum, debt) => sum + Math.max(0, debt.balance), 0);
    balanceTrend.push(totalBalance);
    principalTrend.push(totalPrincipalPaid);
    interestTrend.push(totalInterest);
  }

  return {
    months: month,
    totalInterest,
    balanceTrend,
    principalTrend,
    interestTrend,
  };
}

function averageMonthlyTransactions(type, lookbackMonths) {
  const grouped = new Map();
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - lookbackMonths + 1, 1);
  state.transactions
    .filter((entry) => entry.type === type)
    .forEach((entry) => {
      const date = new Date(entry.datetime);
      if (Number.isNaN(date.getTime()) || date < start) return;
      const key = monthKeyFromDate(date);
      grouped.set(key, (grouped.get(key) || 0) + toNumber(entry.amount));
    });
  const months = Math.max(1, lookbackMonths);
  const total = Array.from(grouped.values()).reduce((sum, amount) => sum + amount, 0);
  return total / months;
}

function recurringMonthlyAmount(type) {
  return (state.recurring || [])
    .filter((item) => item.type === type)
    .reduce((sum, item) => {
      const interval = Math.max(1, toNumber(item.interval));
      const amount = toNumber(item.amount);
      const freq = item.frequency || "monthly";
      if (freq === "daily") return sum + amount * (30 / interval);
      if (freq === "weekly") return sum + amount * (52 / 12 / interval);
      if (freq === "yearly") return sum + amount * (1 / 12 / interval);
      if (freq === "quarterly") return sum + amount * (1 / 3 / interval);
      return sum + amount * (1 / interval);
    }, 0);
}

function getLoanBalanceAtMonth(schedule, startBalance, date) {
  if (!Array.isArray(schedule) || !schedule.length) return Math.max(0, toNumber(startBalance));
  const target = monthKeyFromDate(date);
  let lastBalance = Math.max(0, toNumber(startBalance));
  for (let i = 0; i < schedule.length; i += 1) {
    const row = schedule[i];
    const rowMonth = String(row.date || "").slice(0, 7);
    if (!rowMonth) continue;
    if (rowMonth > target) break;
    lastBalance = Math.max(0, toNumber(row.balance));
  }
  return lastBalance;
}

function renderFinancialPlanners() {
  if (!selectors.plannerDebtForm) return;
  if (!state.planners) state.planners = {};

  const debtConfig = {
    strategy: state.planners.debt?.strategy || "avalanche",
    extra: toNumber(state.planners.debt?.extra),
    maxMonths: Math.max(12, toNumber(state.planners.debt?.maxMonths || 600)),
  };
  const debts = getOutstandingLoanBalancesForDebtPlanner();
  const debtResult = simulateDebtStrategy(debts, debtConfig.strategy, debtConfig.extra, debtConfig.maxMonths);
  const opposite = debtConfig.strategy === "avalanche" ? "snowball" : "avalanche";
  const compare = simulateDebtStrategy(debts, opposite, debtConfig.extra, debtConfig.maxMonths);
  const savings = compare.totalInterest - debtResult.totalInterest;

  selectors.plannerDebtMonths.textContent = formatDurationMonths(debtResult.months);
  selectors.plannerDebtInterest.textContent = currency.format(debtResult.totalInterest);
  selectors.plannerDebtSavings.textContent = currency.format(savings);
  if (charts.plannerDebtBalance) charts.plannerDebtBalance.destroy();
  if (charts.plannerDebtPaid) charts.plannerDebtPaid.destroy();
  if (selectors.plannerDebtChartBalance && debtResult.balanceTrend.length) {
    charts.plannerDebtBalance = new Chart(selectors.plannerDebtChartBalance.getContext("2d"), {
      type: "line",
      data: {
        labels: debtResult.balanceTrend.map((_, idx) => `M${idx + 1}`),
        datasets: [{ label: "Remaining Debt", data: debtResult.balanceTrend, borderColor: "#3d405b", tension: 0.25 }],
      },
      options: { responsive: true, plugins: { legend: { position: "top" } } },
    });
  }
  if (selectors.plannerDebtChartPaid && debtResult.principalTrend.length) {
    charts.plannerDebtPaid = new Chart(selectors.plannerDebtChartPaid.getContext("2d"), {
      type: "line",
      data: {
        labels: debtResult.principalTrend.map((_, idx) => `M${idx + 1}`),
        datasets: [
          { label: "Principal Paid", data: debtResult.principalTrend, borderColor: "#2c9a56", tension: 0.25 },
          { label: "Interest Paid", data: debtResult.interestTrend, borderColor: "#d45c2c", tension: 0.25 },
        ],
      },
      options: { responsive: true, plugins: { legend: { position: "top" } } },
    });
  }

  const netConfig = {
    months: Math.max(3, toNumber(state.planners.networth?.months || 24)),
  };
  const now = new Date();
  const netRows = [];
  const mortgageProjection = getMortgageProjectionInput();
  const mortgageSchedule = mortgageProjection ? calculateMortgageSchedule(mortgageProjection) : [];
  const autoProjection = getAutoLoanProjectionInput();
  const autoCalc = autoProjection ? calculateAutoLoanSchedule(autoProjection) : { schedule: [] };
  const studentCalc = state.studentLoan ? calculateStudentLoanSchedule(state.studentLoan) : { schedule: [], repaymentStartBalance: 0 };
  for (let i = netConfig.months - 1; i >= 0; i -= 1) {
    const monthDate = endOfMonth(new Date(now.getFullYear(), now.getMonth() - i, 1));
    const entries = state.transactions.filter((entry) => {
      const dt = new Date(entry.datetime);
      return !Number.isNaN(dt.getTime()) && dt <= monthDate;
    });
    const assets = state.accounts
      .filter((account) => account.type === "debit")
      .reduce((sum, account) => sum + getAccountBalanceFromEntries(account.id, entries, true), 0);
    const creditLiability = state.accounts
      .filter((account) => account.type === "credit")
      .reduce((sum, account) => sum + Math.max(0, -getAccountBalanceFromEntries(account.id, entries, true)), 0);
    const mortgageBal = getLoanBalanceAtMonth(mortgageSchedule, toNumber(state.mortgage?.loanAmount), monthDate);
    const autoBal = getLoanBalanceAtMonth(autoCalc.schedule, toNumber(autoCalc.amountFinanced), monthDate);
    const studentBal = getLoanBalanceAtMonth(studentCalc.schedule, toNumber(studentCalc.repaymentStartBalance), monthDate);
    const liabilities = creditLiability + mortgageBal + autoBal + studentBal;
    netRows.push({
      label: monthKeyFromDate(monthDate),
      assets,
      liabilities,
      net: assets - liabilities,
    });
  }
  const latestNet = netRows[netRows.length - 1] || { assets: 0, liabilities: 0, net: 0 };
  selectors.plannerNetworthAssets.textContent = currency.format(latestNet.assets);
  selectors.plannerNetworthLiabilities.textContent = currency.format(latestNet.liabilities);
  selectors.plannerNetworthCurrent.textContent = currency.format(latestNet.net);
  if (charts.plannerNetWorth) charts.plannerNetWorth.destroy();
  if (selectors.plannerNetworthChartMain && netRows.length) {
    charts.plannerNetWorth = new Chart(selectors.plannerNetworthChartMain.getContext("2d"), {
      type: "line",
      data: {
        labels: netRows.map((row) => row.label),
        datasets: [
          { label: "Assets", data: netRows.map((row) => row.assets), borderColor: "#2c9a56", tension: 0.2 },
          { label: "Liabilities", data: netRows.map((row) => row.liabilities), borderColor: "#d45c2c", tension: 0.2 },
          { label: "Net Worth", data: netRows.map((row) => row.net), borderColor: "#3d405b", tension: 0.2 },
        ],
      },
      options: { responsive: true, plugins: { legend: { position: "top" } } },
    });
  }

  const emergencyConfig = {
    targetMonths: Math.max(1, toNumber(state.planners.emergency?.targetMonths || 6)),
    current: toNumber(state.planners.emergency?.current),
    expenses: Math.max(0, toNumber(state.planners.emergency?.expenses)),
    contrib: Math.max(0, toNumber(state.planners.emergency?.contrib)),
    apy: Math.max(0, toNumber(state.planners.emergency?.apy)),
  };
  const emergencyTarget = emergencyConfig.targetMonths * emergencyConfig.expenses;
  let emergencyBalance = emergencyConfig.current;
  let emergencyMonths = 0;
  const emergencyTrend = [emergencyBalance];
  const emergencyRate = emergencyConfig.apy / 100 / 12;
  while (emergencyBalance < emergencyTarget && emergencyMonths < 600) {
    emergencyBalance = emergencyBalance * (1 + emergencyRate) + emergencyConfig.contrib;
    emergencyMonths += 1;
    emergencyTrend.push(emergencyBalance);
    if (emergencyConfig.contrib === 0 && emergencyRate === 0) break;
  }
  selectors.plannerEmergencyTarget.textContent = currency.format(emergencyTarget);
  selectors.plannerEmergencyGap.textContent = currency.format(Math.max(0, emergencyTarget - emergencyConfig.current));
  selectors.plannerEmergencyTime.textContent = formatDurationMonths(emergencyMonths);
  if (charts.plannerEmergency) charts.plannerEmergency.destroy();
  if (selectors.plannerEmergencyChart && emergencyTrend.length) {
    charts.plannerEmergency = new Chart(selectors.plannerEmergencyChart.getContext("2d"), {
      type: "line",
      data: {
        labels: emergencyTrend.map((_, idx) => `M${idx}`),
        datasets: [{ label: "Emergency Fund", data: emergencyTrend, borderColor: "#2c9a56", tension: 0.25 }],
      },
      options: { responsive: true, plugins: { legend: { position: "top" } } },
    });
  }

  const retireConfig = {
    ageCurrent: Math.max(18, toNumber(state.planners.retirement?.ageCurrent || 35)),
    ageTarget: Math.max(19, toNumber(state.planners.retirement?.ageTarget || 67)),
    balance: Math.max(0, toNumber(state.planners.retirement?.balance)),
    contrib: Math.max(0, toNumber(state.planners.retirement?.contrib)),
    salary: Math.max(0, toNumber(state.planners.retirement?.salary)),
    matchRate: Math.max(0, toNumber(state.planners.retirement?.matchRate)),
    matchCap: Math.max(0, toNumber(state.planners.retirement?.matchCap)),
    annualReturn: toNumber(state.planners.retirement?.annualReturn || 7),
    inflation: toNumber(state.planners.retirement?.inflation || 2.5),
    salaryGrowth: toNumber(state.planners.retirement?.salaryGrowth || 3),
    incomeTarget: Math.max(0, toNumber(state.planners.retirement?.incomeTarget || 60000)),
  };
  const retireMonths = Math.max(0, (retireConfig.ageTarget - retireConfig.ageCurrent) * 12);
  let retireBalance = retireConfig.balance;
  let retireSalary = retireConfig.salary;
  const retireRateMonthly = retireConfig.annualReturn / 100 / 12;
  const retireTrendLabels = [];
  const retireTrendNominal = [];
  const retireTrendReal = [];
  for (let m = 0; m < retireMonths; m += 1) {
    if (m > 0 && m % 12 === 0) retireSalary *= 1 + (retireConfig.salaryGrowth / 100);
    const monthlyMatchCap = (retireSalary * (retireConfig.matchCap / 100)) / 12;
    const employerMatch = Math.min(retireConfig.contrib, monthlyMatchCap) * (retireConfig.matchRate / 100);
    const deposit = retireConfig.contrib + employerMatch;
    retireBalance = retireBalance * (1 + retireRateMonthly) + deposit;
    if ((m + 1) % 12 === 0 || m === retireMonths - 1) {
      const age = retireConfig.ageCurrent + Math.floor((m + 1) / 12);
      const years = (m + 1) / 12;
      retireTrendLabels.push(`Age ${age}`);
      retireTrendNominal.push(retireBalance);
      retireTrendReal.push(retireBalance / Math.pow(1 + retireConfig.inflation / 100, years));
    }
  }
  const requiredNestEgg = retireConfig.incomeTarget * 25;
  selectors.plannerRetireProjected.textContent = currency.format(retireBalance);
  selectors.plannerRetireReal.textContent = currency.format(retireTrendReal[retireTrendReal.length - 1] || retireBalance);
  selectors.plannerRetireRequired.textContent = currency.format(requiredNestEgg);
  selectors.plannerRetireGap.textContent = currency.format(requiredNestEgg - retireBalance);
  if (charts.plannerRetirement) charts.plannerRetirement.destroy();
  if (selectors.plannerRetireChart && retireTrendLabels.length) {
    charts.plannerRetirement = new Chart(selectors.plannerRetireChart.getContext("2d"), {
      type: "line",
      data: {
        labels: retireTrendLabels,
        datasets: [
          { label: "Nominal Balance", data: retireTrendNominal, borderColor: "#3d405b", tension: 0.2 },
          { label: "Real Balance", data: retireTrendReal, borderColor: "#2c9a56", tension: 0.2 },
        ],
      },
      options: { responsive: true, plugins: { legend: { position: "top" } } },
    });
  }

  const sinkingRaw = state.planners.sinking?.lines || "";
  const sinkingRows = String(sinkingRaw)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => {
      const [name, targetRaw, currentRaw, dueRaw] = line.split("|").map((part) => String(part || "").trim());
      const target = Math.max(0, toNumber(targetRaw));
      const current = Math.max(0, toNumber(currentRaw));
      const due = parseDate(dueRaw);
      const monthsLeft = due ? Math.max(1, monthDiffCeil(new Date(), due)) : 1;
      const remaining = Math.max(0, target - current);
      const monthly = remaining / monthsLeft;
      return { name: name || "Goal", target, current, dueRaw, monthsLeft, monthly, remaining };
    });
  const sinkingNeed = sinkingRows.reduce((sum, row) => sum + row.remaining, 0);
  const sinkingMonthly = sinkingRows.reduce((sum, row) => sum + row.monthly, 0);
  selectors.plannerSinkingNeed.textContent = currency.format(sinkingNeed);
  selectors.plannerSinkingMonthly.textContent = currency.format(sinkingMonthly);
  if (selectors.plannerSinkingTable) {
    selectors.plannerSinkingTable.innerHTML = sinkingRows.map((row) => `
      <tr>
        <td>${row.name}</td>
        <td>${currency.format(row.target)}</td>
        <td>${currency.format(row.current)}</td>
        <td>${row.dueRaw || "-"}</td>
        <td>${row.monthsLeft}</td>
        <td>${currency.format(row.monthly)}</td>
      </tr>
    `).join("");
  }
  if (charts.plannerSinking) charts.plannerSinking.destroy();
  if (selectors.plannerSinkingChart && sinkingRows.length) {
    charts.plannerSinking = new Chart(selectors.plannerSinkingChart.getContext("2d"), {
      type: "bar",
      data: {
        labels: sinkingRows.map((row) => row.name),
        datasets: [{ label: "Required Monthly", data: sinkingRows.map((row) => row.monthly), backgroundColor: "#f2cc8f" }],
      },
      options: { responsive: true, plugins: { legend: { display: false } } },
    });
  }

  const taxConfig = {
    status: state.planners.tax?.status || "single",
    income: Math.max(0, toNumber(state.planners.tax?.income)),
    pretax: Math.max(0, toNumber(state.planners.tax?.pretax)),
    adjustments: Math.max(0, toNumber(state.planners.tax?.adjustments)),
    credits: Math.max(0, toNumber(state.planners.tax?.credits)),
    stateRate: Math.max(0, toNumber(state.planners.tax?.stateRate || 5)),
  };
  const standardDeduction = {
    single: 14600,
    mfj: 29200,
    hoh: 21900,
  }[taxConfig.status] || 14600;
  const brackets = {
    single: [
      { limit: 11600, rate: 0.10 },
      { limit: 47150, rate: 0.12 },
      { limit: 100525, rate: 0.22 },
      { limit: 191950, rate: 0.24 },
      { limit: 243725, rate: 0.32 },
      { limit: 609350, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
    mfj: [
      { limit: 23200, rate: 0.10 },
      { limit: 94300, rate: 0.12 },
      { limit: 201050, rate: 0.22 },
      { limit: 383900, rate: 0.24 },
      { limit: 487450, rate: 0.32 },
      { limit: 731200, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
    hoh: [
      { limit: 16550, rate: 0.10 },
      { limit: 63100, rate: 0.12 },
      { limit: 100500, rate: 0.22 },
      { limit: 191950, rate: 0.24 },
      { limit: 243700, rate: 0.32 },
      { limit: 609350, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
  }[taxConfig.status];
  const taxableIncome = Math.max(0, taxConfig.income - taxConfig.pretax - taxConfig.adjustments - standardDeduction);
  const federalBase = computeFederalTax(taxableIncome, brackets);
  const federalTax = Math.max(0, federalBase - taxConfig.credits);
  const stateTax = Math.max(0, taxableIncome * (taxConfig.stateRate / 100));
  const netIncome = taxConfig.income - taxConfig.pretax - taxConfig.adjustments - federalTax - stateTax;
  selectors.plannerTaxTaxable.textContent = currency.format(taxableIncome);
  selectors.plannerTaxFederal.textContent = currency.format(federalTax);
  selectors.plannerTaxState.textContent = currency.format(stateTax);
  selectors.plannerTaxNet.textContent = currency.format(netIncome);
  if (charts.plannerTax) charts.plannerTax.destroy();
  if (selectors.plannerTaxChart) {
    charts.plannerTax = new Chart(selectors.plannerTaxChart.getContext("2d"), {
      type: "doughnut",
      data: {
        labels: ["Federal Tax", "State Tax", "Net Income"],
        datasets: [{
          data: [federalTax, stateTax, Math.max(0, netIncome)],
          backgroundColor: ["#d45c2c", "#f2cc8f", "#2c9a56"],
        }],
      },
      options: { responsive: true, plugins: { legend: { position: "bottom" } } },
    });
  }

  const cashConfig = {
    months: Math.max(3, toNumber(state.planners.cashflow?.months || 6)),
    opening: toNumber(state.planners.cashflow?.opening),
    incomeGrowth: toNumber(state.planners.cashflow?.incomeGrowth),
    expenseGrowth: toNumber(state.planners.cashflow?.expenseGrowth),
  };
  const autoOpening = state.accounts
    .filter((account) => account.type === "debit")
    .reduce((sum, account) => sum + getAccountBalance(account.id), 0);
  let balance = cashConfig.opening === 0 ? autoOpening : cashConfig.opening;
  const baseIncome = averageMonthlyTransactions("income", 6) + recurringMonthlyAmount("income");
  const baseExpense = averageMonthlyTransactions("expense", 6) + recurringMonthlyAmount("expense");
  const cashLabels = [];
  const cashBalances = [];
  const cashInflows = [];
  const cashOutflows = [];
  for (let i = 0; i < cashConfig.months; i += 1) {
    const income = baseIncome * Math.pow(1 + cashConfig.incomeGrowth / 100, i);
    const expense = baseExpense * Math.pow(1 + cashConfig.expenseGrowth / 100, i);
    balance += income - expense;
    cashLabels.push(`M${i + 1}`);
    cashBalances.push(balance);
    cashInflows.push(income);
    cashOutflows.push(expense);
  }
  selectors.plannerCashflow30.textContent = currency.format(cashBalances[0] || balance);
  selectors.plannerCashflow60.textContent = currency.format(cashBalances[1] || cashBalances[0] || balance);
  selectors.plannerCashflow90.textContent = currency.format(cashBalances[2] || cashBalances[cashBalances.length - 1] || balance);
  if (charts.plannerCashflow) charts.plannerCashflow.destroy();
  if (selectors.plannerCashflowChart && cashLabels.length) {
    charts.plannerCashflow = new Chart(selectors.plannerCashflowChart.getContext("2d"), {
      type: "line",
      data: {
        labels: cashLabels,
        datasets: [
          { label: "Balance", data: cashBalances, borderColor: "#3d405b", yAxisID: "y" },
          { label: "Inflow", data: cashInflows, borderColor: "#2c9a56", yAxisID: "y1" },
          { label: "Outflow", data: cashOutflows, borderColor: "#d45c2c", yAxisID: "y1" },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { position: "top" } },
        scales: {
          y: { type: "linear", position: "left" },
          y1: { type: "linear", position: "right", grid: { drawOnChartArea: false } },
        },
      },
    });
  }
}

function parseDate(value) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

function inDateWindow(date, start, end) {
  if (!date) return false;
  if (start && date < start) return false;
  if (end && date > end) return false;
  return true;
}

function monthlyPayment(balance, ratePerPeriod, remainingPeriods) {
  if (remainingPeriods <= 0) return balance;
  if (ratePerPeriod === 0) return balance / remainingPeriods;
  const factor = Math.pow(1 + ratePerPeriod, remainingPeriods);
  return balance * (ratePerPeriod * factor) / (factor - 1);
}

function normalizeRateChanges(rateChanges, baseRate) {
  const cleaned = Array.isArray(rateChanges) ? rateChanges : [];
  const items = cleaned
    .filter((item) => item && item.date && item.rate !== undefined)
    .map((item) => ({ date: item.date, rate: Number(item.rate) }))
    .filter((item) => !Number.isNaN(item.rate))
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  return [{ date: null, rate: baseRate }, ...items];
}

function getRateForDate(date, rateChanges, baseRate, rateType) {
  if (rateType === "fixed") return baseRate;
  const items = normalizeRateChanges(rateChanges, baseRate);
  let current = baseRate;
  items.forEach((item) => {
    if (item.date && date >= new Date(`${item.date}T00:00:00`)) {
      current = item.rate;
    }
  });
  return current;
}

function yearsSince(start, current) {
  if (!start || !current) return 0;
  const years = current.getFullYear() - start.getFullYear();
  const beforeAnniversary =
    current.getMonth() < start.getMonth() ||
    (current.getMonth() === start.getMonth() && current.getDate() < start.getDate());
  return Math.max(0, years - (beforeAnniversary ? 1 : 0));
}

function adjustedAnnual(base, increasePct, startDate, currentDate) {
  if (!base) return 0;
  if (!startDate || !currentDate) return base;
  const years = yearsSince(startDate, currentDate);
  const factor = Math.pow(1 + (Number(increasePct || 0) / 100), years);
  return base * factor;
}

function monthsBetweenInclusive(startDate, endDate) {
  if (!startDate || !endDate) return 12;
  const start = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
  const end = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
  const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1;
  return Math.max(months, 1);
}

function escrowForDate(items, currentDate) {
  if (!items || !items.length) return 0;
  return items.reduce((sum, item) => {
    const start = parseDate(item.startDate);
    const end = parseDate(item.endDate);
    if (!inDateWindow(currentDate, start, end)) return sum;
    const totalForRange = adjustedAnnual(Number(item.annualAmount || 0), Number(item.annualIncrease || 0), start, currentDate);
    const monthsSpan = monthsBetweenInclusive(start, end);
    return sum + (totalForRange / monthsSpan);
  }, 0);
}

function isDueThisMonth(currentDate, startDate, frequencyMonths) {
  if (!currentDate || !startDate) return false;
  const monthsDiff =
    (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
    (currentDate.getMonth() - startDate.getMonth());
  if (monthsDiff < 0) return false;
  return monthsDiff % frequencyMonths === 0;
}

function calculateMortgageSchedule(data) {
  const basePrincipal = Number(data.loanAmount);
  const overrideBalance = Number(data.overrideBalance || 0);
  const principal = overrideBalance > 0 ? overrideBalance : basePrincipal;
  const baseRate = Number(data.annualRate);
  const rateType = data.rateType || "fixed";
  const termYears = Number(data.termYears);
  if (principal <= 0 || termYears <= 0) return [];

  const startDate = parseDate(data.overrideStartDate || data.startDate);
  const totalMonths = Number(data.overrideRemainingMonths || 0) > 0 ? Number(data.overrideRemainingMonths) : termYears * 12;
  const frequency = data.paymentFrequency || "monthly";
  const extraMonthly = Number(data.extraPrincipal || 0);
  const monthlyBudget = Number(data.monthlyBudget || 0);

  const escrowItems = Array.isArray(data.escrowItems) ? data.escrowItems : [];

  const hoaEnabled = Boolean(data.hoaEnabled);
  const hoaAmount = hoaEnabled ? Number(data.hoaAmount || 0) : 0;
  const hoaFrequency = Number(data.hoaFrequency || 1);
  const hoaStart = parseDate(data.hoaStart);
  const hoaEnd = parseDate(data.hoaEnd);

  const pmiEnabled = Boolean(data.pmiEnabled);
  const pmiMonthly = pmiEnabled ? Number(data.pmiMonthly || 0) : 0;
  const pmiRateAnnual = pmiEnabled ? Number(data.pmiRateAnnual || 0) : 0;
  const pmiEnd = pmiEnabled ? parseDate(data.pmiEnd) : null;

  const reserveMonths = Number(data.reserveMonths || 0);
  const rateChanges = data.rateChanges || [];

  let balance = principal;
  let schedule = [];

  if (frequency === "biweekly") {
    const periods = Math.max(1, Math.round(totalMonths * 26 / 12));
    let currentDate = startDate ? new Date(startDate) : null;
    let reserveBalance = 0;
    const monthlyBuckets = new Map();
    const perPaymentSchedule = [];
    let scheduledRate = null;
    let scheduledPayment = 0;

    for (let i = 0; i < periods && balance > 0.01; i += 1) {
      const rate = getRateForDate(currentDate, rateChanges, baseRate, rateType);
      const periodRate = (rate / 100) / 26;
      const remaining = Math.max(1, periods - i);
      if (
        scheduledRate === null ||
        (rateType !== "fixed" && Math.abs(rate - scheduledRate) > 1e-10)
      ) {
        scheduledPayment = monthlyPayment(balance, periodRate, remaining);
        scheduledRate = rate;
      }
      const extraPerPeriod = extraMonthly * 12 / 26;
      const interest = balance * periodRate;
      let principalPay = Math.max(0, scheduledPayment - interest) + extraPerPeriod;
      if (principalPay > balance) principalPay = balance;
      balance -= principalPay;

      const monthKey = currentDate ? `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}` : `${i + 1}`;
      if (!monthlyBuckets.has(monthKey)) {
        monthlyBuckets.set(monthKey, { date: currentDate ? new Date(currentDate) : null, principal: 0, interest: 0 });
      }
      const bucket = monthlyBuckets.get(monthKey);
      bucket.principal += principalPay;
      bucket.interest += interest;
      bucket.balance = balance;

      const perDate = currentDate ? currentDate.toISOString().slice(0, 10) : "";
      const override = (data.scheduleOverrides && data.scheduleOverrides[perDate]) ? data.scheduleOverrides[perDate] : null;
      const extraPrincipal = override && override.completed ? Number(override.extraPrincipal || 0) : 0;
      const extraInterest = override && override.completed ? Number(override.extraInterest || 0) : 0;
      const extraEscrow = override && override.completed ? Number(override.extraEscrow || 0) : 0;
      if (extraPrincipal > 0) {
        const extraPay = Math.min(extraPrincipal, Math.max(balance, 0));
        balance -= extraPay;
        principalPay += extraPay;
      }
      perPaymentSchedule.push({
        date: perDate,
        principal: principalPay,
        interest: interest + extraInterest,
        escrow: extraEscrow,
        hoa: 0,
        pmi: 0,
        reserve: 0,
        totalPayment: principalPay + (interest + extraInterest) + extraEscrow,
        balance: Math.max(balance, 0),
      });

      if (currentDate) currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 14);
    }

    const monthlySchedule = Array.from(monthlyBuckets.entries()).map(([_, bucket]) => {
      const current = bucket.date;
      const escrow = escrowForDate(escrowItems, current);

      const hoaDue = inDateWindow(current, hoaStart, hoaEnd) && isDueThisMonth(current, hoaStart, hoaFrequency) ? hoaAmount : 0;

      const pmi = (!pmiEnd || (current && current <= pmiEnd))
        ? Math.max(pmiMonthly, (pmiRateAnnual / 100) * (bucket.balance || principal) / 12)
        : 0;

      const reserveTarget = escrow * reserveMonths;
      let reserveContribution = 0;
      if (reserveTarget > 0 && reserveBalance < reserveTarget) {
        reserveContribution = Math.min(escrow, reserveTarget - reserveBalance);
        reserveBalance += reserveContribution;
      }

      const rowDate = current ? current.toISOString().slice(0, 10) : "";
      const override = (data.scheduleOverrides && data.scheduleOverrides[rowDate]) ? data.scheduleOverrides[rowDate] : null;
      const extraPrincipal = override && override.completed ? Number(override.extraPrincipal || 0) : 0;
      const extraInterest = override && override.completed ? Number(override.extraInterest || 0) : 0;
      const extraEscrow = override && override.completed ? Number(override.extraEscrow || 0) : 0;
      const adjustedBalance = Math.max((bucket.balance || 0) - Math.min(extraPrincipal, Math.max(bucket.balance || 0, 0)), 0);
      const total = (bucket.principal + extraPrincipal) + (bucket.interest + extraInterest) + (escrow + extraEscrow) + hoaDue + pmi + reserveContribution;
      return {
        date: rowDate,
        principal: bucket.principal + extraPrincipal,
        interest: bucket.interest + extraInterest,
        escrow: escrow + extraEscrow,
        hoa: hoaDue,
        pmi,
        reserve: reserveContribution,
        totalPayment: total,
        balance: adjustedBalance,
      };
    });

    if (data.viewMode === "per-payment") {
      const latest = perPaymentSchedule;
      if (latest.length) {
        // distribute monthly extras to the first payment of each month
        const monthlyMap = new Map(monthlySchedule.map((row) => [row.date.slice(0, 7), row]));
        latest.forEach((row) => {
          const key = row.date.slice(0, 7);
          const extras = monthlyMap.get(key);
          if (extras) {
            row.escrow = extras.escrow;
            row.hoa = extras.hoa;
            row.pmi = extras.pmi;
            row.reserve = extras.reserve;
            row.totalPayment = row.principal + row.interest + row.escrow + row.hoa + row.pmi + row.reserve;
            monthlyMap.delete(key);
          }
        });
      }
      schedule = latest;
    } else {
      schedule = monthlySchedule;
    }
  } else {
    let currentDate = startDate ? new Date(startDate) : null;
    let reserveBalance = 0;
    let i = 0;
    let scheduledRate = null;
    let scheduledPayment = 0;
    while (balance > 0.01 && i < totalMonths) {
      const rate = getRateForDate(currentDate, rateChanges, baseRate, rateType);
      const monthlyRate = (rate / 100) / 12;
      const remaining = Math.max(1, totalMonths - i);
      if (
        scheduledRate === null ||
        (rateType !== "fixed" && Math.abs(rate - scheduledRate) > 1e-10)
      ) {
        scheduledPayment = monthlyPayment(balance, monthlyRate, remaining);
        scheduledRate = rate;
      }
      const interest = balance * monthlyRate;
      let principalPay = Math.max(0, scheduledPayment - interest) + extraMonthly;
      if (principalPay > balance) principalPay = balance;
      balance -= principalPay;

      const escrow = escrowForDate(escrowItems, currentDate);

      const hoaDue = inDateWindow(currentDate, hoaStart, hoaEnd) && isDueThisMonth(currentDate, hoaStart, hoaFrequency) ? hoaAmount : 0;

      const pmi = (!pmiEnd || (currentDate && currentDate <= pmiEnd))
        ? Math.max(pmiMonthly, (pmiRateAnnual / 100) * balance / 12)
        : 0;

      const reserveTarget = escrow * reserveMonths;
      let reserveContribution = 0;
      if (reserveTarget > 0 && reserveBalance < reserveTarget) {
        reserveContribution = Math.min(escrow, reserveTarget - reserveBalance);
        reserveBalance += reserveContribution;
      }

      const rowDate = currentDate ? currentDate.toISOString().slice(0, 10) : "";
      const override = (data.scheduleOverrides && data.scheduleOverrides[rowDate]) ? data.scheduleOverrides[rowDate] : null;
      const extraPrincipal = override && override.completed ? Number(override.extraPrincipal || 0) : 0;
      const extraInterest = override && override.completed ? Number(override.extraInterest || 0) : 0;
      const extraEscrow = override && override.completed ? Number(override.extraEscrow || 0) : 0;
      let adjustedPrincipal = principalPay + extraPrincipal;
      if (adjustedPrincipal > balance + principalPay) adjustedPrincipal = balance + principalPay;
      balance -= extraPrincipal > 0 ? Math.min(extraPrincipal, Math.max(balance, 0)) : 0;
      schedule.push({
        date: rowDate,
        principal: adjustedPrincipal,
        interest: interest + extraInterest,
        escrow: escrow + extraEscrow,
        hoa: hoaDue,
        pmi,
        reserve: reserveContribution,
        totalPayment: adjustedPrincipal + (interest + extraInterest) + (escrow + extraEscrow) + hoaDue + pmi + reserveContribution,
        balance: Math.max(balance, 0),
      });

      if (currentDate) currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate());
      i += 1;
    }
  }

  return schedule;
}

function renderMortgage(schedule, data) {
  if (!schedule.length) {
    selectors.mortgageTable.innerHTML = "";
    tableFilterSourceRows["mortgage-table"] = [];
    updateColumnFilterOptions("mortgage-table");
    applyColumnOrderToTable("mortgage-table");
    selectors.mortgageMonthlyPi.textContent = "$0.00";
    selectors.mortgageMonthlyEscrow.textContent = "$0.00";
    selectors.mortgageMonthlyExtra.textContent = "$0.00";
    selectors.mortgageMonthlyReserve.textContent = "$0.00";
    selectors.mortgageMonthlyTotal.textContent = "$0.00";
    selectors.mortgageMonthlyLeftover.textContent = "$0.00";
    if (selectors.mortgageTimeRemaining) selectors.mortgageTimeRemaining.textContent = "0 years 0 months";
    if (selectors.mortgageTimeReduced) selectors.mortgageTimeReduced.textContent = "0 years 0 months";
    if (charts.mortgageBreakdown) charts.mortgageBreakdown.destroy();
    if (charts.mortgageBalance) charts.mortgageBalance.destroy();
    return;
  }

  const first = schedule[0];
  const monthlyTotal = first.totalPayment;
  const monthlyLeftover = Number(data.monthlyBudget || 0) - monthlyTotal;

  selectors.mortgageMonthlyPi.textContent = currency.format(first.principal + first.interest);
  selectors.mortgageMonthlyEscrow.textContent = currency.format(first.escrow);
  selectors.mortgageMonthlyExtra.textContent = currency.format((first.hoa || 0) + (first.pmi || 0));
  selectors.mortgageMonthlyReserve.textContent = currency.format(first.reserve || 0);
  selectors.mortgageMonthlyTotal.textContent = currency.format(monthlyTotal);
  selectors.mortgageMonthlyLeftover.textContent = currency.format(monthlyLeftover);
  const currentRemainingMonths = estimateRemainingMonthsFromSchedule(schedule);
  const baselineProjection = {
    ...(data || {}),
    extraPrincipal: 0,
    scheduleOverrides: removeExtraPrincipalFromOverrides((data && data.scheduleOverrides) || {}),
  };
  const baselineSchedule = calculateMortgageSchedule(baselineProjection);
  const baselineRemainingMonths = estimateRemainingMonthsFromSchedule(baselineSchedule) || currentRemainingMonths;
  const reducedMonths = Math.max(baselineRemainingMonths - currentRemainingMonths, 0);
  if (selectors.mortgageTimeRemaining) {
    selectors.mortgageTimeRemaining.textContent = formatDurationMonths(currentRemainingMonths);
  }
  if (selectors.mortgageTimeReduced) {
    selectors.mortgageTimeReduced.textContent = formatDurationMonths(reducedMonths);
  }

  const overrides = (data && data.scheduleOverrides) || {};
  const rowModels = schedule.map((row) => {
    const override = overrides[row.date] || {};
    const principal = currency.format(row.principal);
    const interest = currency.format(row.interest);
    const escrow = currency.format(row.escrow);
    const hoa = currency.format(row.hoa || 0);
    const pmi = currency.format(row.pmi || 0);
    const reserve = currency.format(row.reserve || 0);
    const totalPayment = currency.format(row.totalPayment);
    const balance = currency.format(row.balance);
    const completed = override.completed ? "yes" : "no";
    const extraPrincipal = Number(override.extraPrincipal || 0);
    const extraInterest = Number(override.extraInterest || 0);
    const extraEscrow = Number(override.extraEscrow || 0);

    return {
      row,
      extraPrincipal,
      extraInterest,
      extraEscrow,
      values: [
        row.date,
        principal,
        interest,
        escrow,
        hoa,
        pmi,
        reserve,
        totalPayment,
        balance,
        completed,
        String(extraPrincipal),
        String(extraInterest),
        String(extraEscrow),
      ],
      html: `
      <tr>
        <td>${row.date}</td>
        <td>${principal}</td>
        <td>${interest}</td>
        <td>${escrow}</td>
        <td>${hoa}</td>
        <td>${pmi}</td>
        <td>${reserve}</td>
        <td>${totalPayment}</td>
        <td>${balance}</td>
        <td><input type="checkbox" data-action="toggle-complete" data-date="${row.date}" ${override.completed ? "checked" : ""} /></td>
        <td><input type="number" step="0.01" data-action="extra-principal" data-date="${row.date}" value="${extraPrincipal}" /></td>
        <td><input type="number" step="0.01" data-action="extra-interest" data-date="${row.date}" value="${extraInterest}" /></td>
        <td><input type="number" step="0.01" data-action="extra-escrow" data-date="${row.date}" value="${extraEscrow}" /></td>
        <td><button data-action="save-override" data-date="${row.date}">Save</button></td>
      </tr>
    `,
    };
  });
  tableFilterSourceRows["mortgage-table"] = rowModels.map((item) => item.values);
  updateColumnFilterOptions("mortgage-table");

  const filteredRows = filterAndSortRows("mortgage-table", rowModels);
  const totals = filteredRows.reduce((acc, item) => {
    const row = item.row;
    acc.principal += row.principal || 0;
    acc.interest += row.interest || 0;
    acc.escrow += row.escrow || 0;
    acc.hoa += row.hoa || 0;
    acc.pmi += row.pmi || 0;
    acc.reserve += row.reserve || 0;
    acc.totalPayment += row.totalPayment || 0;
    acc.extraPrincipal += Number(item.extraPrincipal || 0);
    acc.extraInterest += Number(item.extraInterest || 0);
    acc.extraEscrow += Number(item.extraEscrow || 0);
    return acc;
  }, {
    principal: 0,
    interest: 0,
    escrow: 0,
    hoa: 0,
    pmi: 0,
    reserve: 0,
    totalPayment: 0,
    extraPrincipal: 0,
    extraInterest: 0,
    extraEscrow: 0,
  });

  const rowsHtml = filteredRows.map((item) => item.html).join("");

  const totalsRow = `
    <tr>
      <td><strong>Total</strong></td>
      <td><strong>${currency.format(totals.principal)}</strong></td>
      <td><strong>${currency.format(totals.interest)}</strong></td>
      <td><strong>${currency.format(totals.escrow)}</strong></td>
      <td><strong>${currency.format(totals.hoa)}</strong></td>
      <td><strong>${currency.format(totals.pmi)}</strong></td>
      <td><strong>${currency.format(totals.reserve)}</strong></td>
      <td><strong>${currency.format(totals.totalPayment)}</strong></td>
      <td>-</td>
      <td></td>
      <td><strong>${currency.format(totals.extraPrincipal)}</strong></td>
      <td><strong>${currency.format(totals.extraInterest)}</strong></td>
      <td><strong>${currency.format(totals.extraEscrow)}</strong></td>
      <td></td>
    </tr>
  `;

  selectors.mortgageTable.innerHTML = rowsHtml + totalsRow;
  applyColumnOrderToTable("mortgage-table");

  if (charts.mortgageBreakdown) charts.mortgageBreakdown.destroy();
  if (charts.mortgageBalance) charts.mortgageBalance.destroy();

  const breakdownCtx = document.getElementById("mortgage-chart-breakdown").getContext("2d");
  charts.mortgageBreakdown = new Chart(breakdownCtx, {
    type: "bar",
    data: {
      labels: ["Principal", "Interest", "Escrow", "HOA", "PMI", "Reserve"],
      datasets: [{
        data: [first.principal, first.interest, first.escrow, first.hoa || 0, first.pmi || 0, first.reserve || 0],
        backgroundColor: ["#4db890", "#d45c2c", "#5ac8fa", "#f2cc8f", "#3d405b", "#81b29a"],
      }],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
    },
  });

  const balanceCtx = document.getElementById("mortgage-chart-balance").getContext("2d");
  charts.mortgageBalance = new Chart(balanceCtx, {
    type: "line",
    data: {
      labels: schedule.map((row) => row.date),
      datasets: [{
        label: "Balance",
        data: schedule.map((row) => row.balance),
        borderColor: "#3d405b",
        backgroundColor: "rgba(61, 64, 91, 0.2)",
        tension: 0.3,
      }],
    },
    options: {
      responsive: true,
      plugins: { legend: { position: "top" } },
    },
  });
}

function renderMortgageRateTable() {
  if (!selectors.mortgageRateTable) return;
  if (state.mortgage && state.mortgage.rateType === "fixed") {
    selectors.mortgageRateTable.innerHTML = "";
    return;
  }
  const rateChanges = (state.mortgage && state.mortgage.rateChanges) ? state.mortgage.rateChanges : [];
  selectors.mortgageRateTable.innerHTML = rateChanges
    .map((item, index) => `
      <tr>
        <td>${item.date}</td>
        <td>${item.rate}</td>
        <td>
          <div class="action-btns">
            <button data-action="delete-rate" data-index="${index}">Delete</button>
          </div>
        </td>
      </tr>
    `)
    .join("");
}

function renderEscrowItems() {
  if (!selectors.escrowTable) return;
  const items = (state.mortgage && state.mortgage.escrowItems) ? state.mortgage.escrowItems : [];
  selectors.escrowTable.innerHTML = items
    .map((item) => `
      <tr>
        <td>${item.name}</td>
        <td>${currency.format(Number(item.annualAmount || 0))}</td>
        <td>${item.startDate || "-"}</td>
        <td>${item.endDate || "-"}</td>
        <td>${item.annualIncrease || 0}%</td>
        <td>
          <div class="action-btns">
            <button data-action="edit-escrow" data-id="${item.id}">Edit</button>
            <button data-action="delete-escrow" data-id="${item.id}">Delete</button>
          </div>
        </td>
      </tr>
    `)
    .join("");
}

function updateMortgageOptionalFields() {
  const hoaOn = selectors.mortgageHoaEnabled.checked;
  selectors.mortgageHoa.disabled = !hoaOn;
  selectors.mortgageHoaFrequency.disabled = !hoaOn;
  selectors.mortgageHoaStart.disabled = !hoaOn;
  selectors.mortgageHoaEnd.disabled = !hoaOn;

  const pmiOn = selectors.mortgagePmiEnabled.checked;
  selectors.mortgagePmi.disabled = !pmiOn;
  selectors.mortgagePmiRate.disabled = !pmiOn;
  selectors.mortgagePmiEnd.disabled = !pmiOn;
}

function resetEscrowInputs() {
  selectors.escrowEditId.value = "";
  selectors.escrowName.value = "";
  selectors.escrowAmount.value = "";
  selectors.escrowStart.value = "";
  selectors.escrowEnd.value = "";
  selectors.escrowIncrease.value = 0;
  selectors.escrowSubmit.textContent = "Add Escrow Item";
}

function getPlannerSheetRows() {
  const planners = state.planners || {};
  return {
    PlannerDebt: [planners.debt || {}],
    PlannerNetWorth: [planners.networth || {}],
    PlannerEmergency: [planners.emergency || {}],
    PlannerRetirement: [planners.retirement || {}],
    PlannerSinking: [planners.sinking || {}],
    PlannerTax: [planners.tax || {}],
    PlannerCashflow: [planners.cashflow || {}],
  };
}

function firstNonFooterRow(rows) {
  if (!Array.isArray(rows)) return null;
  return rows.find((row) => {
    if (!row || typeof row !== "object") return false;
    return !Object.values(row).some((value) => String(value || "").includes(EXCEL_DEVELOPER_FOOTER));
  }) || null;
}

function parsePlannerSection(section) {
  if (!section || typeof section !== "object") return {};
  const normalized = {};
  Object.entries(section).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    const asNumber = Number(value);
    normalized[key] = Number.isFinite(asNumber) && String(value).trim() !== "" ? asNumber : value;
  });
  return normalized;
}

function exportMortgageSchedule() {
  if (typeof XLSX === "undefined") {
    alert("Excel export requires the XLSX library. Please refresh the page.");
    return;
  }
  if (!state.mortgage) {
    alert("No mortgage data to export yet.");
    return;
  }
  const projection = getMortgageProjectionInput();
  const schedule = projection ? calculateMortgageSchedule(projection) : [];
  const workbook = XLSX.utils.book_new();
  const totals = schedule.reduce((acc, row) => {
    acc.principal += row.principal || 0;
    acc.interest += row.interest || 0;
    acc.escrow += row.escrow || 0;
    acc.hoa += row.hoa || 0;
    acc.pmi += row.pmi || 0;
    acc.reserve += row.reserve || 0;
    acc.totalPayment += row.totalPayment || 0;
    return acc;
  }, { principal: 0, interest: 0, escrow: 0, hoa: 0, pmi: 0, reserve: 0, totalPayment: 0 });
  const scheduleWithTotal = schedule.concat([{
    date: "TOTAL",
    principal: totals.principal,
    interest: totals.interest,
    escrow: totals.escrow,
    hoa: totals.hoa,
    pmi: totals.pmi,
    reserve: totals.reserve,
    totalPayment: totals.totalPayment,
    balance: "",
  }]);
  const scheduleSheet = XLSX.utils.json_to_sheet(scheduleWithTotal);
  const inputSheet = XLSX.utils.json_to_sheet([projection || state.mortgage]);
  const paymentsSheet = XLSX.utils.json_to_sheet(state.mortgagePayments || []);
  const autoLoanPaymentsSheet = XLSX.utils.json_to_sheet(state.autoLoanPayments || []);
  const studentLoanPaymentsSheet = XLSX.utils.json_to_sheet(state.studentLoanPayments || []);
  const escrowSheet = XLSX.utils.json_to_sheet((state.mortgage && state.mortgage.escrowItems) ? state.mortgage.escrowItems : []);
  const overridesData = Object.entries((state.mortgage && state.mortgage.scheduleOverrides) ? state.mortgage.scheduleOverrides : {})
    .map(([date, value]) => ({ date, ...value }));
  const overridesSheet = XLSX.utils.json_to_sheet(overridesData);
  const autoLoanInputsSheet = XLSX.utils.json_to_sheet(state.autoLoan ? [state.autoLoan] : []);
  const autoLoanScheduleSheet = XLSX.utils.json_to_sheet(
    state.autoLoan ? (calculateAutoLoanSchedule(state.autoLoan).schedule || []) : []
  );
  const studentLoanInputsSheet = XLSX.utils.json_to_sheet(state.studentLoan ? [state.studentLoan] : []);
  const studentLoanScheduleSheet = XLSX.utils.json_to_sheet(
    state.studentLoan ? (calculateStudentLoanSchedule(state.studentLoan).schedule || []) : []
  );
  const plannerSheets = Object.fromEntries(
    Object.entries(getPlannerSheetRows()).map(([name, rows]) => [name, XLSX.utils.json_to_sheet(rows)])
  );
  const changesSheet = XLSX.utils.json_to_sheet(
    [
      ...(state.mortgagePayments || []).map((p) => ({
        date: p.datetime,
        type: "Payment",
        principal: p.principal || 0,
        interest: p.interest || 0,
        escrow: p.escrow || 0,
        hoa: p.hoa || 0,
        pmi: p.pmi || 0,
        reserve: p.reserve || 0,
        total: p.total || 0,
        source: p.source || "",
        note: p.note || "",
      })),
      ...overridesData.filter((o) => o.completed).map((o) => ({
        date: o.date,
        type: "Override",
        principal: o.extraPrincipal || 0,
        interest: o.extraInterest || 0,
        escrow: o.extraEscrow || 0,
        hoa: 0,
        pmi: 0,
        reserve: 0,
        total: (Number(o.extraPrincipal || 0) + Number(o.extraInterest || 0) + Number(o.extraEscrow || 0)),
        source: "Schedule",
        note: "Completed schedule override",
      })),
    ]
  );
  [
    inputSheet,
    scheduleSheet,
    paymentsSheet,
    autoLoanPaymentsSheet,
    studentLoanPaymentsSheet,
    escrowSheet,
    overridesSheet,
    autoLoanInputsSheet,
    autoLoanScheduleSheet,
    studentLoanInputsSheet,
    studentLoanScheduleSheet,
    ...Object.values(plannerSheets),
    changesSheet,
  ].forEach(appendDeveloperFooterRow);
  XLSX.utils.book_append_sheet(workbook, inputSheet, "MortgageInputs");
  XLSX.utils.book_append_sheet(workbook, scheduleSheet, "MortgageSchedule");
  XLSX.utils.book_append_sheet(workbook, paymentsSheet, "MortgagePayments");
  XLSX.utils.book_append_sheet(workbook, autoLoanPaymentsSheet, "AutoLoanPayments");
  XLSX.utils.book_append_sheet(workbook, studentLoanPaymentsSheet, "StudentLoanPayments");
  XLSX.utils.book_append_sheet(workbook, escrowSheet, "MortgageEscrow");
  XLSX.utils.book_append_sheet(workbook, overridesSheet, "MortgageOverrides");
  XLSX.utils.book_append_sheet(workbook, autoLoanInputsSheet, "AutoLoanInputs");
  XLSX.utils.book_append_sheet(workbook, autoLoanScheduleSheet, "AutoLoanSchedule");
  XLSX.utils.book_append_sheet(workbook, studentLoanInputsSheet, "StudentLoanInputs");
  XLSX.utils.book_append_sheet(workbook, studentLoanScheduleSheet, "StudentLoanSchedule");
  Object.entries(plannerSheets).forEach(([name, sheet]) => XLSX.utils.book_append_sheet(workbook, sheet, name));
  XLSX.utils.book_append_sheet(workbook, changesSheet, "MortgageChanges");
  const timestamp = new Date().toISOString().slice(0, 10);
  exportWorkbook(workbook, `mortgage-schedule-${timestamp}.xlsx`);
}

function getMortgageProjectionInput() {
  if (!state.mortgage) return null;
  const payments = state.mortgagePayments || [];
  const principalPaid = payments.reduce((sum, item) => sum + Number(item.principal || 0), 0);
  const latestDate = payments.length
    ? payments.map((p) => new Date(p.datetime)).sort((a, b) => b - a)[0]
    : null;
  const startDate = parseDate(state.mortgage.startDate);
  let monthsElapsed = 0;
  if (startDate && latestDate) {
    monthsElapsed = (latestDate.getFullYear() - startDate.getFullYear()) * 12 + (latestDate.getMonth() - startDate.getMonth());
    if (monthsElapsed < 0) monthsElapsed = 0;
  }
  const totalMonths = Number(state.mortgage.termYears || 0) * 12;
  const remainingMonths = Math.max(totalMonths - monthsElapsed, 1);
  const overrides = state.mortgage.scheduleOverrides || {};
  const completedOverrideDates = Object.keys(overrides).filter((key) => overrides[key].completed);
  const overrideLatest = completedOverrideDates.length
    ? completedOverrideDates.map((d) => new Date(d)).sort((a, b) => b - a)[0]
    : null;
  const fromStart = Boolean(state.mortgage.viewFromStart);
  return {
    ...state.mortgage,
    overrideBalance: Math.max(Number(state.mortgage.loanAmount || 0) - principalPaid, 0),
    overrideStartDate: fromStart
      ? state.mortgage.startDate
      : ((overrideLatest || latestDate) ? (overrideLatest || latestDate).toISOString().slice(0, 10) : state.mortgage.startDate),
    overrideRemainingMonths: fromStart ? totalMonths : remainingMonths,
    viewMode: state.mortgage.viewMode || "monthly",
    scheduleOverrides: state.mortgage.scheduleOverrides || {},
  };
}

function toNumber(value) {
  const parsed = Number(value || 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function calculateAutoLoanBaseValues(data) {
  const vehiclePrice = toNumber(data.vehiclePrice);
  const downPayment = toNumber(data.downPayment);
  const tradeInValue = toNumber(data.tradeInValue);
  const tradeInPayoff = toNumber(data.tradeInPayoff);
  const rebate = toNumber(data.rebate);
  const salesTaxRate = toNumber(data.salesTaxRate);
  const titleFee = toNumber(data.titleFee);
  const registrationFee = toNumber(data.registrationFee);
  const docFee = toNumber(data.docFee);
  const otherFee = toNumber(data.otherFee);
  const gap = toNumber(data.gap);
  const warranty = toNumber(data.warranty);

  const taxableAmount = Math.max(vehiclePrice - tradeInValue - rebate, 0);
  const salesTax = taxableAmount * (salesTaxRate / 100);
  const totalFees = titleFee + registrationFee + docFee + otherFee + gap + warranty;
  const amountFinanced = Math.max(
    vehiclePrice - downPayment - rebate - tradeInValue + tradeInPayoff + salesTax + totalFees,
    0
  );

  return {
    vehiclePrice,
    downPayment,
    tradeInValue,
    tradeInPayoff,
    rebate,
    salesTaxRate,
    titleFee,
    registrationFee,
    docFee,
    otherFee,
    gap,
    warranty,
    taxableAmount,
    salesTax,
    totalFees,
    amountFinanced,
  };
}

function getAutoLoanProjectionInput() {
  if (!state.autoLoan) return null;
  return {
    ...state.autoLoan,
    scheduleOverrides: state.autoLoan.scheduleOverrides || {},
  };
}

function calculateAutoLoanSchedule(data) {
  const base = calculateAutoLoanBaseValues(data || {});
  let balance = base.amountFinanced;
  const termMonths = Math.max(1, Math.round(toNumber(data.termMonths || 0)));
  const apr = Math.max(0, toNumber(data.apr));
  const frequency = data.paymentFrequency === "biweekly" ? "biweekly" : "monthly";
  const periods = frequency === "biweekly"
    ? Math.max(1, Math.round(termMonths * 26 / 12))
    : termMonths;
  const ratePerPeriod = apr / 100 / (frequency === "biweekly" ? 26 : 12);
  const extraMonthly = Math.max(0, toNumber(data.extraPrincipal || 0));
  const extraPerPeriod = frequency === "biweekly" ? (extraMonthly * 12 / 26) : extraMonthly;
  const overrides = data.scheduleOverrides || {};
  const schedule = [];
  if (balance <= 0) return { ...base, schedule, scheduledPayment: 0, extraPerPeriod: 0, frequency };

  let currentDate = parseDate(data.firstPaymentDate) || new Date();
  const scheduledPayment = monthlyPayment(balance, ratePerPeriod, periods);

  for (let i = 0; i < periods && balance > 0.01; i += 1) {
    const interest = ratePerPeriod > 0 ? (balance * ratePerPeriod) : 0;
    const principalFromPayment = Math.max(0, scheduledPayment - interest);
    const date = currentDate ? currentDate.toISOString().slice(0, 10) : String(i + 1);
    const override = overrides[date] || {};
    const oneTimeExtraInput = toNumber(override.extraPrincipal || 0);
    const oneTimeExtra = override.completed ? oneTimeExtraInput : 0;

    let principalPay = principalFromPayment + extraPerPeriod;
    if (principalPay > balance) principalPay = balance;
    balance -= principalPay;

    let oneTimeApplied = 0;
    if (oneTimeExtra > 0 && balance > 0) {
      oneTimeApplied = Math.min(oneTimeExtra, balance);
      balance -= oneTimeApplied;
      principalPay += oneTimeApplied;
    }

    const totalPayment = principalPay + interest;
    schedule.push({
      date,
      payment: totalPayment,
      principal: principalPay,
      interest,
      extraPrincipal: extraPerPeriod + oneTimeApplied,
      oneTimeExtraInput,
      oneTimeExtraApplied: oneTimeApplied,
      completed: Boolean(override.completed),
      balance: Math.max(balance, 0),
    });

    if (currentDate) {
      currentDate = frequency === "biweekly"
        ? new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 14)
        : new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate());
    }
  }

  return {
    ...base,
    schedule,
    scheduledPayment,
    extraPerPeriod,
    frequency,
  };
}

function clearAutoLoanDisplay() {
  if (selectors.autoLoanAmountFinanced) selectors.autoLoanAmountFinanced.textContent = "$0.00";
  if (selectors.autoLoanEstimatedPayment) selectors.autoLoanEstimatedPayment.textContent = "$0.00";
  if (selectors.autoLoanMonthlyEquivalent) selectors.autoLoanMonthlyEquivalent.textContent = "$0.00";
  if (selectors.autoLoanTotalInterest) selectors.autoLoanTotalInterest.textContent = "$0.00";
  if (selectors.autoLoanTotalCost) selectors.autoLoanTotalCost.textContent = "$0.00";
  if (selectors.autoLoanMonthlyLeftover) selectors.autoLoanMonthlyLeftover.textContent = "$0.00";
  if (selectors.autoLoanTimeRemaining) selectors.autoLoanTimeRemaining.textContent = "0 years 0 months";
  if (selectors.autoLoanTimeReduced) selectors.autoLoanTimeReduced.textContent = "0 years 0 months";
  if (selectors.autoLoanTable) selectors.autoLoanTable.innerHTML = "";
  if (charts.autoLoanBreakdown) charts.autoLoanBreakdown.destroy();
  if (charts.autoLoanBalance) charts.autoLoanBalance.destroy();
}

function renderAutoLoan() {
  if (!selectors.autoLoanTable) return;
  const projection = getAutoLoanProjectionInput();
  if (!projection) {
    clearAutoLoanDisplay();
    return;
  }

  const result = calculateAutoLoanSchedule(projection);
  const rows = result.schedule || [];
  if (!rows.length) {
    clearAutoLoanDisplay();
    return;
  }

  const first = rows[0];
  const monthlyEquivalent = result.frequency === "biweekly"
    ? (first.payment * 26 / 12)
    : first.payment;
  const monthlyBudget = toNumber(projection.monthlyBudget || 0);
  const totalInterest = rows.reduce((sum, row) => sum + toNumber(row.interest), 0);
  const totalPaid = rows.reduce((sum, row) => sum + toNumber(row.payment), 0);

  const baselineProjection = {
    ...projection,
    extraPrincipal: 0,
    scheduleOverrides: removeExtraPrincipalFromOverrides(projection.scheduleOverrides || {}),
  };
  const baselineResult = calculateAutoLoanSchedule(baselineProjection);
  const currentMonths = estimateRemainingMonthsFromSchedule(rows);
  const baselineMonths = estimateRemainingMonthsFromSchedule(baselineResult.schedule || rows);
  const reducedMonths = Math.max(baselineMonths - currentMonths, 0);

  selectors.autoLoanAmountFinanced.textContent = currency.format(result.amountFinanced);
  selectors.autoLoanEstimatedPayment.textContent = currency.format(first.payment);
  selectors.autoLoanMonthlyEquivalent.textContent = currency.format(monthlyEquivalent);
  selectors.autoLoanTotalInterest.textContent = currency.format(totalInterest);
  selectors.autoLoanTotalCost.textContent = currency.format(totalPaid);
  selectors.autoLoanMonthlyLeftover.textContent = currency.format(monthlyBudget - monthlyEquivalent);
  selectors.autoLoanTimeRemaining.textContent = formatDurationMonths(currentMonths);
  selectors.autoLoanTimeReduced.textContent = formatDurationMonths(reducedMonths);

  const totals = rows.reduce((acc, row) => {
    acc.payment += toNumber(row.payment);
    acc.principal += toNumber(row.principal);
    acc.interest += toNumber(row.interest);
    acc.extraPrincipal += toNumber(row.extraPrincipal);
    return acc;
  }, { payment: 0, principal: 0, interest: 0, extraPrincipal: 0 });

  const rowsHtml = rows.map((row) => `
    <tr>
      <td>${row.date}</td>
      <td>${currency.format(row.payment)}</td>
      <td>${currency.format(row.principal)}</td>
      <td>${currency.format(row.interest)}</td>
      <td>${currency.format(row.extraPrincipal)}</td>
      <td>${currency.format(row.balance)}</td>
      <td><input type="checkbox" data-action="auto-toggle-complete" data-date="${row.date}" ${row.completed ? "checked" : ""} /></td>
      <td><input type="number" step="0.01" data-action="auto-extra-principal" data-date="${row.date}" value="${toNumber(row.oneTimeExtraInput)}" /></td>
      <td><button data-action="auto-save-override" data-date="${row.date}">Save</button></td>
    </tr>
  `).join("");

  const totalsRow = `
    <tr>
      <td><strong>Total</strong></td>
      <td><strong>${currency.format(totals.payment)}</strong></td>
      <td><strong>${currency.format(totals.principal)}</strong></td>
      <td><strong>${currency.format(totals.interest)}</strong></td>
      <td><strong>${currency.format(totals.extraPrincipal)}</strong></td>
      <td>-</td>
      <td></td>
      <td></td>
      <td></td>
    </tr>
  `;

  selectors.autoLoanTable.innerHTML = rowsHtml + totalsRow;

  if (charts.autoLoanBreakdown) charts.autoLoanBreakdown.destroy();
  if (charts.autoLoanBalance) charts.autoLoanBalance.destroy();
  if (selectors.autoLoanChartBreakdown && selectors.autoLoanChartBalance) {
    const breakdownCtx = selectors.autoLoanChartBreakdown.getContext("2d");
    charts.autoLoanBreakdown = new Chart(breakdownCtx, {
      type: "bar",
      data: {
        labels: ["Principal", "Interest", "Extra Principal"],
        datasets: [{
          data: [first.principal, first.interest, first.extraPrincipal || 0],
          backgroundColor: ["#4db890", "#d45c2c", "#5ac8fa"],
        }],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
      },
    });

    const balanceCtx = selectors.autoLoanChartBalance.getContext("2d");
    charts.autoLoanBalance = new Chart(balanceCtx, {
      type: "line",
      data: {
        labels: rows.map((row) => row.date),
        datasets: [{
          label: "Balance",
          data: rows.map((row) => row.balance),
          borderColor: "#3d405b",
          backgroundColor: "rgba(61, 64, 91, 0.2)",
          tension: 0.3,
        }],
      },
      options: {
        responsive: true,
        plugins: { legend: { position: "top" } },
      },
    });
  }
}

function saveAutoLoanOverride(date, row) {
  if (!state.autoLoan) return;
  if (!state.autoLoan.scheduleOverrides) state.autoLoan.scheduleOverrides = {};
  const completed = Boolean(row.querySelector('input[data-action="auto-toggle-complete"]')?.checked);
  const extraPrincipal = toNumber(row.querySelector('input[data-action="auto-extra-principal"]')?.value);
  state.autoLoan.scheduleOverrides[date] = { completed, extraPrincipal };
  saveState();
  renderAutoLoan();
}

function populateAutoLoanForm() {
  if (!state.autoLoan || !selectors.autoLoanForm) return;
  selectors.autoLoanVehiclePrice.value = state.autoLoan.vehiclePrice || "";
  selectors.autoLoanDownPayment.value = state.autoLoan.downPayment || 0;
  selectors.autoLoanTradeValue.value = state.autoLoan.tradeInValue || 0;
  selectors.autoLoanTradePayoff.value = state.autoLoan.tradeInPayoff || 0;
  selectors.autoLoanRebate.value = state.autoLoan.rebate || 0;
  selectors.autoLoanSalesTaxRate.value = state.autoLoan.salesTaxRate || 0;
  selectors.autoLoanTitleFee.value = state.autoLoan.titleFee || 0;
  selectors.autoLoanRegistrationFee.value = state.autoLoan.registrationFee || 0;
  selectors.autoLoanDocFee.value = state.autoLoan.docFee || 0;
  selectors.autoLoanOtherFee.value = state.autoLoan.otherFee || 0;
  selectors.autoLoanGap.value = state.autoLoan.gap || 0;
  selectors.autoLoanWarranty.value = state.autoLoan.warranty || 0;
  selectors.autoLoanApr.value = state.autoLoan.apr || "";
  selectors.autoLoanTermMonths.value = state.autoLoan.termMonths || "";
  selectors.autoLoanFirstPaymentDate.value = state.autoLoan.firstPaymentDate || "";
  selectors.autoLoanFrequency.value = state.autoLoan.paymentFrequency || "monthly";
  selectors.autoLoanExtraPrincipal.value = state.autoLoan.extraPrincipal || 0;
  selectors.autoLoanMonthlyBudget.value = state.autoLoan.monthlyBudget || 0;
  if (selectors.autoLoanAutoAllocate) selectors.autoLoanAutoAllocate.checked = state.autoLoan.autoAllocate !== false;
  if (selectors.autoLoanEnableEdits) selectors.autoLoanEnableEdits.checked = state.autoLoan.enableEdits !== false;
}

function updateStudentLoanPlanFields() {
  if (!selectors.studentLoanPlan || !selectors.studentLoanIdrFields) return;
  const isIdr = selectors.studentLoanPlan.value === "income-driven";
  selectors.studentLoanIdrFields.classList.toggle("hidden", !isIdr);
}

function calculateGraduatedStartPayment(balance, rate, periods, growthRate, stepPeriods) {
  const grow = Math.max(0, growthRate);
  const step = Math.max(1, stepPeriods);
  const computeBalanceEnd = (startPayment) => {
    let b = balance;
    for (let i = 0; i < periods && b > 0.000001; i += 1) {
      const level = Math.floor(i / step);
      const payment = startPayment * Math.pow(1 + grow, level);
      const interest = b * rate;
      const principal = Math.max(0, payment - interest);
      b -= Math.min(principal, b);
    }
    return b;
  };
  let low = 0;
  let high = monthlyPayment(balance, rate, periods) * 2.5;
  for (let i = 0; i < 60; i += 1) {
    const remaining = computeBalanceEnd(high);
    if (remaining <= 0.01) break;
    high *= 1.4;
  }
  for (let i = 0; i < 80; i += 1) {
    const mid = (low + high) / 2;
    const remaining = computeBalanceEnd(mid);
    if (remaining > 0.01) low = mid;
    else high = mid;
  }
  return high;
}

function calculateStudentLoanSchedule(data) {
  const principal = Math.max(0, toNumber(data.principal));
  const annualRate = Math.max(0, toNumber(data.annualRate));
  const monthlyRate = annualRate / 100 / 12;
  const termYears = Math.max(1, Math.round(toNumber(data.termYears || 10)));
  const repaymentMonths = termYears * 12;
  const inSchoolMonths = Math.max(0, Math.round(toNumber(data.inSchoolMonths || 0)));
  const graceMonths = Math.max(0, Math.round(toNumber(data.graceMonths || 0)));
  const defermentMonths = Math.max(0, Math.round(toNumber(data.defermentMonths || 0)));
  const subsidizedInterest = Boolean(data.subsidizedInterest);
  const accrueDeferment = Boolean(data.accrueDuringDeferment);
  const capitalizeInterest = Boolean(data.capitalizeInterest);
  const originationRate = Math.max(0, toNumber(data.originationRate || 0));
  const financeFee = Boolean(data.financeFee);
  const plan = data.planType || "standard";
  const extraMonthly = Math.max(0, toNumber(data.extraPayment || 0));
  const forgivenessMonths = Math.max(1, Math.round(toNumber(data.forgivenessMonths || 240)));
  const graduatedIncrease = Math.max(0, toNumber(data.graduatedIncrease || 10)) / 100;
  const idrPercent = Math.max(0, toNumber(data.idrPercent || 10)) / 100;
  const agi = Math.max(0, toNumber(data.agi || 0));
  const povertyGuideline = Math.max(0, toNumber(data.povertyGuideline || 0));
  const povertyMultiplier = Math.max(0, toNumber(data.povertyMultiplier || 1.5));
  const discretionaryAnnual = Math.max(agi - povertyGuideline * povertyMultiplier, 0);
  const discretionaryMonthly = discretionaryAnnual / 12;
  const idrPaymentRaw = discretionaryMonthly * idrPercent;
  const standardPaymentCap = monthlyPayment(principal, monthlyRate, repaymentMonths);
  const idrPayment = Math.min(idrPaymentRaw, standardPaymentCap);
  const firstDate = parseDate(data.disbursementDate) || new Date();

  const originationFeeAmount = principal * (originationRate / 100);
  let balance = principal + (financeFee ? originationFeeAmount : 0);
  let accruedInterest = 0;

  for (let i = 0; i < inSchoolMonths; i += 1) {
    if (!subsidizedInterest) accruedInterest += balance * monthlyRate;
  }
  for (let i = 0; i < graceMonths; i += 1) {
    if (!subsidizedInterest) accruedInterest += balance * monthlyRate;
  }
  for (let i = 0; i < defermentMonths; i += 1) {
    if (accrueDeferment) accruedInterest += balance * monthlyRate;
  }

  const startBalance = capitalizeInterest ? (balance + accruedInterest) : balance;
  const carriedInterest = capitalizeInterest ? 0 : accruedInterest;
  balance = startBalance;

  const overrides = data.scheduleOverrides || {};
  const schedule = [];
  let currentDate = new Date(firstDate.getFullYear(), firstDate.getMonth() + inSchoolMonths + graceMonths + defermentMonths + 1, firstDate.getDate());

  let basePayment = 0;
  if (plan === "standard") {
    basePayment = monthlyPayment(balance, monthlyRate, repaymentMonths);
  } else if (plan === "graduated") {
    basePayment = calculateGraduatedStartPayment(balance, monthlyRate, repaymentMonths, graduatedIncrease, 24);
  } else {
    basePayment = idrPayment;
  }

  let forgivenAmount = 0;
  for (let i = 0; i < repaymentMonths && balance > 0.01; i += 1) {
    const date = currentDate.toISOString().slice(0, 10);
    const override = overrides[date] || {};
    const oneTimeExtraInput = toNumber(override.extraPayment || 0);
    const oneTimeExtraApplied = override.completed ? oneTimeExtraInput : 0;

    let scheduledPayment = basePayment;
    if (plan === "graduated") {
      const level = Math.floor(i / 24);
      scheduledPayment = basePayment * Math.pow(1 + graduatedIncrease, level);
    } else if (plan === "income-driven") {
      scheduledPayment = idrPayment;
    }

    const interest = balance * monthlyRate;
    let principalPaid = Math.max(0, scheduledPayment - interest) + extraMonthly;
    if (principalPaid > balance) principalPaid = balance;
    balance -= principalPaid;
    if (oneTimeExtraApplied > 0 && balance > 0) {
      const extraApplied = Math.min(oneTimeExtraApplied, balance);
      principalPaid += extraApplied;
      balance -= extraApplied;
    }
    const totalPayment = principalPaid + interest;

    if (plan === "income-driven" && i + 1 >= forgivenessMonths && balance > 0.01) {
      forgivenAmount = balance;
      balance = 0;
    }

    schedule.push({
      date,
      payment: totalPayment,
      principal: principalPaid,
      interest,
      extra: extraMonthly + oneTimeExtraApplied,
      balance: Math.max(balance, 0),
      completed: Boolean(override.completed),
      oneTimeExtraInput,
    });

    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate());
  }

  return {
    plan,
    principal,
    annualRate,
    repaymentMonths,
    startBalance,
    carriedInterest,
    originationFeeAmount,
    basePayment,
    idrPayment,
    schedule,
    forgivenAmount,
  };
}

function clearStudentLoanDisplay() {
  if (selectors.studentLoanStartBalance) selectors.studentLoanStartBalance.textContent = "$0.00";
  if (selectors.studentLoanEstimatedPayment) selectors.studentLoanEstimatedPayment.textContent = "$0.00";
  if (selectors.studentLoanTotalInterest) selectors.studentLoanTotalInterest.textContent = "$0.00";
  if (selectors.studentLoanTotalPaid) selectors.studentLoanTotalPaid.textContent = "$0.00";
  if (selectors.studentLoanForgiven) selectors.studentLoanForgiven.textContent = "$0.00";
  if (selectors.studentLoanMonthlyLeftover) selectors.studentLoanMonthlyLeftover.textContent = "$0.00";
  if (selectors.studentLoanTimeRemaining) selectors.studentLoanTimeRemaining.textContent = "0 years 0 months";
  if (selectors.studentLoanTimeReduced) selectors.studentLoanTimeReduced.textContent = "0 years 0 months";
  if (selectors.studentLoanTable) selectors.studentLoanTable.innerHTML = "";
  if (charts.studentLoanBreakdown) charts.studentLoanBreakdown.destroy();
  if (charts.studentLoanBalance) charts.studentLoanBalance.destroy();
}

function renderStudentLoan() {
  if (!selectors.studentLoanTable) return;
  if (!state.studentLoan) {
    clearStudentLoanDisplay();
    return;
  }
  const result = calculateStudentLoanSchedule(state.studentLoan);
  const rows = result.schedule || [];
  if (!rows.length) {
    clearStudentLoanDisplay();
    return;
  }

  const first = rows[0];
  const monthlyBudget = toNumber(state.studentLoan.monthlyBudget || 0);
  const totalInterest = rows.reduce((sum, row) => sum + toNumber(row.interest), 0) + toNumber(result.carriedInterest);
  const totalPaid = rows.reduce((sum, row) => sum + toNumber(row.payment), 0);
  const currentMonths = estimateRemainingMonthsFromSchedule(rows);
  const baselineResult = calculateStudentLoanSchedule({
    ...state.studentLoan,
    extraPayment: 0,
    scheduleOverrides: Object.fromEntries(
      Object.entries(state.studentLoan.scheduleOverrides || {}).map(([key, value]) => [
        key,
        { ...(value || {}), extraPayment: 0 },
      ])
    ),
  });
  const baselineMonths = estimateRemainingMonthsFromSchedule(baselineResult.schedule || rows);
  const reducedMonths = Math.max(baselineMonths - currentMonths, 0);

  selectors.studentLoanStartBalance.textContent = currency.format(result.startBalance);
  selectors.studentLoanEstimatedPayment.textContent = currency.format(first.payment);
  selectors.studentLoanTotalInterest.textContent = currency.format(totalInterest);
  selectors.studentLoanTotalPaid.textContent = currency.format(totalPaid);
  selectors.studentLoanForgiven.textContent = currency.format(result.forgivenAmount || 0);
  selectors.studentLoanMonthlyLeftover.textContent = currency.format(monthlyBudget - first.payment);
  selectors.studentLoanTimeRemaining.textContent = formatDurationMonths(currentMonths);
  selectors.studentLoanTimeReduced.textContent = formatDurationMonths(reducedMonths);

  const totals = rows.reduce((acc, row) => {
    acc.payment += toNumber(row.payment);
    acc.principal += toNumber(row.principal);
    acc.interest += toNumber(row.interest);
    acc.extra += toNumber(row.extra);
    return acc;
  }, { payment: 0, principal: 0, interest: 0, extra: 0 });

  const rowsHtml = rows.map((row) => `
    <tr>
      <td>${row.date}</td>
      <td>${currency.format(row.payment)}</td>
      <td>${currency.format(row.principal)}</td>
      <td>${currency.format(row.interest)}</td>
      <td>${currency.format(row.extra)}</td>
      <td>${currency.format(row.balance)}</td>
      <td><input type="checkbox" data-action="student-toggle-complete" data-date="${row.date}" ${row.completed ? "checked" : ""} /></td>
      <td><input type="number" step="0.01" data-action="student-extra-payment" data-date="${row.date}" value="${toNumber(row.oneTimeExtraInput)}" /></td>
      <td><button data-action="student-save-override" data-date="${row.date}">Save</button></td>
    </tr>
  `).join("");

  const totalsRow = `
    <tr>
      <td><strong>Total</strong></td>
      <td><strong>${currency.format(totals.payment)}</strong></td>
      <td><strong>${currency.format(totals.principal)}</strong></td>
      <td><strong>${currency.format(totals.interest)}</strong></td>
      <td><strong>${currency.format(totals.extra)}</strong></td>
      <td>-</td>
      <td></td>
      <td></td>
      <td></td>
    </tr>
  `;
  selectors.studentLoanTable.innerHTML = rowsHtml + totalsRow;

  if (charts.studentLoanBreakdown) charts.studentLoanBreakdown.destroy();
  if (charts.studentLoanBalance) charts.studentLoanBalance.destroy();
  if (selectors.studentLoanChartBreakdown && selectors.studentLoanChartBalance) {
    const breakdownCtx = selectors.studentLoanChartBreakdown.getContext("2d");
    charts.studentLoanBreakdown = new Chart(breakdownCtx, {
      type: "bar",
      data: {
        labels: ["Principal", "Interest", "Extra"],
        datasets: [{
          data: [first.principal, first.interest, first.extra || 0],
          backgroundColor: ["#4db890", "#d45c2c", "#5ac8fa"],
        }],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
      },
    });

    const balanceCtx = selectors.studentLoanChartBalance.getContext("2d");
    charts.studentLoanBalance = new Chart(balanceCtx, {
      type: "line",
      data: {
        labels: rows.map((row) => row.date),
        datasets: [{
          label: "Balance",
          data: rows.map((row) => row.balance),
          borderColor: "#3d405b",
          backgroundColor: "rgba(61, 64, 91, 0.2)",
          tension: 0.3,
        }],
      },
      options: {
        responsive: true,
        plugins: { legend: { position: "top" } },
      },
    });
  }
}

function saveStudentLoanOverride(date, row) {
  if (!state.studentLoan) return;
  if (!state.studentLoan.scheduleOverrides) state.studentLoan.scheduleOverrides = {};
  const completed = Boolean(row.querySelector('input[data-action="student-toggle-complete"]')?.checked);
  const extraPayment = toNumber(row.querySelector('input[data-action="student-extra-payment"]')?.value);
  state.studentLoan.scheduleOverrides[date] = { completed, extraPayment };
  saveState();
  renderStudentLoan();
}

function populateStudentLoanForm() {
  if (!state.studentLoan || !selectors.studentLoanForm) return;
  selectors.studentLoanProgram.value = state.studentLoan.program || "federal-subsidized";
  selectors.studentLoanPrincipal.value = state.studentLoan.principal || 0;
  selectors.studentLoanRate.value = state.studentLoan.annualRate || 0;
  selectors.studentLoanOriginationRate.value = state.studentLoan.originationRate || 0;
  selectors.studentLoanFinanceFee.value = String(state.studentLoan.financeFee !== false);
  selectors.studentLoanDisbursementDate.value = state.studentLoan.disbursementDate || "";
  selectors.studentLoanInSchoolMonths.value = state.studentLoan.inSchoolMonths || 0;
  selectors.studentLoanGraceMonths.value = state.studentLoan.graceMonths ?? 6;
  selectors.studentLoanDefermentMonths.value = state.studentLoan.defermentMonths || 0;
  selectors.studentLoanSubsidizedInterest.value = String(state.studentLoan.subsidizedInterest !== false);
  selectors.studentLoanAccrueDeferment.value = String(state.studentLoan.accrueDuringDeferment !== false);
  selectors.studentLoanCapitalizeInterest.value = String(state.studentLoan.capitalizeInterest !== false);
  selectors.studentLoanPlan.value = state.studentLoan.planType || "standard";
  selectors.studentLoanTermYears.value = state.studentLoan.termYears || 10;
  selectors.studentLoanExtraPayment.value = state.studentLoan.extraPayment || 0;
  selectors.studentLoanMonthlyBudget.value = state.studentLoan.monthlyBudget || 0;
  selectors.studentLoanGraduatedIncrease.value = state.studentLoan.graduatedIncrease || 10;
  selectors.studentLoanForgivenessMonths.value = state.studentLoan.forgivenessMonths || 240;
  selectors.studentLoanAgi.value = state.studentLoan.agi || 0;
  selectors.studentLoanFamilySize.value = state.studentLoan.familySize || 1;
  selectors.studentLoanPovertyGuideline.value = state.studentLoan.povertyGuideline || 15060;
  selectors.studentLoanPovertyMultiplier.value = state.studentLoan.povertyMultiplier || 1.5;
  selectors.studentLoanIdrPercent.value = state.studentLoan.idrPercent || 10;
  if (selectors.studentLoanAutoAllocate) selectors.studentLoanAutoAllocate.checked = state.studentLoan.autoAllocate !== false;
  if (selectors.studentLoanEnableEdits) selectors.studentLoanEnableEdits.checked = state.studentLoan.enableEdits !== false;
  updateStudentLoanPlanFields();
}

function autoAllocateFromStudentLoanSchedule(total, datetime) {
  if (!state.studentLoan) return null;
  const schedule = calculateStudentLoanSchedule(state.studentLoan).schedule || [];
  const row = findScheduleRowForDate(schedule, datetime);
  if (!row || row.payment <= 0) return null;
  const principalShare = (row.principal || 0) / row.payment;
  const interestShare = (row.interest || 0) / row.payment;
  const extraShare = (row.extra || 0) / row.payment;
  return {
    principal: total * principalShare,
    interest: total * interestShare,
    extra: total * extraShare,
  };
}

function isStudentLoanAutoAllocateEnabled() {
  if (selectors.studentLoanAutoAllocate) return selectors.studentLoanAutoAllocate.checked;
  return state.studentLoan ? state.studentLoan.autoAllocate !== false : true;
}

function autoAllocateFromAutoLoanSchedule(total, datetime) {
  const projection = getAutoLoanProjectionInput();
  if (!projection) return null;
  const schedule = calculateAutoLoanSchedule(projection).schedule || [];
  const row = findScheduleRowForDate(schedule, datetime);
  if (!row || row.payment <= 0) return null;
  const principalShare = (row.principal || 0) / row.payment;
  const interestShare = (row.interest || 0) / row.payment;
  const extraShare = (row.extraPrincipal || 0) / row.payment;
  return {
    principal: total * principalShare,
    interest: total * interestShare,
    extraPrincipal: total * extraShare,
  };
}

function isAutoLoanAutoAllocateEnabled() {
  if (selectors.autoLoanAutoAllocate) return selectors.autoLoanAutoAllocate.checked;
  return state.autoLoan ? state.autoLoan.autoAllocate !== false : true;
}

function renderAutoLoanPayments() {
  if (!selectors.autoLoanPaymentTable) return;
  const allowEdits = selectors.autoLoanEnableEdits
    ? selectors.autoLoanEnableEdits.checked
    : (state.autoLoan ? state.autoLoan.enableEdits !== false : true);
  selectors.autoLoanPaymentTable.innerHTML = (state.autoLoanPayments || [])
    .slice()
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((item) => {
      const account = getAccountById(item.accountId);
      const accountName = account ? account.name : "(deleted)";
      return `
        <tr>
          <td>${formatDateTime(item.datetime)}</td>
          <td>${currency.format(Number(item.total || 0))}</td>
          <td>${currency.format(Number(item.principal || 0))}</td>
          <td>${currency.format(Number(item.interest || 0))}</td>
          <td>${currency.format(Number(item.extraPrincipal || 0))}</td>
          <td>${accountName}</td>
          <td>${item.note || "-"}</td>
          <td>${item.source || "Auto Loan"}</td>
          <td>
            <div class="action-btns">
              ${allowEdits ? `<button data-action="edit-auto-payment" data-id="${item.id}">Edit</button>` : ""}
              ${allowEdits ? `<button data-action="delete-auto-payment" data-id="${item.id}">Delete</button>` : ""}
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderStudentLoanPayments() {
  if (!selectors.studentLoanPaymentTable) return;
  const allowEdits = selectors.studentLoanEnableEdits
    ? selectors.studentLoanEnableEdits.checked
    : (state.studentLoan ? state.studentLoan.enableEdits !== false : true);
  selectors.studentLoanPaymentTable.innerHTML = (state.studentLoanPayments || [])
    .slice()
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((item) => {
      const account = getAccountById(item.accountId);
      const accountName = account ? account.name : "(deleted)";
      return `
        <tr>
          <td>${formatDateTime(item.datetime)}</td>
          <td>${currency.format(Number(item.total || 0))}</td>
          <td>${currency.format(Number(item.principal || 0))}</td>
          <td>${currency.format(Number(item.interest || 0))}</td>
          <td>${currency.format(Number(item.extra || 0))}</td>
          <td>${accountName}</td>
          <td>${item.note || "-"}</td>
          <td>${item.source || "Student Loan"}</td>
          <td>
            <div class="action-btns">
              ${allowEdits ? `<button data-action="edit-student-payment" data-id="${item.id}">Edit</button>` : ""}
              ${allowEdits ? `<button data-action="delete-student-payment" data-id="${item.id}">Delete</button>` : ""}
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function findScheduleRowForDate(schedule, datetime) {
  if (!schedule.length || !datetime) return schedule[0] || null;
  const target = new Date(datetime);
  const monthKey = `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, "0")}`;
  const match = schedule.find((row) => row.date && row.date.startsWith(monthKey));
  return match || schedule[0] || null;
}

function autoAllocateFromSchedule(total, datetime) {
  const projection = getMortgageProjectionInput();
  if (!projection) return null;
  const schedule = calculateMortgageSchedule(projection);
  const row = findScheduleRowForDate(schedule, datetime);
  if (!row || row.totalPayment <= 0) return null;
  const ratio = {
    principal: row.principal / row.totalPayment,
    interest: row.interest / row.totalPayment,
    escrow: row.escrow / row.totalPayment,
    hoa: (row.hoa || 0) / row.totalPayment,
    pmi: (row.pmi || 0) / row.totalPayment,
    reserve: (row.reserve || 0) / row.totalPayment,
  };
  return {
    principal: total * ratio.principal,
    interest: total * ratio.interest,
    escrow: total * ratio.escrow,
    hoa: total * ratio.hoa,
    pmi: total * ratio.pmi,
    reserve: total * ratio.reserve,
  };
}

function renderMortgagePayments() {
  if (!selectors.mortgagePaymentTable) return;
  const allowEdits = selectors.mortgageEnableEdits
    ? selectors.mortgageEnableEdits.checked
    : (state.mortgage ? state.mortgage.enableEdits !== false : true);
  selectors.mortgagePaymentTable.innerHTML = (state.mortgagePayments || [])
    .slice()
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .map((item) => {
      const account = getAccountById(item.accountId);
      return `
        <tr>
          <td>${formatDateTime(item.datetime)}</td>
          <td>${currency.format(Number(item.total))}</td>
          <td>${currency.format(Number(item.principal || 0))}</td>
          <td>${currency.format(Number(item.interest || 0))}</td>
          <td>${currency.format(Number(item.escrow || 0))}</td>
          <td>${currency.format(Number(item.hoa || 0))}</td>
          <td>${currency.format(Number(item.pmi || 0))}</td>
          <td>${currency.format(Number(item.reserve || 0))}</td>
          <td>${account ? account.name : "(deleted)"}</td>
          <td>${item.note || "-"}</td>
          <td>${item.source || "-"}</td>
          <td>
            ${allowEdits ? `
              <div class="action-btns">
                <button data-action="edit-payment" data-id="${item.id}">Edit</button>
                <button data-action="delete-payment" data-id="${item.id}">Delete</button>
              </div>
            ` : "-"}
          </td>
        </tr>
      `;
    })
    .join("");
}

function isAutoAllocateEnabled() {
  if (selectors.mortgageAutoAllocate) return selectors.mortgageAutoAllocate.checked;
  return state.mortgage ? state.mortgage.autoAllocate !== false : true;
}

function populateFilterOptions() {
  selectors.filterMonth.innerHTML = [
    '<option value="all">All</option>',
    ...monthNames.map((name, index) => `<option value="${index + 1}">${name}</option>`),
  ].join("");

  const years = new Set(
    [...state.transactions, ...state.adjustments]
      .map((entry) => {
        if (entry.effectiveDate) return new Date(`${entry.effectiveDate}T00:00:00`).getFullYear();
        return new Date(entry.datetime).getFullYear();
      })
      .filter((year) => !Number.isNaN(year))
  );
  years.add(new Date().getFullYear());
  const yearOptions = [
    '<option value="all">All</option>',
    ...Array.from(years).sort((a, b) => b - a).map((year) => `<option value="${year}">${year}</option>`),
  ];
  selectors.filterYear.innerHTML = yearOptions.join("");

  selectors.filterMonth.value = state.settings.filterMonth;
  selectors.filterYear.value = state.settings.filterYear;
}

function addInterval(date, frequency, interval) {
  const next = new Date(date.getTime());
  if (frequency === "weekly") next.setDate(next.getDate() + 7 * interval);
  if (frequency === "monthly") next.setMonth(next.getMonth() + interval);
  if (frequency === "yearly") next.setFullYear(next.getFullYear() + interval);
  return next;
}

function runRecurringItems() {
  const now = new Date();
  let created = 0;

  state.recurring.forEach((item) => {
    const start = item.startDatetime ? new Date(item.startDatetime) : new Date();
    let nextRun = item.nextRun ? new Date(item.nextRun) : start;
    const endDate = item.endDate ? new Date(`${item.endDate}T23:59:59`) : null;

    while (nextRun <= now) {
      if (endDate && nextRun > endDate) break;

      state.transactions.push({
        id: uid(),
        type: item.type,
        amount: Number(item.amount),
        category: item.category,
        subCategory: normalizeSubCategory(item.subCategory),
        accountId: item.accountId,
        datetime: toLocalInputValue(nextRun),
        effectiveDate: toLocalInputValue(nextRun).slice(0, 10),
        note: item.note ? `${item.note} (Recurring)` : "Recurring",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      created += 1;
      nextRun = addInterval(nextRun, item.frequency, Number(item.interval || 1));
    }

    item.nextRun = toLocalInputValue(nextRun);
  });

  if (created > 0) saveState();
  return created;
}

function exportToExcel() {
  if (typeof XLSX === "undefined") {
    alert("Excel export requires the XLSX library. Please refresh the page.");
    return;
  }
  const workbook = XLSX.utils.book_new();
  const accountsSheet = XLSX.utils.json_to_sheet(state.accounts);
  const transactionsSheet = XLSX.utils.json_to_sheet(state.transactions);
  const recurringSheet = XLSX.utils.json_to_sheet(state.recurring);
  const adjustmentsSheet = XLSX.utils.json_to_sheet(state.adjustments);
  const mortgagePaymentsSheet = XLSX.utils.json_to_sheet(state.mortgagePayments || []);
  const autoLoanPaymentsSheet = XLSX.utils.json_to_sheet(state.autoLoanPayments || []);
  const studentLoanPaymentsSheet = XLSX.utils.json_to_sheet(state.studentLoanPayments || []);
  const creditPaymentsSheet = XLSX.utils.json_to_sheet(state.creditPayments || []);
  const transfersSheet = XLSX.utils.json_to_sheet(state.transfers || []);
  const autoLoanInputsSheet = XLSX.utils.json_to_sheet(state.autoLoan ? [state.autoLoan] : []);
  const autoLoanScheduleSheet = XLSX.utils.json_to_sheet(
    state.autoLoan ? (calculateAutoLoanSchedule(state.autoLoan).schedule || []) : []
  );
  const studentLoanInputsSheet = XLSX.utils.json_to_sheet(state.studentLoan ? [state.studentLoan] : []);
  const studentLoanScheduleSheet = XLSX.utils.json_to_sheet(
    state.studentLoan ? (calculateStudentLoanSchedule(state.studentLoan).schedule || []) : []
  );
  const plannerSheets = Object.fromEntries(
    Object.entries(getPlannerSheetRows()).map(([name, rows]) => [name, XLSX.utils.json_to_sheet(rows)])
  );
  const settingsSheet = XLSX.utils.json_to_sheet([state.settings]);
  [
    accountsSheet,
    transactionsSheet,
    recurringSheet,
    adjustmentsSheet,
    mortgagePaymentsSheet,
    autoLoanPaymentsSheet,
    studentLoanPaymentsSheet,
    creditPaymentsSheet,
    transfersSheet,
    autoLoanInputsSheet,
    autoLoanScheduleSheet,
    studentLoanInputsSheet,
    studentLoanScheduleSheet,
    ...Object.values(plannerSheets),
    settingsSheet,
  ].forEach(appendDeveloperFooterRow);

  XLSX.utils.book_append_sheet(workbook, accountsSheet, "Accounts");
  XLSX.utils.book_append_sheet(workbook, transactionsSheet, "Transactions");
  XLSX.utils.book_append_sheet(workbook, recurringSheet, "Recurring");
  XLSX.utils.book_append_sheet(workbook, adjustmentsSheet, "Adjustments");
  XLSX.utils.book_append_sheet(workbook, mortgagePaymentsSheet, "MortgagePayments");
  XLSX.utils.book_append_sheet(workbook, autoLoanPaymentsSheet, "AutoLoanPayments");
  XLSX.utils.book_append_sheet(workbook, studentLoanPaymentsSheet, "StudentLoanPayments");
  XLSX.utils.book_append_sheet(workbook, creditPaymentsSheet, "CreditPayments");
  XLSX.utils.book_append_sheet(workbook, transfersSheet, "Transfers");
  XLSX.utils.book_append_sheet(workbook, autoLoanInputsSheet, "AutoLoanInputs");
  XLSX.utils.book_append_sheet(workbook, autoLoanScheduleSheet, "AutoLoanSchedule");
  XLSX.utils.book_append_sheet(workbook, studentLoanInputsSheet, "StudentLoanInputs");
  XLSX.utils.book_append_sheet(workbook, studentLoanScheduleSheet, "StudentLoanSchedule");
  Object.entries(plannerSheets).forEach(([name, sheet]) => XLSX.utils.book_append_sheet(workbook, sheet, name));
  XLSX.utils.book_append_sheet(workbook, settingsSheet, "Settings");

  const timestamp = new Date().toISOString().slice(0, 10);
  exportWorkbook(workbook, `finance-tracker-${timestamp}.xlsx`);
}

function importFromExcel(file) {
  if (typeof XLSX === "undefined") {
    alert("Excel import requires the XLSX library. Please refresh the page.");
    return;
  }
  const reader = new FileReader();
  reader.onload = (event) => {
    const data = new Uint8Array(event.target.result);
    const workbook = XLSX.read(data, { type: "array" });

    const accountsSheet = workbook.Sheets.Accounts;
    const transactionsSheet = workbook.Sheets.Transactions;
    const recurringSheet = workbook.Sheets.Recurring;
    const adjustmentsSheet = workbook.Sheets.Adjustments;
    const mortgagePaymentsSheet = workbook.Sheets.MortgagePayments;
    const autoLoanPaymentsSheet = workbook.Sheets.AutoLoanPayments;
    const studentLoanPaymentsSheet = workbook.Sheets.StudentLoanPayments;
    const creditPaymentsSheet = workbook.Sheets.CreditPayments;
    const transfersSheet = workbook.Sheets.Transfers;
    const autoLoanInputsSheet = workbook.Sheets.AutoLoanInputs;
    const studentLoanInputsSheet = workbook.Sheets.StudentLoanInputs;
    const mortgageOverridesSheet = workbook.Sheets.MortgageOverrides;
    const settingsSheet = workbook.Sheets.Settings;
    const plannerDebtSheet = workbook.Sheets.PlannerDebt;
    const plannerNetWorthSheet = workbook.Sheets.PlannerNetWorth;
    const plannerEmergencySheet = workbook.Sheets.PlannerEmergency;
    const plannerRetirementSheet = workbook.Sheets.PlannerRetirement;
    const plannerSinkingSheet = workbook.Sheets.PlannerSinking;
    const plannerTaxSheet = workbook.Sheets.PlannerTax;
    const plannerCashflowSheet = workbook.Sheets.PlannerCashflow;

    const accountsRaw = accountsSheet ? XLSX.utils.sheet_to_json(accountsSheet) : [];
    const transactionsRaw = transactionsSheet ? XLSX.utils.sheet_to_json(transactionsSheet) : [];
    const recurringRaw = recurringSheet ? XLSX.utils.sheet_to_json(recurringSheet) : [];
    const adjustmentsRaw = adjustmentsSheet ? XLSX.utils.sheet_to_json(adjustmentsSheet) : [];
    const mortgagePaymentsRaw = mortgagePaymentsSheet ? XLSX.utils.sheet_to_json(mortgagePaymentsSheet) : [];
    const autoLoanPaymentsRaw = autoLoanPaymentsSheet ? XLSX.utils.sheet_to_json(autoLoanPaymentsSheet) : [];
    const studentLoanPaymentsRaw = studentLoanPaymentsSheet ? XLSX.utils.sheet_to_json(studentLoanPaymentsSheet) : [];
    const creditPaymentsRaw = creditPaymentsSheet ? XLSX.utils.sheet_to_json(creditPaymentsSheet) : [];
    const transfersRaw = transfersSheet ? XLSX.utils.sheet_to_json(transfersSheet) : [];
    const autoLoanInputsRaw = autoLoanInputsSheet ? XLSX.utils.sheet_to_json(autoLoanInputsSheet) : [];
    const studentLoanInputsRaw = studentLoanInputsSheet ? XLSX.utils.sheet_to_json(studentLoanInputsSheet) : [];
    const mortgageOverridesRaw = mortgageOverridesSheet ? XLSX.utils.sheet_to_json(mortgageOverridesSheet) : [];
    const settingsRaw = settingsSheet ? XLSX.utils.sheet_to_json(settingsSheet) : [];
    const plannerDebtRaw = plannerDebtSheet ? XLSX.utils.sheet_to_json(plannerDebtSheet) : [];
    const plannerNetWorthRaw = plannerNetWorthSheet ? XLSX.utils.sheet_to_json(plannerNetWorthSheet) : [];
    const plannerEmergencyRaw = plannerEmergencySheet ? XLSX.utils.sheet_to_json(plannerEmergencySheet) : [];
    const plannerRetirementRaw = plannerRetirementSheet ? XLSX.utils.sheet_to_json(plannerRetirementSheet) : [];
    const plannerSinkingRaw = plannerSinkingSheet ? XLSX.utils.sheet_to_json(plannerSinkingSheet) : [];
    const plannerTaxRaw = plannerTaxSheet ? XLSX.utils.sheet_to_json(plannerTaxSheet) : [];
    const plannerCashflowRaw = plannerCashflowSheet ? XLSX.utils.sheet_to_json(plannerCashflowSheet) : [];

    state.accounts = accountsRaw.map((row) => ({
      id: String(row.id || row.ID || uid()),
      name: String(row.name || row.Name || "Account"),
      type: String(row.type || row.Type || "debit").toLowerCase(),
      openingBalance: Number(row.openingBalance ?? row.OpeningBalance ?? row.opening ?? 0),
    }));

    const accountMap = new Map(state.accounts.map((account) => [account.name, account.id]));

    state.transactions = transactionsRaw.map((row) => {
      const accountId = row.accountId || row.AccountId || row.accountID || accountMap.get(row.accountName) || accountMap.get(row.AccountName) || "";
      return {
        id: String(row.id || row.ID || uid()),
        type: String(row.type || row.Type || "expense").toLowerCase(),
        amount: Number(row.amount ?? row.Amount ?? 0),
        taxAmount: Number(row.taxAmount ?? row.TaxAmount ?? row.tax ?? row.Tax ?? 0),
        category: String(row.category || row.Category || "Uncategorized"),
        subCategory: String(row.subCategory || row.SubCategory || row.subcategory || row.Subcategory || ""),
        accountId: String(accountId),
        datetime: String(row.datetime || row.DateTime || row.date || row.Date || nowLocalInput()),
        effectiveDate: String(row.effectiveDate || row.EffectiveDate || row.effective || row.Effective || todayDateInput()),
        note: String(row.note || row.Note || ""),
        excludeFromAccounts: String(row.excludeFromAccounts || row.ExcludeFromAccounts || "") === "true" || row.excludeFromAccounts === true,
        createdAt: String(row.createdAt || row.CreatedAt || new Date().toISOString()),
        updatedAt: String(row.updatedAt || row.UpdatedAt || new Date().toISOString()),
      };
    });

    state.recurring = recurringRaw.map((row) => ({
      id: String(row.id || row.ID || uid()),
      type: String(row.type || row.Type || "expense").toLowerCase(),
      amount: Number(row.amount ?? row.Amount ?? 0),
      category: String(row.category || row.Category || "Recurring"),
      subCategory: String(row.subCategory || row.SubCategory || row.subcategory || row.Subcategory || ""),
      accountId: String(row.accountId || row.AccountId || ""),
      frequency: String(row.frequency || row.Frequency || "monthly").toLowerCase(),
      interval: Number(row.interval ?? row.Interval ?? 1),
      startDatetime: String(row.startDatetime || row.StartDatetime || row.start || row.Start || nowLocalInput()),
      endDate: row.endDate || row.EndDate || "",
      note: String(row.note || row.Note || ""),
      nextRun: row.nextRun || row.NextRun || "",
    }));

    state.adjustments = adjustmentsRaw.map((row) => ({
      id: String(row.id || row.ID || uid()),
      direction: String(row.direction || row.Direction || row.type || row.Type || "increase").toLowerCase(),
      category: String(row.category || row.Category || "Manual Adjustment"),
      subCategory: String(row.subCategory || row.SubCategory || row.subcategory || row.Subcategory || ""),
      amount: Number(row.amount ?? row.Amount ?? 0),
      accountId: String(row.accountId || row.AccountId || ""),
      datetime: String(row.datetime || row.DateTime || row.date || row.Date || nowLocalInput()),
      effectiveDate: String(row.effectiveDate || row.EffectiveDate || todayDateInput()),
      note: String(row.note || row.Note || ""),
      createdAt: String(row.createdAt || row.CreatedAt || new Date().toISOString()),
      updatedAt: String(row.updatedAt || row.UpdatedAt || new Date().toISOString()),
    }));

    state.mortgagePayments = mortgagePaymentsRaw.map((row) => ({
      id: String(row.id || row.ID || uid()),
      accountId: String(row.accountId || row.AccountId || ""),
      datetime: String(row.datetime || row.DateTime || row.date || row.Date || nowLocalInput()),
      total: Number(row.total ?? row.Total ?? 0),
      principal: Number(row.principal ?? row.Principal ?? 0),
      interest: Number(row.interest ?? row.Interest ?? 0),
      escrow: Number(row.escrow ?? row.Escrow ?? 0),
      hoa: Number(row.hoa ?? row.HOA ?? 0),
      pmi: Number(row.pmi ?? row.PMI ?? 0),
      reserve: Number(row.reserve ?? row.Reserve ?? 0),
      note: String(row.note || row.Note || ""),
      expenseId: String(row.expenseId || row.ExpenseId || ""),
      source: String(row.source || row.Source || ""),
      excludeFromAccounts: String(row.excludeFromAccounts || row.ExcludeFromAccounts || "") === "true" || row.excludeFromAccounts === true,
    }));
    state.autoLoanPayments = autoLoanPaymentsRaw.map((row) => ({
      id: String(row.id || row.ID || uid()),
      accountId: String(row.accountId || row.AccountId || ""),
      datetime: String(row.datetime || row.DateTime || row.date || row.Date || nowLocalInput()),
      total: Number(row.total ?? row.Total ?? 0),
      principal: Number(row.principal ?? row.Principal ?? 0),
      interest: Number(row.interest ?? row.Interest ?? 0),
      extraPrincipal: Number(row.extraPrincipal ?? row.ExtraPrincipal ?? 0),
      note: String(row.note || row.Note || ""),
      expenseId: String(row.expenseId || row.ExpenseId || ""),
      source: String(row.source || row.Source || "Auto Loan"),
      excludeFromAccounts: String(row.excludeFromAccounts || row.ExcludeFromAccounts || "") === "true" || row.excludeFromAccounts === true,
    }));
    state.studentLoanPayments = studentLoanPaymentsRaw.map((row) => ({
      id: String(row.id || row.ID || uid()),
      accountId: String(row.accountId || row.AccountId || ""),
      datetime: String(row.datetime || row.DateTime || row.date || row.Date || nowLocalInput()),
      total: Number(row.total ?? row.Total ?? 0),
      principal: Number(row.principal ?? row.Principal ?? 0),
      interest: Number(row.interest ?? row.Interest ?? 0),
      extra: Number(row.extra ?? row.Extra ?? row.extraPayment ?? row.ExtraPayment ?? 0),
      note: String(row.note || row.Note || ""),
      expenseId: String(row.expenseId || row.ExpenseId || ""),
      source: String(row.source || row.Source || "Student Loan"),
      excludeFromAccounts: String(row.excludeFromAccounts || row.ExcludeFromAccounts || "") === "true" || row.excludeFromAccounts === true,
    }));

    state.creditPayments = creditPaymentsRaw.map((row) => ({
      id: String(row.id || row.ID || uid()),
      fromAccountId: String(row.fromAccountId || row.FromAccountId || ""),
      toAccountId: String(row.toAccountId || row.ToAccountId || ""),
      amount: Number(row.amount ?? row.Amount ?? 0),
      category: String(row.category || row.Category || "Credit Payment"),
      subCategory: String(row.subCategory || row.SubCategory || row.subcategory || row.Subcategory || ""),
      datetime: String(row.datetime || row.DateTime || row.date || row.Date || nowLocalInput()),
      effectiveDate: String(row.effectiveDate || row.EffectiveDate || todayDateInput()),
      note: String(row.note || row.Note || ""),
      expenseId: String(row.expenseId || row.ExpenseId || uid()),
      incomeId: String(row.incomeId || row.IncomeId || uid()),
      createdAt: String(row.createdAt || row.CreatedAt || new Date().toISOString()),
      updatedAt: String(row.updatedAt || row.UpdatedAt || new Date().toISOString()),
    }));

    state.transfers = transfersRaw.map((row) => ({
      id: String(row.id || row.ID || uid()),
      fromAccountId: String(row.fromAccountId || row.FromAccountId || ""),
      toAccountId: String(row.toAccountId || row.ToAccountId || ""),
      amount: Number(row.amount ?? row.Amount ?? 0),
      category: String(row.category || row.Category || "Transfer"),
      subCategory: String(row.subCategory || row.SubCategory || row.subcategory || row.Subcategory || ""),
      datetime: String(row.datetime || row.DateTime || row.date || row.Date || nowLocalInput()),
      effectiveDate: String(row.effectiveDate || row.EffectiveDate || todayDateInput()),
      note: String(row.note || row.Note || ""),
      expenseId: String(row.expenseId || row.ExpenseId || uid()),
      incomeId: String(row.incomeId || row.IncomeId || uid()),
      createdAt: String(row.createdAt || row.CreatedAt || new Date().toISOString()),
      updatedAt: String(row.updatedAt || row.UpdatedAt || new Date().toISOString()),
    }));

    if (state.mortgage) {
      state.mortgage.scheduleOverrides = mortgageOverridesRaw.reduce((acc, row) => {
        const date = String(row.date || row.Date || "");
        if (!date) return acc;
        acc[date] = {
          completed: String(row.completed || row.Completed || "") === "true" || row.completed === true,
          extraPrincipal: Number(row.extraPrincipal ?? row.ExtraPrincipal ?? 0),
          extraInterest: Number(row.extraInterest ?? row.ExtraInterest ?? 0),
          extraEscrow: Number(row.extraEscrow ?? row.ExtraEscrow ?? 0),
        };
        return acc;
      }, {});
    }

    if (settingsRaw.length > 0) {
      state.settings = { ...state.settings, ...settingsRaw[0] };
    }
    if (autoLoanInputsRaw.length > 0) {
      const row = autoLoanInputsRaw[0];
      const autoAllocateRaw = row.autoAllocate ?? row.AutoAllocate;
      const enableEditsRaw = row.enableEdits ?? row.EnableEdits;
      let autoOverrides = row.scheduleOverrides || row.ScheduleOverrides || {};
      if (typeof autoOverrides === "string") {
        try {
          autoOverrides = JSON.parse(autoOverrides);
        } catch {
          autoOverrides = {};
        }
      }
      state.autoLoan = {
        vehiclePrice: toNumber(row.vehiclePrice ?? row.VehiclePrice),
        downPayment: toNumber(row.downPayment ?? row.DownPayment),
        tradeInValue: toNumber(row.tradeInValue ?? row.TradeInValue),
        tradeInPayoff: toNumber(row.tradeInPayoff ?? row.TradeInPayoff),
        rebate: toNumber(row.rebate ?? row.Rebate),
        salesTaxRate: toNumber(row.salesTaxRate ?? row.SalesTaxRate),
        titleFee: toNumber(row.titleFee ?? row.TitleFee),
        registrationFee: toNumber(row.registrationFee ?? row.RegistrationFee),
        docFee: toNumber(row.docFee ?? row.DocFee),
        otherFee: toNumber(row.otherFee ?? row.OtherFee),
        gap: toNumber(row.gap ?? row.GAP),
        warranty: toNumber(row.warranty ?? row.Warranty),
        apr: toNumber(row.apr ?? row.APR),
        termMonths: toNumber(row.termMonths ?? row.TermMonths),
        firstPaymentDate: String(row.firstPaymentDate || row.FirstPaymentDate || ""),
        paymentFrequency: String(row.paymentFrequency || row.PaymentFrequency || "monthly"),
        extraPrincipal: toNumber(row.extraPrincipal ?? row.ExtraPrincipal),
        monthlyBudget: toNumber(row.monthlyBudget ?? row.MonthlyBudget),
        autoAllocate: autoAllocateRaw === undefined ? true : (String(autoAllocateRaw) === "true" || autoAllocateRaw === true),
        enableEdits: enableEditsRaw === undefined ? true : (String(enableEditsRaw) === "true" || enableEditsRaw === true),
        scheduleOverrides: autoOverrides && typeof autoOverrides === "object" ? autoOverrides : {},
      };
    } else {
      state.autoLoan = null;
    }
    if (studentLoanInputsRaw.length > 0) {
      const row = studentLoanInputsRaw[0];
      let studentOverrides = row.scheduleOverrides || row.ScheduleOverrides || {};
      if (typeof studentOverrides === "string") {
        try {
          studentOverrides = JSON.parse(studentOverrides);
        } catch {
          studentOverrides = {};
        }
      }
      state.studentLoan = {
        program: String(row.program || row.Program || "federal-subsidized"),
        principal: toNumber(row.principal ?? row.Principal),
        annualRate: toNumber(row.annualRate ?? row.AnnualRate),
        originationRate: toNumber(row.originationRate ?? row.OriginationRate),
        financeFee: String(row.financeFee ?? row.FinanceFee ?? "true") === "true" || row.financeFee === true || row.FinanceFee === true,
        disbursementDate: String(row.disbursementDate || row.DisbursementDate || ""),
        inSchoolMonths: toNumber(row.inSchoolMonths ?? row.InSchoolMonths),
        graceMonths: toNumber(row.graceMonths ?? row.GraceMonths),
        defermentMonths: toNumber(row.defermentMonths ?? row.DefermentMonths),
        subsidizedInterest: String(row.subsidizedInterest ?? row.SubsidizedInterest ?? "true") === "true" || row.subsidizedInterest === true || row.SubsidizedInterest === true,
        accrueDuringDeferment: String(row.accrueDuringDeferment ?? row.AccrueDuringDeferment ?? "true") === "true" || row.accrueDuringDeferment === true || row.AccrueDuringDeferment === true,
        capitalizeInterest: String(row.capitalizeInterest ?? row.CapitalizeInterest ?? "true") === "true" || row.capitalizeInterest === true || row.CapitalizeInterest === true,
        planType: String(row.planType || row.PlanType || "standard"),
        termYears: toNumber(row.termYears ?? row.TermYears),
        extraPayment: toNumber(row.extraPayment ?? row.ExtraPayment),
        monthlyBudget: toNumber(row.monthlyBudget ?? row.MonthlyBudget),
        graduatedIncrease: toNumber(row.graduatedIncrease ?? row.GraduatedIncrease),
        forgivenessMonths: toNumber(row.forgivenessMonths ?? row.ForgivenessMonths),
        agi: toNumber(row.agi ?? row.AGI),
        familySize: toNumber(row.familySize ?? row.FamilySize),
        povertyGuideline: toNumber(row.povertyGuideline ?? row.PovertyGuideline),
        povertyMultiplier: toNumber(row.povertyMultiplier ?? row.PovertyMultiplier),
        idrPercent: toNumber(row.idrPercent ?? row.IDRPercent),
        scheduleOverrides: studentOverrides && typeof studentOverrides === "object" ? studentOverrides : {},
      };
    } else {
      state.studentLoan = null;
    }

    state.planners = {
      debt: parsePlannerSection(firstNonFooterRow(plannerDebtRaw)),
      networth: parsePlannerSection(firstNonFooterRow(plannerNetWorthRaw)),
      emergency: parsePlannerSection(firstNonFooterRow(plannerEmergencyRaw)),
      retirement: parsePlannerSection(firstNonFooterRow(plannerRetirementRaw)),
      sinking: parsePlannerSection(firstNonFooterRow(plannerSinkingRaw)),
      tax: parsePlannerSection(firstNonFooterRow(plannerTaxRaw)),
      cashflow: parsePlannerSection(firstNonFooterRow(plannerCashflowRaw)),
    };

    saveState();
    populateFilterOptions();
    resetForms();
    if (state.autoLoan) populateAutoLoanForm();
    if (state.studentLoan) populateStudentLoanForm();
    populateFinancialPlannerForms();
    renderAll();
    setStorageStatus(`Storage: Imported ${file.name}.`, "success");
  };
  reader.readAsArrayBuffer(file);
}

function exportToJson() {
  const data = JSON.stringify(state, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const timestamp = new Date().toISOString().slice(0, 10);
  triggerDownload(blob, `finance-data-${timestamp}.json`);
}

function applyImportedStateData(data) {
  applyData(data || {});
  saveState();
  resetForms();
  populateFilterOptions();
  if (state.autoLoan) populateAutoLoanForm();
  if (state.studentLoan) populateStudentLoanForm();
  populateFinancialPlannerForms();
  renderAll();
  const projection = getMortgageProjectionInput();
  if (projection) {
    const schedule = calculateMortgageSchedule(projection);
    renderMortgage(schedule, projection);
  }
  renderMortgageRateTable();
  updateMortgageOptionalFields();
  renderEscrowItems();
}

function importFromJson(file) {
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target.result);
      applyImportedStateData(data);
      setStorageStatus(`Storage: Loaded ${file.name}.`, "success");
    } catch {
      alert("Invalid JSON file.");
      setStorageStatus("Storage: Invalid JSON file selected.", "error");
    }
  };
  reader.readAsText(file);
}

function getErrorMessage(error, fallback) {
  if (!error) return fallback;
  if (typeof error === "string") return error;
  if (error.message) return String(error.message);
  return fallback;
}

async function connectOneDrive() {
  try {
    const accessToken = await ensureOneDriveAccessToken(true);
    if (!accessToken) throw new Error("Unable to establish a OneDrive session.");
    if (!oneDriveAuth.accountLabel) await fetchOneDriveProfile();
    const label = oneDriveAuth.accountLabel || "Signed in";
    setOneDriveStatus(`OneDrive: ${label}`, "success");
    updateOneDriveUiState();
  } catch (error) {
    setOneDriveStatus(`OneDrive: ${getErrorMessage(error, "Connection failed.")}`, "error");
    updateOneDriveUiState();
  }
}

async function saveToOneDriveCloud() {
  try {
    setOneDriveStatus("OneDrive: Uploading backup...", "success");
    const response = await oneDriveFetch(
      ONEDRIVE_FILE_ENDPOINT,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state, null, 2),
      },
      true
    );
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload.error?.message || "Cloud save failed.");
    }
    const now = new Date().toLocaleString();
    const label = oneDriveAuth.accountLabel || "Connected";
    setOneDriveStatus(`OneDrive: Saved at ${now} (${label})`, "success");
    updateOneDriveUiState();
  } catch (error) {
    setOneDriveStatus(`OneDrive: ${getErrorMessage(error, "Cloud save failed.")}`, "error");
    updateOneDriveUiState();
  }
}

async function loadFromOneDriveCloud() {
  const ok = confirm("Load from OneDrive and replace local data on this phone?");
  if (!ok) return;
  try {
    setOneDriveStatus("OneDrive: Downloading backup...", "success");
    const response = await oneDriveFetch(ONEDRIVE_FILE_ENDPOINT, { method: "GET" }, true);
    if (response.status === 404) {
      throw new Error("No cloud file found yet. Use Save to OneDrive first.");
    }
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload.error?.message || "Cloud load failed.");
    }
    const payload = await response.json();
    applyImportedStateData(payload);
    const now = new Date().toLocaleString();
    setOneDriveStatus(`OneDrive: Loaded at ${now}`, "success");
    updateOneDriveUiState();
  } catch (error) {
    setOneDriveStatus(`OneDrive: ${getErrorMessage(error, "Cloud load failed.")}`, "error");
    updateOneDriveUiState();
  }
}

selectors.accountForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = selectors.accountEditId.value;
  const payload = {
    id: id || uid(),
    name: selectors.accountName.value.trim(),
    type: selectors.accountType.value,
    openingBalance: Number(selectors.accountOpening.value || 0),
  };

  if (id) {
    const index = state.accounts.findIndex((account) => account.id === id);
    if (index !== -1) state.accounts[index] = payload;
  } else {
    state.accounts.push(payload);
  }

  saveState();
  resetForms();
  populateFilterOptions();
  renderAll();
});

selectors.incomeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = selectors.incomeEditId.value;
  const existing = state.transactions.find((entry) => entry.id === id);
  const payload = {
    id: id || uid(),
    type: "income",
    amount: Number(selectors.incomeAmount.value),
    taxAmount: Number(selectors.incomeTax ? selectors.incomeTax.value : 0),
    category: selectors.incomeCategory.value,
    subCategory: normalizeSubCategory(selectors.incomeSubCategory.value),
    accountId: selectors.incomeAccount.value,
    datetime: selectors.incomeDatetime.value,
    effectiveDate: selectors.incomeEffective.value,
    note: selectors.incomeNote.value.trim(),
    excludeFromAccounts: selectors.incomeExcludeAccount.checked,
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (id) {
    const index = state.transactions.findIndex((entry) => entry.id === id);
    if (index !== -1) state.transactions[index] = payload;
  } else {
    state.transactions.push(payload);
  }

  saveState();
  resetForms();
  populateFilterOptions();
  renderAll();
});

selectors.expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = selectors.expenseEditId.value;
  const existing = state.transactions.find((entry) => entry.id === id);
  const linkMortgage = selectors.expenseMortgageLink.checked;
  const mortgageBreakdown = linkMortgage ? {
    principal: Number(selectors.expenseMortgagePrincipal.value || 0),
    interest: Number(selectors.expenseMortgageInterest.value || 0),
    escrow: Number(selectors.expenseMortgageEscrow.value || 0),
    hoa: Number(selectors.expenseMortgageHoa.value || 0),
    pmi: Number(selectors.expenseMortgagePmi.value || 0),
    reserve: Number(selectors.expenseMortgageReserve.value || 0),
  } : null;
  const payload = {
    id: id || uid(),
    type: "expense",
    amount: Number(selectors.expenseAmount.value),
    taxAmount: Number(selectors.expenseTax ? selectors.expenseTax.value : 0),
    category: linkMortgage ? "Mortgage Payment" : selectors.expenseCategory.value,
    subCategory: linkMortgage ? "" : normalizeSubCategory(selectors.expenseSubCategory.value),
    accountId: selectors.expenseAccount.value,
    datetime: selectors.expenseDatetime.value,
    effectiveDate: selectors.expenseEffective.value,
    note: selectors.expenseNote.value.trim(),
    excludeFromAccounts: selectors.expenseExcludeAccount.checked,
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (id) {
    const index = state.transactions.findIndex((entry) => entry.id === id);
    if (index !== -1) state.transactions[index] = payload;
  } else {
    state.transactions.push(payload);
  }

  saveState();
  resetForms();
  populateFilterOptions();
  renderAll();

  if (linkMortgage && mortgageBreakdown) {
    if (isAutoAllocateEnabled() && payload.amount > 0) {
      const allocated = autoAllocateFromSchedule(payload.amount, payload.datetime);
      if (allocated) {
        mortgageBreakdown.principal = allocated.principal;
        mortgageBreakdown.interest = allocated.interest;
        mortgageBreakdown.escrow = allocated.escrow;
        mortgageBreakdown.hoa = allocated.hoa;
        mortgageBreakdown.pmi = allocated.pmi;
        mortgageBreakdown.reserve = allocated.reserve;
      }
    }
    const total = Object.values(mortgageBreakdown).reduce((sum, val) => sum + Number(val || 0), 0);
    state.mortgagePayments.push({
      id: uid(),
      accountId: payload.accountId,
      datetime: payload.datetime,
      total: total || payload.amount,
      ...mortgageBreakdown,
      note: payload.note,
      expenseId: payload.id,
      source: "Expense",
      excludeFromAccounts: payload.excludeFromAccounts,
    });
    saveState();
    const projection = getMortgageProjectionInput();
    if (projection) {
      const schedule = calculateMortgageSchedule(projection);
      renderMortgage(schedule, projection);
    }
    renderMortgagePayments();
  }
});

selectors.adjustmentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = selectors.adjustmentEditId.value;
  const existing = state.adjustments.find((entry) => entry.id === id);
  const payload = {
    id: id || uid(),
    direction: selectors.adjustmentType.value,
    category: selectors.adjustmentCategory.value,
    subCategory: normalizeSubCategory(selectors.adjustmentSubCategory.value),
    amount: Number(selectors.adjustmentAmount.value),
    accountId: selectors.adjustmentAccount.value,
    datetime: selectors.adjustmentDatetime.value,
    effectiveDate: selectors.adjustmentEffective.value,
    note: selectors.adjustmentNote.value.trim(),
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (id) {
    const index = state.adjustments.findIndex((entry) => entry.id === id);
    if (index !== -1) state.adjustments[index] = payload;
  } else {
    state.adjustments.push(payload);
  }

  saveState();
  resetForms();
  populateFilterOptions();
  renderAll();
});

if (selectors.creditPaymentForm) {
  selectors.creditPaymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const id = selectors.creditPaymentEditId.value;
    const fromAccountId = selectors.creditPaymentFrom.value;
    const toAccountId = selectors.creditPaymentTo.value;
    const amount = Number(selectors.creditPaymentAmount.value || 0);
    const datetime = selectors.creditPaymentDatetime.value;
    const effectiveDate = selectors.creditPaymentEffective.value;
    const note = selectors.creditPaymentNote.value.trim();
    const category = selectors.creditPaymentCategory.value;
    const subCategory = normalizeSubCategory(selectors.creditPaymentSubCategory.value);
    const existing = state.creditPayments.find((item) => item.id === id);
    const expenseId = existing ? existing.expenseId : uid();
    const incomeId = existing ? existing.incomeId : uid();

    const payload = {
      id: id || uid(),
      fromAccountId,
      toAccountId,
      amount,
      datetime,
      effectiveDate,
      note,
      category,
      subCategory,
      expenseId,
      incomeId,
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (id) {
      const index = state.creditPayments.findIndex((item) => item.id === id);
      if (index !== -1) state.creditPayments[index] = payload;
    } else {
      state.creditPayments.push(payload);
    }

    const expensePayload = {
      id: expenseId,
      type: "expense",
      amount,
      category,
      subCategory,
      accountId: fromAccountId,
      datetime,
      effectiveDate,
      note: note || "Credit payment",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const incomePayload = {
      id: incomeId,
      type: "income",
      amount,
      category,
      subCategory,
      accountId: toAccountId,
      datetime,
      effectiveDate,
      note: note || "Credit payment",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const expIndex = state.transactions.findIndex((item) => item.id === expenseId);
    if (expIndex !== -1) state.transactions[expIndex] = { ...state.transactions[expIndex], ...expensePayload };
    else state.transactions.push(expensePayload);

    const incIndex = state.transactions.findIndex((item) => item.id === incomeId);
    if (incIndex !== -1) state.transactions[incIndex] = { ...state.transactions[incIndex], ...incomePayload };
    else state.transactions.push(incomePayload);

    saveState();
    resetForms();
    populateFilterOptions();
    renderAll();
  });
}

if (selectors.transferForm) {
  selectors.transferForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const id = selectors.transferEditId.value;
    const fromAccountId = selectors.transferFrom.value;
    const toAccountId = selectors.transferTo.value;
    const amount = Number(selectors.transferAmount.value || 0);
    const datetime = selectors.transferDatetime.value;
    const effectiveDate = selectors.transferEffective.value;
    const note = selectors.transferNote.value.trim();
    const category = selectors.transferCategory.value;
    const subCategory = normalizeSubCategory(selectors.transferSubCategory.value);
    const existing = state.transfers.find((item) => item.id === id);
    const expenseId = existing ? existing.expenseId : uid();
    const incomeId = existing ? existing.incomeId : uid();

    const payload = {
      id: id || uid(),
      fromAccountId,
      toAccountId,
      amount,
      datetime,
      effectiveDate,
      note,
      category,
      subCategory,
      expenseId,
      incomeId,
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (id) {
      const index = state.transfers.findIndex((item) => item.id === id);
      if (index !== -1) state.transfers[index] = payload;
    } else {
      state.transfers.push(payload);
    }

    const expensePayload = {
      id: expenseId,
      type: "expense",
      amount,
      category,
      subCategory,
      accountId: fromAccountId,
      datetime,
      effectiveDate,
      note: note || "Transfer",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const incomePayload = {
      id: incomeId,
      type: "income",
      amount,
      category,
      subCategory,
      accountId: toAccountId,
      datetime,
      effectiveDate,
      note: note || "Transfer",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const expIndex = state.transactions.findIndex((item) => item.id === expenseId);
    if (expIndex !== -1) state.transactions[expIndex] = { ...state.transactions[expIndex], ...expensePayload };
    else state.transactions.push(expensePayload);

    const incIndex = state.transactions.findIndex((item) => item.id === incomeId);
    if (incIndex !== -1) state.transactions[incIndex] = { ...state.transactions[incIndex], ...incomePayload };
    else state.transactions.push(incomePayload);

    saveState();
    resetForms();
    populateFilterOptions();
    renderAll();
  });
}
selectors.recurringForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = selectors.recurringEditId.value;
  const payload = {
    id: id || uid(),
    type: selectors.recurringType.value,
    amount: Number(selectors.recurringAmount.value),
    category: selectors.recurringCategory.value,
    subCategory: normalizeSubCategory(selectors.recurringSubCategory.value),
    accountId: selectors.recurringAccount.value,
    frequency: selectors.recurringFrequency.value,
    interval: Number(selectors.recurringInterval.value || 1),
    startDatetime: selectors.recurringStart.value,
    endDate: selectors.recurringEnd.value,
    note: selectors.recurringNote.value.trim(),
    nextRun: selectors.recurringStart.value,
  };

  if (id) {
    const index = state.recurring.findIndex((entry) => entry.id === id);
    if (index !== -1) state.recurring[index] = payload;
  } else {
    state.recurring.push(payload);
  }

  saveState();
  resetForms();
  renderAll();
});

selectors.accountTable.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === "edit-account") {
    const account = getAccountById(id);
    if (!account) return;
    selectors.accountEditId.value = account.id;
    selectors.accountName.value = account.name;
    selectors.accountType.value = account.type;
    selectors.accountOpening.value = account.openingBalance;
    selectors.accountSubmit.textContent = "Update Account";
  }

  if (action === "delete-account") {
    const hasEntries = state.transactions.some((entry) => entry.accountId === id) ||
      state.recurring.some((entry) => entry.accountId === id) ||
      state.adjustments.some((entry) => entry.accountId === id);
    const ok = hasEntries
      ? confirm("Deleting this account will also remove related income/expenses/recurring items/account changes. Continue?")
      : confirm("Delete this account?");
    if (!ok) return;
    state.accounts = state.accounts.filter((account) => account.id !== id);
    state.transactions = state.transactions.filter((entry) => entry.accountId !== id);
    state.recurring = state.recurring.filter((entry) => entry.accountId !== id);
    state.adjustments = state.adjustments.filter((entry) => entry.accountId !== id);
    saveState();
    renderAll();
  }
});

function handleTransactionAction(event, type) {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const entry = state.transactions.find((item) => item.id === id);
  if (!entry) return;

  if (action === "edit-transaction") {
    if (type === "income") {
      selectors.incomeEditId.value = entry.id;
      selectors.incomeAmount.value = entry.amount;
      if (selectors.incomeTax) selectors.incomeTax.value = Number(entry.taxAmount || 0);
      setSelectValueWithFallback(selectors.incomeCategory, entry.category);
      selectors.incomeSubCategory.value = entry.subCategory || "";
      selectors.incomeAccount.value = entry.accountId;
      selectors.incomeDatetime.value = entry.datetime;
      selectors.incomeEffective.value = entry.effectiveDate || (entry.datetime ? entry.datetime.slice(0, 10) : todayDateInput());
      selectors.incomeNote.value = entry.note;
      selectors.incomeSubmit.textContent = "Update Income";
    } else {
      selectors.expenseEditId.value = entry.id;
      selectors.expenseAmount.value = entry.amount;
      if (selectors.expenseTax) selectors.expenseTax.value = Number(entry.taxAmount || 0);
      setSelectValueWithFallback(selectors.expenseCategory, entry.category);
      selectors.expenseSubCategory.value = entry.subCategory || "";
      selectors.expenseAccount.value = entry.accountId;
      selectors.expenseDatetime.value = entry.datetime;
      selectors.expenseEffective.value = entry.effectiveDate || (entry.datetime ? entry.datetime.slice(0, 10) : todayDateInput());
      selectors.expenseNote.value = entry.note;
      selectors.expenseSubmit.textContent = "Update Expense";
    }
  }

  if (action === "delete-transaction") {
    const ok = confirm("Delete this transaction?");
    if (!ok) return;
    state.transactions = state.transactions.filter((item) => item.id !== id);
    saveState();
    renderAll();
  }
}

selectors.incomeTable.addEventListener("click", (event) => {
  handleTransactionAction(event, "income");
});

selectors.expenseTable.addEventListener("click", (event) => {
  handleTransactionAction(event, "expense");
});

selectors.recurringTable.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const item = state.recurring.find((entry) => entry.id === id);
  if (!item) return;

  if (action === "edit-recurring") {
    selectors.recurringEditId.value = item.id;
    selectors.recurringType.value = item.type;
    selectors.recurringAmount.value = item.amount;
    setSelectValueWithFallback(selectors.recurringCategory, item.category);
    selectors.recurringSubCategory.value = item.subCategory || "";
    selectors.recurringAccount.value = item.accountId;
    selectors.recurringFrequency.value = item.frequency;
    selectors.recurringInterval.value = item.interval;
    selectors.recurringStart.value = item.startDatetime;
    selectors.recurringEnd.value = item.endDate || "";
    selectors.recurringNote.value = item.note || "";
    selectors.recurringSubmit.textContent = "Update Recurring";
  }

  if (action === "delete-recurring") {
    const ok = confirm("Delete this recurring item?");
    if (!ok) return;
    state.recurring = state.recurring.filter((entry) => entry.id !== id);
    saveState();
    renderAll();
  }
});

selectors.adjustmentTable.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const item = state.adjustments.find((entry) => entry.id === id);
  if (!item) return;

  if (action === "edit-adjustment") {
    selectors.adjustmentEditId.value = item.id;
    selectors.adjustmentType.value = item.direction;
    setSelectValueWithFallback(selectors.adjustmentCategory, item.category || "Manual Adjustment");
    selectors.adjustmentSubCategory.value = item.subCategory || "";
    selectors.adjustmentAmount.value = item.amount;
    selectors.adjustmentAccount.value = item.accountId;
    selectors.adjustmentDatetime.value = item.datetime;
    selectors.adjustmentEffective.value = item.effectiveDate || todayDateInput();
    selectors.adjustmentNote.value = item.note || "";
    selectors.adjustmentSubmit.textContent = "Update Change";
  }

  if (action === "delete-adjustment") {
    const ok = confirm("Delete this account change?");
    if (!ok) return;
    state.adjustments = state.adjustments.filter((entry) => entry.id !== id);
    saveState();
    renderAll();
  }
});

selectors.resetButton.addEventListener("click", () => {
  const ok = confirm("This will remove all accounts, transactions, recurring items, and account changes. Continue?");
  if (!ok) return;
  state.accounts = [];
  state.transactions = [];
  state.recurring = [];
  state.adjustments = [];
  state.mortgagePayments = [];
  state.autoLoanPayments = [];
  state.studentLoanPayments = [];
  state.creditPayments = [];
  state.transfers = [];
  state.autoLoan = null;
  state.studentLoan = null;
  state.planners = {};
  saveState();
  resetForms();
  populateFilterOptions();
  renderAll();
});

if (selectors.newUserButton) {
  selectors.newUserButton.addEventListener("click", () => {
    const ok = confirm("Start a new user? This will clear all saved data.");
    if (!ok) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ONEDRIVE_AUTH_KEY);
    location.reload();
  });
}

selectors.importButton.addEventListener("click", () => {
  setStorageStatus("Storage: Select an Excel file from Files.", "success");
  openLocalFilePicker(selectors.importFile);
});

selectors.importFile.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) importFromExcel(file);
  selectors.importFile.value = "";
});

selectors.exportButton.addEventListener("click", exportToExcel);

if (selectors.exportJsonButton) {
  selectors.exportJsonButton.addEventListener("click", exportToJson);
}

if (selectors.importJsonButton) {
  selectors.importJsonButton.addEventListener("click", () => {
    setStorageStatus("Storage: Select a JSON backup from Files.", "success");
    openLocalFilePicker(selectors.importJsonFile);
  });
}

if (selectors.importJsonFile) {
  selectors.importJsonFile.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) importFromJson(file);
    selectors.importJsonFile.value = "";
  });
}

if (selectors.oneDriveClientId) {
  selectors.oneDriveClientId.addEventListener("change", () => {
    const value = String(selectors.oneDriveClientId.value || "").trim();
    oneDriveAuth.clientId = value;
    state.settings.oneDriveClientId = value;
    persistOneDriveAuth();
    saveState();
    updateOneDriveUiState();
    if (!value) {
      setOneDriveStatus("OneDrive: Paste your Azure App Client ID to connect.");
    }
  });
}

if (selectors.oneDriveConnect) {
  selectors.oneDriveConnect.addEventListener("click", () => {
    connectOneDrive();
  });
}

if (selectors.oneDriveSave) {
  selectors.oneDriveSave.addEventListener("click", () => {
    saveToOneDriveCloud();
  });
}

if (selectors.oneDriveLoad) {
  selectors.oneDriveLoad.addEventListener("click", () => {
    loadFromOneDriveCloud();
  });
}

if (selectors.oneDriveDisconnect) {
  selectors.oneDriveDisconnect.addEventListener("click", () => {
    clearOneDriveSession();
  });
}

selectors.runRecurring.addEventListener("click", () => {
  const created = runRecurringItems();
  if (created > 0) {
    saveState();
    populateFilterOptions();
    renderAll();
  } else {
    alert("No recurring items due right now.");
  }
});

selectors.themeSelect.addEventListener("change", (event) => {
  applyTheme(event.target.value);
});

selectors.applyFilter.addEventListener("click", () => {
  state.settings.filterMonth = selectors.filterMonth.value;
  state.settings.filterYear = selectors.filterYear.value;
  saveState();
  renderAll();
});

selectors.clearFilter.addEventListener("click", () => {
  state.settings.filterMonth = "all";
  state.settings.filterYear = "all";
  selectors.filterMonth.value = "all";
  selectors.filterYear.value = "all";
  saveState();
  renderAll();
});

if (selectors.tabs.length) {
  selectors.tabs.forEach((tab) => {
    tab.addEventListener("click", () => setActiveTab(tab.dataset.tab));
  });
}

if (selectors.autoLoanForm) {
  selectors.autoLoanForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.autoLoan = {
      vehiclePrice: toNumber(selectors.autoLoanVehiclePrice.value),
      downPayment: toNumber(selectors.autoLoanDownPayment.value),
      tradeInValue: toNumber(selectors.autoLoanTradeValue.value),
      tradeInPayoff: toNumber(selectors.autoLoanTradePayoff.value),
      rebate: toNumber(selectors.autoLoanRebate.value),
      salesTaxRate: toNumber(selectors.autoLoanSalesTaxRate.value),
      titleFee: toNumber(selectors.autoLoanTitleFee.value),
      registrationFee: toNumber(selectors.autoLoanRegistrationFee.value),
      docFee: toNumber(selectors.autoLoanDocFee.value),
      otherFee: toNumber(selectors.autoLoanOtherFee.value),
      gap: toNumber(selectors.autoLoanGap.value),
      warranty: toNumber(selectors.autoLoanWarranty.value),
      apr: toNumber(selectors.autoLoanApr.value),
      termMonths: toNumber(selectors.autoLoanTermMonths.value),
      firstPaymentDate: selectors.autoLoanFirstPaymentDate.value,
      paymentFrequency: selectors.autoLoanFrequency.value,
      extraPrincipal: toNumber(selectors.autoLoanExtraPrincipal.value),
      monthlyBudget: toNumber(selectors.autoLoanMonthlyBudget.value),
      autoAllocate: selectors.autoLoanAutoAllocate ? selectors.autoLoanAutoAllocate.checked : true,
      enableEdits: selectors.autoLoanEnableEdits ? selectors.autoLoanEnableEdits.checked : true,
      scheduleOverrides: state.autoLoan && state.autoLoan.scheduleOverrides ? state.autoLoan.scheduleOverrides : {},
    };
    saveState();
    renderAutoLoan();
  });
}

if (selectors.studentLoanForm) {
  selectors.studentLoanForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.studentLoan = {
      program: selectors.studentLoanProgram.value,
      principal: toNumber(selectors.studentLoanPrincipal.value),
      annualRate: toNumber(selectors.studentLoanRate.value),
      originationRate: toNumber(selectors.studentLoanOriginationRate.value),
      financeFee: selectors.studentLoanFinanceFee.value === "true",
      disbursementDate: selectors.studentLoanDisbursementDate.value,
      inSchoolMonths: toNumber(selectors.studentLoanInSchoolMonths.value),
      graceMonths: toNumber(selectors.studentLoanGraceMonths.value),
      defermentMonths: toNumber(selectors.studentLoanDefermentMonths.value),
      subsidizedInterest: selectors.studentLoanSubsidizedInterest.value === "true",
      accrueDuringDeferment: selectors.studentLoanAccrueDeferment.value === "true",
      capitalizeInterest: selectors.studentLoanCapitalizeInterest.value === "true",
      planType: selectors.studentLoanPlan.value,
      termYears: toNumber(selectors.studentLoanTermYears.value),
      extraPayment: toNumber(selectors.studentLoanExtraPayment.value),
      monthlyBudget: toNumber(selectors.studentLoanMonthlyBudget.value),
      graduatedIncrease: toNumber(selectors.studentLoanGraduatedIncrease.value),
      forgivenessMonths: toNumber(selectors.studentLoanForgivenessMonths.value),
      agi: toNumber(selectors.studentLoanAgi.value),
      familySize: toNumber(selectors.studentLoanFamilySize.value),
      povertyGuideline: toNumber(selectors.studentLoanPovertyGuideline.value),
      povertyMultiplier: toNumber(selectors.studentLoanPovertyMultiplier.value),
      idrPercent: toNumber(selectors.studentLoanIdrPercent.value),
      autoAllocate: selectors.studentLoanAutoAllocate ? selectors.studentLoanAutoAllocate.checked : true,
      enableEdits: selectors.studentLoanEnableEdits ? selectors.studentLoanEnableEdits.checked : true,
      scheduleOverrides: state.studentLoan && state.studentLoan.scheduleOverrides ? state.studentLoan.scheduleOverrides : {},
    };
    saveState();
    renderStudentLoan();
  });
}

function populateFinancialPlannerForms() {
  if (!state.planners) state.planners = {};
  if (selectors.plannerDebtStrategy) selectors.plannerDebtStrategy.value = state.planners.debt?.strategy || "avalanche";
  if (selectors.plannerDebtExtra) selectors.plannerDebtExtra.value = toNumber(state.planners.debt?.extra);
  if (selectors.plannerDebtMaxMonths) selectors.plannerDebtMaxMonths.value = toNumber(state.planners.debt?.maxMonths || 600);

  if (selectors.plannerNetworthMonths) selectors.plannerNetworthMonths.value = toNumber(state.planners.networth?.months || 24);

  if (selectors.plannerEmergencyTargetMonths) selectors.plannerEmergencyTargetMonths.value = toNumber(state.planners.emergency?.targetMonths || 6);
  if (selectors.plannerEmergencyCurrent) selectors.plannerEmergencyCurrent.value = toNumber(state.planners.emergency?.current);
  if (selectors.plannerEmergencyExpenses) selectors.plannerEmergencyExpenses.value = toNumber(state.planners.emergency?.expenses);
  if (selectors.plannerEmergencyContrib) selectors.plannerEmergencyContrib.value = toNumber(state.planners.emergency?.contrib);
  if (selectors.plannerEmergencyApy) selectors.plannerEmergencyApy.value = toNumber(state.planners.emergency?.apy);

  if (selectors.plannerRetireAgeCurrent) selectors.plannerRetireAgeCurrent.value = toNumber(state.planners.retirement?.ageCurrent || 35);
  if (selectors.plannerRetireAgeTarget) selectors.plannerRetireAgeTarget.value = toNumber(state.planners.retirement?.ageTarget || 67);
  if (selectors.plannerRetireBalance) selectors.plannerRetireBalance.value = toNumber(state.planners.retirement?.balance);
  if (selectors.plannerRetireContrib) selectors.plannerRetireContrib.value = toNumber(state.planners.retirement?.contrib);
  if (selectors.plannerRetireSalary) selectors.plannerRetireSalary.value = toNumber(state.planners.retirement?.salary);
  if (selectors.plannerRetireMatchRate) selectors.plannerRetireMatchRate.value = toNumber(state.planners.retirement?.matchRate);
  if (selectors.plannerRetireMatchCap) selectors.plannerRetireMatchCap.value = toNumber(state.planners.retirement?.matchCap || 6);
  if (selectors.plannerRetireReturn) selectors.plannerRetireReturn.value = toNumber(state.planners.retirement?.annualReturn || 7);
  if (selectors.plannerRetireInflation) selectors.plannerRetireInflation.value = toNumber(state.planners.retirement?.inflation || 2.5);
  if (selectors.plannerRetireSalaryGrowth) selectors.plannerRetireSalaryGrowth.value = toNumber(state.planners.retirement?.salaryGrowth || 3);
  if (selectors.plannerRetireIncomeTarget) selectors.plannerRetireIncomeTarget.value = toNumber(state.planners.retirement?.incomeTarget || 60000);

  if (selectors.plannerSinkingLines) selectors.plannerSinkingLines.value = state.planners.sinking?.lines || "";

  if (selectors.plannerTaxStatus) selectors.plannerTaxStatus.value = state.planners.tax?.status || "single";
  if (selectors.plannerTaxIncome) selectors.plannerTaxIncome.value = toNumber(state.planners.tax?.income);
  if (selectors.plannerTaxPretax) selectors.plannerTaxPretax.value = toNumber(state.planners.tax?.pretax);
  if (selectors.plannerTaxAdjustments) selectors.plannerTaxAdjustments.value = toNumber(state.planners.tax?.adjustments);
  if (selectors.plannerTaxCredits) selectors.plannerTaxCredits.value = toNumber(state.planners.tax?.credits);
  if (selectors.plannerTaxStateRate) selectors.plannerTaxStateRate.value = toNumber(state.planners.tax?.stateRate || 5);

  if (selectors.plannerCashflowMonths) selectors.plannerCashflowMonths.value = toNumber(state.planners.cashflow?.months || 6);
  if (selectors.plannerCashflowOpening) selectors.plannerCashflowOpening.value = toNumber(state.planners.cashflow?.opening);
  if (selectors.plannerCashflowIncomeGrowth) selectors.plannerCashflowIncomeGrowth.value = toNumber(state.planners.cashflow?.incomeGrowth);
  if (selectors.plannerCashflowExpenseGrowth) selectors.plannerCashflowExpenseGrowth.value = toNumber(state.planners.cashflow?.expenseGrowth);
}

if (selectors.plannerDebtForm) {
  selectors.plannerDebtForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.planners.debt = {
      strategy: selectors.plannerDebtStrategy.value,
      extra: toNumber(selectors.plannerDebtExtra.value),
      maxMonths: toNumber(selectors.plannerDebtMaxMonths.value),
    };
    saveState();
    renderFinancialPlanners();
  });
}

if (selectors.plannerNetworthForm) {
  selectors.plannerNetworthForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.planners.networth = { months: toNumber(selectors.plannerNetworthMonths.value) };
    saveState();
    renderFinancialPlanners();
  });
}

if (selectors.plannerEmergencyForm) {
  selectors.plannerEmergencyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.planners.emergency = {
      targetMonths: toNumber(selectors.plannerEmergencyTargetMonths.value),
      current: toNumber(selectors.plannerEmergencyCurrent.value),
      expenses: toNumber(selectors.plannerEmergencyExpenses.value),
      contrib: toNumber(selectors.plannerEmergencyContrib.value),
      apy: toNumber(selectors.plannerEmergencyApy.value),
    };
    saveState();
    renderFinancialPlanners();
  });
}

if (selectors.plannerRetirementForm) {
  selectors.plannerRetirementForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.planners.retirement = {
      ageCurrent: toNumber(selectors.plannerRetireAgeCurrent.value),
      ageTarget: toNumber(selectors.plannerRetireAgeTarget.value),
      balance: toNumber(selectors.plannerRetireBalance.value),
      contrib: toNumber(selectors.plannerRetireContrib.value),
      salary: toNumber(selectors.plannerRetireSalary.value),
      matchRate: toNumber(selectors.plannerRetireMatchRate.value),
      matchCap: toNumber(selectors.plannerRetireMatchCap.value),
      annualReturn: toNumber(selectors.plannerRetireReturn.value),
      inflation: toNumber(selectors.plannerRetireInflation.value),
      salaryGrowth: toNumber(selectors.plannerRetireSalaryGrowth.value),
      incomeTarget: toNumber(selectors.plannerRetireIncomeTarget.value),
    };
    saveState();
    renderFinancialPlanners();
  });
}

if (selectors.plannerSinkingForm) {
  selectors.plannerSinkingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.planners.sinking = { lines: selectors.plannerSinkingLines.value };
    saveState();
    renderFinancialPlanners();
  });
}

if (selectors.plannerTaxForm) {
  selectors.plannerTaxForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.planners.tax = {
      status: selectors.plannerTaxStatus.value,
      income: toNumber(selectors.plannerTaxIncome.value),
      pretax: toNumber(selectors.plannerTaxPretax.value),
      adjustments: toNumber(selectors.plannerTaxAdjustments.value),
      credits: toNumber(selectors.plannerTaxCredits.value),
      stateRate: toNumber(selectors.plannerTaxStateRate.value),
    };
    saveState();
    renderFinancialPlanners();
  });
}

if (selectors.plannerCashflowForm) {
  selectors.plannerCashflowForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.planners.cashflow = {
      months: toNumber(selectors.plannerCashflowMonths.value),
      opening: toNumber(selectors.plannerCashflowOpening.value),
      incomeGrowth: toNumber(selectors.plannerCashflowIncomeGrowth.value),
      expenseGrowth: toNumber(selectors.plannerCashflowExpenseGrowth.value),
    };
    saveState();
    renderFinancialPlanners();
  });
}

if (selectors.studentLoanPlan) {
  selectors.studentLoanPlan.addEventListener("change", updateStudentLoanPlanFields);
}

if (selectors.studentLoanTable) {
  selectors.studentLoanTable.addEventListener("change", (event) => {
    const input = event.target;
    if (!input || input.dataset.action !== "student-toggle-complete") return;
    const date = input.dataset.date;
    const row = input.closest("tr");
    if (!row || !date) return;
    saveStudentLoanOverride(date, row);
  });
  selectors.studentLoanTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || button.dataset.action !== "student-save-override") return;
    const date = button.dataset.date;
    const row = button.closest("tr");
    if (!row || !date) return;
    saveStudentLoanOverride(date, row);
  });
}

if (selectors.autoLoanTable) {
  selectors.autoLoanTable.addEventListener("change", (event) => {
    const input = event.target;
    if (!input || input.dataset.action !== "auto-toggle-complete") return;
    const date = input.dataset.date;
    const row = input.closest("tr");
    if (!row || !date) return;
    saveAutoLoanOverride(date, row);
  });
  selectors.autoLoanTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || button.dataset.action !== "auto-save-override") return;
    const date = button.dataset.date;
    const row = button.closest("tr");
    if (!row || !date) return;
    saveAutoLoanOverride(date, row);
  });
}

if (selectors.autoLoanPaymentForm) {
  selectors.autoLoanPaymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const breakdown = {
      principal: Number(selectors.autoLoanPaymentPrincipal.value || 0),
      interest: Number(selectors.autoLoanPaymentInterest.value || 0),
      extraPrincipal: Number(selectors.autoLoanPaymentExtraPrincipal.value || 0),
    };
    let total = Number(selectors.autoLoanPaymentTotal.value || 0);
    let sumBreakdown = Object.values(breakdown).reduce((sum, val) => sum + Number(val || 0), 0);
    if (isAutoLoanAutoAllocateEnabled() && total > 0) {
      const allocated = autoAllocateFromAutoLoanSchedule(total, selectors.autoLoanPaymentDatetime.value);
      if (allocated) {
        breakdown.principal = allocated.principal;
        breakdown.interest = allocated.interest;
        breakdown.extraPrincipal = allocated.extraPrincipal;
        sumBreakdown = Object.values(breakdown).reduce((sum, val) => sum + Number(val || 0), 0);
      }
    }
    if (total <= 0) total = sumBreakdown;
    const datetime = selectors.autoLoanPaymentDatetime.value;
    const accountId = selectors.autoLoanPaymentAccount.value;
    const note = selectors.autoLoanPaymentNote.value.trim();

    const expenseId = selectors.autoLoanPaymentEditId.value
      ? state.autoLoanPayments.find((item) => item.id === selectors.autoLoanPaymentEditId.value)?.expenseId
      : null;
    const paymentId = selectors.autoLoanPaymentEditId.value || uid();
    const paymentPayload = {
      id: paymentId,
      accountId,
      datetime,
      total,
      ...breakdown,
      note,
      expenseId: expenseId || uid(),
      source: "Auto Loan",
      excludeFromAccounts: selectors.autoLoanPaymentExcludeAccount.checked,
    };

    if (selectors.autoLoanPaymentEditId.value) {
      const index = state.autoLoanPayments.findIndex((item) => item.id === paymentId);
      if (index !== -1) state.autoLoanPayments[index] = paymentPayload;
    } else {
      state.autoLoanPayments.push(paymentPayload);
    }

    const expensePayload = {
      id: paymentPayload.expenseId,
      type: "expense",
      amount: total,
      category: "Auto Loan Payment",
      accountId,
      datetime,
      effectiveDate: datetime.slice(0, 10),
      note: note || "Auto loan payment",
      excludeFromAccounts: selectors.autoLoanPaymentExcludeAccount.checked,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const expenseIndex = state.transactions.findIndex((item) => item.id === expensePayload.id);
    if (expenseIndex !== -1) {
      state.transactions[expenseIndex] = { ...state.transactions[expenseIndex], ...expensePayload };
    } else {
      state.transactions.push(expensePayload);
    }

    saveState();
    resetForms();
    populateFilterOptions();
    renderAll();
    renderAutoLoan();
  });
}

if (selectors.studentLoanPaymentForm) {
  selectors.studentLoanPaymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const breakdown = {
      principal: Number(selectors.studentLoanPaymentPrincipal.value || 0),
      interest: Number(selectors.studentLoanPaymentInterest.value || 0),
      extra: Number(selectors.studentLoanPaymentExtra.value || 0),
    };
    let total = Number(selectors.studentLoanPaymentTotal.value || 0);
    let sumBreakdown = Object.values(breakdown).reduce((sum, val) => sum + Number(val || 0), 0);
    if (isStudentLoanAutoAllocateEnabled() && total > 0) {
      const allocated = autoAllocateFromStudentLoanSchedule(total, selectors.studentLoanPaymentDatetime.value);
      if (allocated) {
        breakdown.principal = allocated.principal;
        breakdown.interest = allocated.interest;
        breakdown.extra = allocated.extra;
        sumBreakdown = Object.values(breakdown).reduce((sum, val) => sum + Number(val || 0), 0);
      }
    }
    if (total <= 0) total = sumBreakdown;
    const datetime = selectors.studentLoanPaymentDatetime.value;
    const accountId = selectors.studentLoanPaymentAccount.value;
    const note = selectors.studentLoanPaymentNote.value.trim();

    const expenseId = selectors.studentLoanPaymentEditId.value
      ? state.studentLoanPayments.find((item) => item.id === selectors.studentLoanPaymentEditId.value)?.expenseId
      : null;
    const paymentId = selectors.studentLoanPaymentEditId.value || uid();
    const paymentPayload = {
      id: paymentId,
      accountId,
      datetime,
      total,
      ...breakdown,
      note,
      expenseId: expenseId || uid(),
      source: "Student Loan",
      excludeFromAccounts: selectors.studentLoanPaymentExcludeAccount.checked,
    };

    if (selectors.studentLoanPaymentEditId.value) {
      const index = state.studentLoanPayments.findIndex((item) => item.id === paymentId);
      if (index !== -1) state.studentLoanPayments[index] = paymentPayload;
    } else {
      state.studentLoanPayments.push(paymentPayload);
    }

    const expensePayload = {
      id: paymentPayload.expenseId,
      type: "expense",
      amount: total,
      category: "Student Loan Payment",
      accountId,
      datetime,
      effectiveDate: datetime.slice(0, 10),
      note: note || "Student loan payment",
      excludeFromAccounts: selectors.studentLoanPaymentExcludeAccount.checked,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const expenseIndex = state.transactions.findIndex((item) => item.id === expensePayload.id);
    if (expenseIndex !== -1) {
      state.transactions[expenseIndex] = { ...state.transactions[expenseIndex], ...expensePayload };
    } else {
      state.transactions.push(expensePayload);
    }

    saveState();
    resetForms();
    populateFilterOptions();
    renderAll();
    renderStudentLoan();
  });
}

selectors.mortgageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = {
    loanAmount: selectors.mortgageLoan.value,
    annualRate: selectors.mortgageRate.value,
    rateType: selectors.mortgageRateType ? selectors.mortgageRateType.value : "fixed",
    termYears: selectors.mortgageTerm.value,
    startDate: selectors.mortgageStart.value,
    paymentFrequency: selectors.mortgageFrequency.value,
    extraPrincipal: selectors.mortgageExtra.value,
    monthlyBudget: selectors.mortgageBudget.value,
    reserveMonths: selectors.mortgageReserve.value,
    escrowItems: (state.mortgage && state.mortgage.escrowItems) ? state.mortgage.escrowItems : [],
    hoaEnabled: selectors.mortgageHoaEnabled.checked,
    hoaAmount: selectors.mortgageHoa.value,
    hoaFrequency: selectors.mortgageHoaFrequency.value,
    hoaStart: selectors.mortgageHoaStart.value,
    hoaEnd: selectors.mortgageHoaEnd.value,
    pmiEnabled: selectors.mortgagePmiEnabled.checked,
    pmiMonthly: selectors.mortgagePmi.value,
    pmiRateAnnual: selectors.mortgagePmiRate.value,
    pmiEnd: selectors.mortgagePmiEnd.value,
    rateChanges: (state.mortgage && state.mortgage.rateChanges) ? state.mortgage.rateChanges : [],
    scheduleOverrides: (state.mortgage && state.mortgage.scheduleOverrides) ? state.mortgage.scheduleOverrides : {},
    autoAllocate: selectors.mortgageAutoAllocate ? selectors.mortgageAutoAllocate.checked : true,
    viewMode: selectors.mortgagePerPaymentView && selectors.mortgagePerPaymentView.checked ? "per-payment" : "monthly",
    enableEdits: selectors.mortgageEnableEdits ? selectors.mortgageEnableEdits.checked : true,
    viewFromStart: selectors.mortgageStartFromLoan ? selectors.mortgageStartFromLoan.checked : true,
  };

  state.mortgage = data;
  saveState();
  const schedule = calculateMortgageSchedule(data);
  renderMortgage(schedule, data);
});

if (selectors.expenseMortgageLink) {
  selectors.expenseMortgageLink.addEventListener("change", (event) => {
    selectors.expenseMortgageFields.classList.toggle("hidden", !event.target.checked);
  });
}

if (selectors.mortgagePaymentForm) {
  selectors.mortgagePaymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
  const breakdown = {
    principal: Number(selectors.mortgagePaymentPrincipal.value || 0),
    interest: Number(selectors.mortgagePaymentInterest.value || 0),
    escrow: Number(selectors.mortgagePaymentEscrow.value || 0),
    hoa: Number(selectors.mortgagePaymentHoa.value || 0),
    pmi: Number(selectors.mortgagePaymentPmi.value || 0),
    reserve: Number(selectors.mortgagePaymentReserve.value || 0),
  };
  let total = Number(selectors.mortgagePaymentTotal.value || 0);
  let sumBreakdown = Object.values(breakdown).reduce((sum, val) => sum + Number(val || 0), 0);
  if (isAutoAllocateEnabled() && total > 0) {
    const allocated = autoAllocateFromSchedule(total, selectors.mortgagePaymentDatetime.value);
    if (allocated) {
      breakdown.principal = allocated.principal;
      breakdown.interest = allocated.interest;
      breakdown.escrow = allocated.escrow;
      breakdown.hoa = allocated.hoa;
      breakdown.pmi = allocated.pmi;
      breakdown.reserve = allocated.reserve;
      sumBreakdown = Object.values(breakdown).reduce((sum, val) => sum + Number(val || 0), 0);
    }
  }
  if (total <= 0) total = sumBreakdown;
    const datetime = selectors.mortgagePaymentDatetime.value;
    const accountId = selectors.mortgagePaymentAccount.value;
    const note = selectors.mortgagePaymentNote.value.trim();

    const expenseId = selectors.mortgagePaymentEditId.value
      ? state.mortgagePayments.find((item) => item.id === selectors.mortgagePaymentEditId.value)?.expenseId
      : null;

    const mortgagePaymentId = selectors.mortgagePaymentEditId.value || uid();
    const paymentPayload = {
      id: mortgagePaymentId,
      accountId,
      datetime,
      total,
      ...breakdown,
      note,
      expenseId: expenseId || uid(),
      source: "Mortgage",
      excludeFromAccounts: selectors.mortgagePaymentExcludeAccount.checked,
    };

    if (selectors.mortgagePaymentEditId.value) {
      const index = state.mortgagePayments.findIndex((item) => item.id === mortgagePaymentId);
      if (index !== -1) state.mortgagePayments[index] = paymentPayload;
    } else {
      state.mortgagePayments.push(paymentPayload);
    }

    const expensePayload = {
      id: paymentPayload.expenseId,
      type: "expense",
      amount: total,
      category: "Mortgage Payment",
      accountId,
      datetime,
      effectiveDate: datetime.slice(0, 10),
      note: note || "Mortgage payment",
      excludeFromAccounts: selectors.mortgagePaymentExcludeAccount.checked,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const expenseIndex = state.transactions.findIndex((item) => item.id === expensePayload.id);
    if (expenseIndex !== -1) {
      state.transactions[expenseIndex] = { ...state.transactions[expenseIndex], ...expensePayload };
    } else {
      state.transactions.push(expensePayload);
    }

    saveState();
    resetForms();
    populateFilterOptions();
    renderAll();

    const projection = getMortgageProjectionInput();
    if (projection) {
      const schedule = calculateMortgageSchedule(projection);
      renderMortgage(schedule, projection);
    }
  });
}

if (selectors.escrowSubmit) {
  selectors.escrowSubmit.addEventListener("click", () => {
    const name = selectors.escrowName.value.trim();
    const amount = Number(selectors.escrowAmount.value || 0);
    const startDate = selectors.escrowStart.value;
    if (!name || !startDate || amount <= 0) {
      alert("Provide escrow name, start date, and annual amount.");
      return;
    }
    if (!state.mortgage) state.mortgage = {};
    if (!state.mortgage.escrowItems) state.mortgage.escrowItems = [];
    const payload = {
      id: selectors.escrowEditId.value || uid(),
      name,
      annualAmount: amount,
      startDate,
      endDate: selectors.escrowEnd.value,
      annualIncrease: Number(selectors.escrowIncrease.value || 0),
    };
    if (selectors.escrowEditId.value) {
      const index = state.mortgage.escrowItems.findIndex((item) => item.id === payload.id);
      if (index !== -1) state.mortgage.escrowItems[index] = payload;
    } else {
      state.mortgage.escrowItems.push(payload);
    }
    saveState();
    resetEscrowInputs();
    renderEscrowItems();
    const projection = getMortgageProjectionInput();
    if (projection) {
      const schedule = calculateMortgageSchedule(projection);
      renderMortgage(schedule, projection);
    }
  });
}

if (selectors.escrowTable) {
  selectors.escrowTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const items = (state.mortgage && state.mortgage.escrowItems) ? state.mortgage.escrowItems : [];
    const item = items.find((row) => row.id === id);
    if (!item) return;

    if (action === "edit-escrow") {
      selectors.escrowEditId.value = item.id;
      selectors.escrowName.value = item.name;
      selectors.escrowAmount.value = item.annualAmount;
      selectors.escrowStart.value = item.startDate;
      selectors.escrowEnd.value = item.endDate || "";
      selectors.escrowIncrease.value = item.annualIncrease || 0;
      selectors.escrowSubmit.textContent = "Update Escrow Item";
    }

    if (action === "delete-escrow") {
      const ok = confirm("Delete this escrow item?");
      if (!ok) return;
      state.mortgage.escrowItems = items.filter((row) => row.id !== id);
      saveState();
      renderEscrowItems();
      const projection = getMortgageProjectionInput();
      if (projection) {
        const schedule = calculateMortgageSchedule(projection);
        renderMortgage(schedule, projection);
      }
    }
  });
}

if (selectors.mortgagePaymentTable) {
  selectors.mortgagePaymentTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const item = state.mortgagePayments.find((entry) => entry.id === id);
    if (!item) return;

    if (action === "edit-payment") {
      selectors.mortgagePaymentEditId.value = item.id;
      selectors.mortgagePaymentAccount.value = item.accountId;
      selectors.mortgagePaymentDatetime.value = item.datetime;
      selectors.mortgagePaymentTotal.value = item.total;
      selectors.mortgagePaymentPrincipal.value = item.principal || 0;
      selectors.mortgagePaymentInterest.value = item.interest || 0;
      selectors.mortgagePaymentEscrow.value = item.escrow || 0;
      selectors.mortgagePaymentHoa.value = item.hoa || 0;
      selectors.mortgagePaymentPmi.value = item.pmi || 0;
      selectors.mortgagePaymentReserve.value = item.reserve || 0;
      selectors.mortgagePaymentNote.value = item.note || "";
      selectors.mortgagePaymentExcludeAccount.checked = Boolean(item.excludeFromAccounts);
      selectors.mortgagePaymentSubmit.textContent = "Update Mortgage Payment";
    }

    if (action === "delete-payment") {
      const ok = confirm("Delete this mortgage payment and linked expense?");
      if (!ok) return;
      state.mortgagePayments = state.mortgagePayments.filter((entry) => entry.id !== id);
      if (item.expenseId) {
        state.transactions = state.transactions.filter((entry) => entry.id !== item.expenseId);
      }
      saveState();
      renderAll();
      const projection = getMortgageProjectionInput();
      if (projection) {
        const schedule = calculateMortgageSchedule(projection);
        renderMortgage(schedule, projection);
      }
    }
  });
}

if (selectors.autoLoanPaymentTable) {
  selectors.autoLoanPaymentTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const item = state.autoLoanPayments.find((entry) => entry.id === id);
    if (!item) return;

    if (action === "edit-auto-payment") {
      selectors.autoLoanPaymentEditId.value = item.id;
      selectors.autoLoanPaymentAccount.value = item.accountId;
      selectors.autoLoanPaymentDatetime.value = item.datetime;
      selectors.autoLoanPaymentTotal.value = item.total;
      selectors.autoLoanPaymentPrincipal.value = item.principal || 0;
      selectors.autoLoanPaymentInterest.value = item.interest || 0;
      selectors.autoLoanPaymentExtraPrincipal.value = item.extraPrincipal || 0;
      selectors.autoLoanPaymentNote.value = item.note || "";
      selectors.autoLoanPaymentExcludeAccount.checked = Boolean(item.excludeFromAccounts);
      selectors.autoLoanPaymentSubmit.textContent = "Update Auto Loan Payment";
    }

    if (action === "delete-auto-payment") {
      const ok = confirm("Delete this auto loan payment and linked expense?");
      if (!ok) return;
      state.autoLoanPayments = state.autoLoanPayments.filter((entry) => entry.id !== id);
      if (item.expenseId) {
        state.transactions = state.transactions.filter((entry) => entry.id !== item.expenseId);
      }
      saveState();
      renderAll();
      renderAutoLoan();
    }
  });
}

if (selectors.studentLoanPaymentTable) {
  selectors.studentLoanPaymentTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const item = state.studentLoanPayments.find((entry) => entry.id === id);
    if (!item) return;

    if (action === "edit-student-payment") {
      selectors.studentLoanPaymentEditId.value = item.id;
      selectors.studentLoanPaymentAccount.value = item.accountId;
      selectors.studentLoanPaymentDatetime.value = item.datetime;
      selectors.studentLoanPaymentTotal.value = item.total;
      selectors.studentLoanPaymentPrincipal.value = item.principal || 0;
      selectors.studentLoanPaymentInterest.value = item.interest || 0;
      selectors.studentLoanPaymentExtra.value = item.extra || 0;
      selectors.studentLoanPaymentNote.value = item.note || "";
      selectors.studentLoanPaymentExcludeAccount.checked = Boolean(item.excludeFromAccounts);
      selectors.studentLoanPaymentSubmit.textContent = "Update Student Loan Payment";
    }

    if (action === "delete-student-payment") {
      const ok = confirm("Delete this student loan payment and linked expense?");
      if (!ok) return;
      state.studentLoanPayments = state.studentLoanPayments.filter((entry) => entry.id !== id);
      if (item.expenseId) {
        state.transactions = state.transactions.filter((entry) => entry.id !== item.expenseId);
      }
      saveState();
      renderAll();
      renderStudentLoan();
    }
  });
}

function saveScheduleOverride(date, row) {
  if (!state.mortgage) state.mortgage = {};
  if (!state.mortgage.scheduleOverrides) state.mortgage.scheduleOverrides = {};
  const completed = row.querySelector(`input[data-action="toggle-complete"][data-date="${date}"]`)?.checked || false;
  const extraPrincipal = Number(row.querySelector(`input[data-action="extra-principal"][data-date="${date}"]`)?.value || 0);
  const extraInterest = Number(row.querySelector(`input[data-action="extra-interest"][data-date="${date}"]`)?.value || 0);
  const extraEscrow = Number(row.querySelector(`input[data-action="extra-escrow"][data-date="${date}"]`)?.value || 0);
  state.mortgage.scheduleOverrides[date] = { completed, extraPrincipal, extraInterest, extraEscrow };
  state.mortgage.viewFromStart = true;
  if (selectors.mortgageStartFromLoan) {
    selectors.mortgageStartFromLoan.checked = true;
  }
  saveState();
  const projection = getMortgageProjectionInput();
  if (projection) {
    projection.scheduleOverrides = state.mortgage.scheduleOverrides;
    const schedule = calculateMortgageSchedule(projection);
    renderMortgage(schedule, projection);
  }
}

if (selectors.mortgageTable) {
  selectors.mortgageTable.addEventListener("change", (event) => {
    const input = event.target;
    if (!input || input.dataset.action !== "toggle-complete") return;
    const date = input.dataset.date;
    const row = input.closest("tr");
    if (!row) return;
    saveScheduleOverride(date, row);
  });

  selectors.mortgageTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.action !== "save-override") return;
    const date = button.dataset.date;
    const row = button.closest("tr");
    if (!row) return;
    saveScheduleOverride(date, row);
  });
}

if (selectors.creditPaymentTable) {
  selectors.creditPaymentTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const item = state.creditPayments.find((entry) => entry.id === id);
    if (!item) return;

    if (action === "edit-credit") {
      selectors.creditPaymentEditId.value = item.id;
      selectors.creditPaymentFrom.value = item.fromAccountId;
      selectors.creditPaymentTo.value = item.toAccountId;
      selectors.creditPaymentAmount.value = item.amount;
      setSelectValueWithFallback(selectors.creditPaymentCategory, item.category || "Credit Payment");
      selectors.creditPaymentSubCategory.value = item.subCategory || "";
      selectors.creditPaymentDatetime.value = item.datetime;
      selectors.creditPaymentEffective.value = item.effectiveDate;
      selectors.creditPaymentNote.value = item.note || "";
      selectors.creditPaymentSubmit.textContent = "Update Credit Payment";
    }

    if (action === "delete-credit") {
      const ok = confirm("Delete this credit payment?");
      if (!ok) return;
      state.creditPayments = state.creditPayments.filter((entry) => entry.id !== id);
      state.transactions = state.transactions.filter((entry) => entry.id !== item.expenseId && entry.id !== item.incomeId);
      saveState();
      renderAll();
    }
  });
}

if (selectors.transferTable) {
  selectors.transferTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const item = state.transfers.find((entry) => entry.id === id);
    if (!item) return;

    if (action === "edit-transfer") {
      selectors.transferEditId.value = item.id;
      selectors.transferFrom.value = item.fromAccountId;
      selectors.transferTo.value = item.toAccountId;
      selectors.transferAmount.value = item.amount;
      setSelectValueWithFallback(selectors.transferCategory, item.category || "Transfer");
      selectors.transferSubCategory.value = item.subCategory || "";
      selectors.transferDatetime.value = item.datetime;
      selectors.transferEffective.value = item.effectiveDate;
      selectors.transferNote.value = item.note || "";
      selectors.transferSubmit.textContent = "Update Transfer";
    }

    if (action === "delete-transfer") {
      const ok = confirm("Delete this transfer?");
      if (!ok) return;
      state.transfers = state.transfers.filter((entry) => entry.id !== id);
      state.transactions = state.transactions.filter((entry) => entry.id !== item.expenseId && entry.id !== item.incomeId);
      saveState();
      renderAll();
    }
  });
}
if (selectors.mortgageRateAdd) {
  selectors.mortgageRateAdd.addEventListener("click", () => {
    const date = selectors.mortgageRateDate.value;
    const rate = selectors.mortgageRateNew.value;
    if (!date || rate === "") {
      alert("Provide a rate change date and rate.");
      return;
    }
    if (selectors.mortgageRateType && selectors.mortgageRateType.value === "fixed") {
      alert("Switch to Variable rate to add rate changes.");
      return;
    }
    if (!state.mortgage) state.mortgage = { rateChanges: [] };
    if (!state.mortgage.rateChanges) state.mortgage.rateChanges = [];
    state.mortgage.rateChanges.push({ date, rate: Number(rate) });
    state.mortgage.rateChanges.sort((a, b) => new Date(a.date) - new Date(b.date));
    saveState();
    renderMortgageRateTable();
    selectors.mortgageRateDate.value = "";
    selectors.mortgageRateNew.value = "";
  });
}

if (selectors.mortgageRateTable) {
  selectors.mortgageRateTable.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    if (action !== "delete-rate") return;
    const index = Number(button.dataset.index);
    if (!state.mortgage || !state.mortgage.rateChanges) return;
    state.mortgage.rateChanges.splice(index, 1);
    saveState();
    renderMortgageRateTable();
  });
}

if (selectors.mortgageExport) {
  selectors.mortgageExport.addEventListener("click", exportMortgageSchedule);
}

if (selectors.mortgageExportSchedule) {
  selectors.mortgageExportSchedule.addEventListener("click", exportMortgageSchedule);
}

if (selectors.mortgageHoaEnabled) {
  selectors.mortgageHoaEnabled.addEventListener("change", updateMortgageOptionalFields);
}

if (selectors.mortgagePmiEnabled) {
  selectors.mortgagePmiEnabled.addEventListener("change", updateMortgageOptionalFields);
}

initPanelExpandToggles();
initTableSortControls();
initColumnDragAndDrop();
initColumnFilters();
initCategoryActionControls();
loadState();
initTrackerSectionNavigation();
setupDocumentCaptureHandlers();
loadOneDriveAuth();
initFinanceCategorySelects();
applyTheme(state.settings.theme || "sunrise");
populateFilterOptions();
resetForms();
runRecurringItems();
renderAll();
window.addEventListener("resize", syncFinanceFormHeights);

if (state.mortgage && selectors.mortgageForm) {
  selectors.mortgageLoan.value = state.mortgage.loanAmount || "";
  selectors.mortgageRate.value = state.mortgage.annualRate || "";
  if (selectors.mortgageRateType) selectors.mortgageRateType.value = state.mortgage.rateType || "fixed";
  selectors.mortgageTerm.value = state.mortgage.termYears || "";
  selectors.mortgageStart.value = state.mortgage.startDate || "";
  selectors.mortgageFrequency.value = state.mortgage.paymentFrequency || "monthly";
  selectors.mortgageExtra.value = state.mortgage.extraPrincipal || 0;
  selectors.mortgageBudget.value = state.mortgage.monthlyBudget || 0;
  selectors.mortgageReserve.value = state.mortgage.reserveMonths || 0;
  selectors.mortgageHoaEnabled.checked = Boolean(state.mortgage.hoaEnabled);
  selectors.mortgageHoa.value = state.mortgage.hoaAmount || 0;
  selectors.mortgageHoaFrequency.value = state.mortgage.hoaFrequency || 1;
  selectors.mortgageHoaStart.value = state.mortgage.hoaStart || "";
  selectors.mortgageHoaEnd.value = state.mortgage.hoaEnd || "";
  selectors.mortgagePmiEnabled.checked = Boolean(state.mortgage.pmiEnabled);
  selectors.mortgagePmi.value = state.mortgage.pmiMonthly || 0;
  selectors.mortgagePmiRate.value = state.mortgage.pmiRateAnnual || 0;
  selectors.mortgagePmiEnd.value = state.mortgage.pmiEnd || "";
  if (selectors.mortgageAutoAllocate) selectors.mortgageAutoAllocate.checked = state.mortgage.autoAllocate !== false;
  if (selectors.mortgagePerPaymentView) selectors.mortgagePerPaymentView.checked = state.mortgage.viewMode === "per-payment";
  if (selectors.mortgageEnableEdits) selectors.mortgageEnableEdits.checked = state.mortgage.enableEdits !== false;
  if (selectors.mortgageStartFromLoan) selectors.mortgageStartFromLoan.checked = Boolean(state.mortgage.viewFromStart);
  const projection = getMortgageProjectionInput();
  if (projection) {
    projection.viewMode = state.mortgage.viewMode;
    const schedule = calculateMortgageSchedule(projection);
    renderMortgage(schedule, projection);
  }
}
if (state.autoLoan && selectors.autoLoanForm) {
  populateAutoLoanForm();
  renderAutoLoan();
}
if (state.studentLoan && selectors.studentLoanForm) {
  populateStudentLoanForm();
  renderStudentLoan();
} else {
  updateStudentLoanPlanFields();
}
populateFinancialPlannerForms();

renderMortgageRateTable();
updateMortgageOptionalFields();
if (selectors.escrowSubmit) {
  renderEscrowItems();
  resetEscrowInputs();
}
renderCreditPayments();
renderTransfers();

if (selectors.storageStatus) {
  setStorageStatus(
    "Storage: Save/Load opens Files so you can choose iCloud Drive, OneDrive, or On My iPhone."
  );
}

// Service workers require https:// or localhost — skip registration in WKWebView (file://)
if (!isInWebView && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js");
}

// Handle return from OneDrive OAuth redirect (iOS / popup-blocked flow)
handleOneDriveRedirectReturn();

// Mobile "Tools & Settings" toggle
(function () {
  const toggle = document.getElementById("mobile-tools-toggle");
  const body = document.getElementById("mobile-tools-body");
  if (!toggle || !body) return;

  toggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // On desktop resize to mobile, keep state clean
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720 && body.classList.contains("open")) {
      body.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
})();

if (selectors.mortgageAutoAllocate) {
  selectors.mortgageAutoAllocate.addEventListener("change", () => {
    if (state.mortgage) {
      state.mortgage.autoAllocate = selectors.mortgageAutoAllocate.checked;
    }
    saveState();
  });
}

if (selectors.mortgagePerPaymentView) {
  selectors.mortgagePerPaymentView.addEventListener("change", () => {
    if (state.mortgage) {
      state.mortgage.viewMode = selectors.mortgagePerPaymentView.checked ? "per-payment" : "monthly";
      saveState();
      const projection = getMortgageProjectionInput();
      if (projection) {
        projection.viewMode = state.mortgage.viewMode;
        const schedule = calculateMortgageSchedule(projection);
        renderMortgage(schedule, projection);
      }
    }
  });
}

if (selectors.mortgageStartFromLoan) {
  selectors.mortgageStartFromLoan.addEventListener("change", () => {
    if (state.mortgage) {
      state.mortgage.viewFromStart = selectors.mortgageStartFromLoan.checked;
      saveState();
      const projection = getMortgageProjectionInput();
      if (projection) {
        const schedule = calculateMortgageSchedule(projection);
        renderMortgage(schedule, projection);
      }
    }
  });
}

if (selectors.mortgageRateType) {
  selectors.mortgageRateType.addEventListener("change", () => {
    if (!state.mortgage) state.mortgage = {};
    state.mortgage.rateType = selectors.mortgageRateType.value;
    saveState();
    renderMortgageRateTable();
    const projection = getMortgageProjectionInput();
    if (projection) {
      const schedule = calculateMortgageSchedule(projection);
      renderMortgage(schedule, projection);
    }
  });
}

if (selectors.mortgageEnableEdits) {
  selectors.mortgageEnableEdits.addEventListener("change", () => {
    if (state.mortgage) {
      state.mortgage.enableEdits = selectors.mortgageEnableEdits.checked;
    }
    saveState();
    renderMortgagePayments();
  });
}

if (selectors.autoLoanAutoAllocate) {
  selectors.autoLoanAutoAllocate.addEventListener("change", () => {
    if (state.autoLoan) {
      state.autoLoan.autoAllocate = selectors.autoLoanAutoAllocate.checked;
      saveState();
    }
  });
}

if (selectors.autoLoanEnableEdits) {
  selectors.autoLoanEnableEdits.addEventListener("change", () => {
    if (state.autoLoan) {
      state.autoLoan.enableEdits = selectors.autoLoanEnableEdits.checked;
      saveState();
    }
    renderAutoLoanPayments();
  });
}

if (selectors.expenseQuickFilterStudentLoan) {
  selectors.expenseQuickFilterStudentLoan.addEventListener("click", () => {
    applyExpenseCategoryQuickFilter("Student Loan Payment");
  });
}

if (selectors.studentLoanAutoAllocate) {
  selectors.studentLoanAutoAllocate.addEventListener("change", () => {
    if (state.studentLoan) {
      state.studentLoan.autoAllocate = selectors.studentLoanAutoAllocate.checked;
      saveState();
    }
  });
}

if (selectors.studentLoanEnableEdits) {
  selectors.studentLoanEnableEdits.addEventListener("change", () => {
    if (state.studentLoan) {
      state.studentLoan.enableEdits = selectors.studentLoanEnableEdits.checked;
      saveState();
    }
    renderStudentLoanPayments();
  });
}
