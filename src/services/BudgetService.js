import Budget from '../models/Budget.js';

export default class BudgetService {
    constructor() {
        this.budget = new Budget();
        this.totalIncome = 0;
        this.totalExpenses = 0;
    }

    validateAmount(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error("Amount must be a positive number.");
        }
    }

    addIncome(amount) {
        this.validateAmount(amount);
        this.totalIncome += amount;
    }

    addExpense(amount) {
        this.validateAmount(amount);
        this.totalExpenses += amount;
    }

    getTotalIncome() {
        return this.totalIncome;
    }

    getTotalExpenses() {
        return this.totalExpenses;
    }

    getRemainingBudget() {
        return this.budget.monthlyLimit - this.totalExpenses;
    }

    getRemainingFunds() {
        return this.totalIncome - this.totalExpenses;
    }
}