// eslint-disable-next-line prefer-destructuring
const env = import.meta.env;

export default {
  operationListUrl: env.VITE_operationListUrl,
  provisionalOperationListUrl: env.VITE_provisionalOperationListUrl,
  projectListUrl: env.VITE_projectListUrl,
  categoryListUrl: env.VITE_categoryListUrl,
  makeBudgetStatusCsv: env.VITE_makeBudgetStatusCsvUrl,
  metricsUrl: env.VITE_metricsUrl,
};
