export type TransactionLocation = {
  name: string;
  id: string;
};

export type TransactionEmployee = {
  name: string;
  id: string;
  categoryCode: string;
};

export type Transaction = {
  transactionID: string;
  timeStamp: string;
  amount: number;
  type: string;
  location: TransactionLocation;
  employee: TransactionEmployee;
};

export type EmployeeByAmount = {
  id: string;
  amount: number;
};

export type TransactionsDashboardMeta = {
  totalTransactions: number;
  totalYearTransactions: number;
  employeesByAmount: EmployeeByAmount[];
  totalTransactionsFromTopUser: number;
  totalOnlyAlphaTransactionsFromTopUser: number;
  totalAlphaAmount: number;
};

export type TransactionsDashboardPayload = {
  id: string;
  result: string[];
};

export type TransactionsDashboardData = {
  meta: TransactionsDashboardMeta;
  payload: TransactionsDashboardPayload;
};

export type SubmitTaskApiResponse = {
  data: string;
  raw: string;
};

export type TransactionsApiResponse = {
  data: TransactionsDashboardData;
};
