export default class Budget {
    constructor() {
        this.monthlyLimit = 0;
    }

    setMonthlyLimit(amount) {
        if (!Number.isFinite(amount) || amount < 0) {
            throw new Error("Budget must be a non-negative number.");
        }

        this.monthlyLimit = amount;
    }
}