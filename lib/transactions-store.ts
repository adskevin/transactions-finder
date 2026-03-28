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

const sample: Transaction[] = [
  {
    transactionID: "TX_691",
    timeStamp: "2021-05-25T17:35:19.460Z",
    amount: 1060,
    type: "alpha",
    location: {
      name: "New York, New York",
      id: "L027145",
    },
    employee: {
      name: "Abram W Choi",
      id: "SED133",
      categoryCode: "red",
    },
  },
  {
    transactionID: "TX_702",
    timeStamp: "2021-05-26T09:12:00.000Z",
    amount: -2500,
    type: "beta",
    location: {
      name: "Lisboa",
      id: "L040001",
    },
    employee: {
      name: "Maria Silva",
      id: "SED200",
      categoryCode: "blue",
    },
  },
];

export async function listTransactions(): Promise<Transaction[]> {
  return [...sample];
}
