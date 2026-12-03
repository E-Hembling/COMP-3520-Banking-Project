export default class Budget {
    constructor() {
        this.monthlyLimit = 0;
    }

    setMonthlyLimit(amount) {
        this.monthlyLimit = amount;
    }
}

test('Budget should reject negative monthly limits', () => {
    const budget = new Budget();

    assert.throws(() => {
        budget.setMonthlyLimit(-100);
    });
});