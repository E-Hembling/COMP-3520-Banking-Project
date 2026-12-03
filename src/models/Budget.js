export default class Budget {
    constructor() {
        this.monthlyLimit = 0;
        this.categoryLimits = new Map();
    }

    validateAmount(amount) {
        if (!Number.isFinite(amount) || amount < 0) {
            throw new Error("Budget must be a non-negative number.");
        }
    }

    setMonthlyLimit(amount) {
        this.validateAmount(amount);
        this.monthlyLimit = amount;
    }

    setCategoryLimit(category, amount) {
        if (typeof category !== "string" || category.trim() === "") {
            throw new Error("Category name cannot be empty.");
        }

        this.validateAmount(amount);
        this.categoryLimits.set(category.trim(), amount);
    }

    getCategoryLimit(category) {
        return this.categoryLimits.get(category) ?? 0;
    }

    getCategoryLimits() {
        return Object.fromEntries(this.categoryLimits);
    }
}