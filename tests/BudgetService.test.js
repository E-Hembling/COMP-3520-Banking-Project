import test from 'node:test';
import assert from 'node:assert';
import BudgetService from '../src/services/BudgetService.js';

test('Should start with zero income and expenses', () => {
    const service = new BudgetService();

    assert.strictEqual(service.getTotalIncome(), 0);
    assert.strictEqual(service.getTotalExpenses(), 0);
});

test('Should add income', () => {
    const service = new BudgetService();

    service.addIncome(2000);
    service.addIncome(500);

    assert.strictEqual(service.getTotalIncome(), 2500);
});

test('Should add expenses', () => {
    const service = new BudgetService();

    service.addExpense(100);
    service.addExpense(200);

    assert.strictEqual(service.getTotalExpenses(), 300);
});

test('Should calculate remaining budget', () => {
    const service = new BudgetService();

    service.budget.setMonthlyLimit(2000);
    service.addExpense(500);

    assert.strictEqual(service.getRemainingBudget(), 1500);
});

test('Should calculate remaining funds', () => {
    const service = new BudgetService();

    service.addIncome(2000);
    service.addExpense(500);

    assert.strictEqual(service.getRemainingFunds(), 1500);
});

test('Should reject invalid amounts', () => {
    const service = new BudgetService();
    const invalidAmounts = [-100, 0, "hello", Infinity, NaN];

    for (const amount of invalidAmounts) {
        assert.throws(() => {
            service.addIncome(amount);
        }, /positive number/);

        assert.throws(() => {
            service.addExpense(amount);
        }, /positive number/);
    }
});

test('Should allow expenses to exceed the budget', () => {
    const service = new BudgetService();

    service.budget.setMonthlyLimit(500);
    service.addExpense(600);

    assert.strictEqual(service.getRemainingBudget(), -100);
});