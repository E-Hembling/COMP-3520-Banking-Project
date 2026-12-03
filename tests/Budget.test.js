import test from 'node:test';
import assert from 'node:assert';
import Budget from '../src/models/Budget.js';

test('Budget should store a monthly spending limit', () => {
    const budget = new Budget();

    budget.setMonthlyLimit(2000);

    assert.strictEqual(budget.monthlyLimit, 2000);
});

test('Budget should reject negative monthly limits', () => {
    const budget = new Budget();

    assert.throws(() => {
        budget.setMonthlyLimit(-100);
    });
});