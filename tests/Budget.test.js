import test from 'node:test';
import assert from 'node:assert';
import Budget from '../src/models/Budget.js';

test('Budget should store a monthly spending limit', () => {
    const budget = new Budget();

    budget.setMonthlyLimit(2000);

    assert.strictEqual(budget.monthlyLimit, 2000);
});