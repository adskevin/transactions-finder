import { Transaction } from "@/app/transactions/transactions-types";

export function fromYear(transactions: Transaction[], year: number) {
    const transactionsFromYear = transactions.filter((transaction) => {
        return isTransactionFromYear(transaction, year);
    })
    return transactionsFromYear;
}

export function isTransactionFromYear(transaction: Transaction, year: number) {
    const transactionDate = new Date(transaction.timeStamp);
    const isFromYear = transactionDate.getFullYear() === year;
    return isFromYear
}

export function isAlphaType(transaction: Transaction) {
    return transaction.type === 'alpha';
}

export function groupEmployeesByTotalAmountOrdered(transactions: Transaction[]) {
    const employeesAmounts = new Map();

    transactions.forEach((transaction: Transaction) => {
        const employeeId = transaction.employee.id
        const amount = transaction.amount
        const currentAmount = employeesAmounts.get(employeeId) ?? 0

        employeesAmounts.set(employeeId, currentAmount + amount);
    })
    const employeesAmountsOrdered = Array.from(employeesAmounts, ([key, value]) => ({
        id: key,
        amount: value
    })).sort((a, b) => b.amount - a.amount);

    return employeesAmountsOrdered;
}

export function getTransactionsFromUser(transactions: Transaction[], userId: string) {
    const transactionsFromUser = transactions.filter((transaction) => {
        return transaction.employee.id === userId;
    })

    return transactionsFromUser;
}

export function getTransactionsIdList(transactions: Transaction[]) {
    const transactionsIds: string[] = [];
    transactions.forEach((transaction) => {
        transactionsIds.push(transaction.transactionID)
    })

    return transactionsIds;
}

export function getTotalAlphaAmount(transactions: Transaction[]) {
    let amount = 0;
    transactions.forEach((transaction: Transaction) => {
        amount = amount + transaction.amount;
    })
    return amount;
}