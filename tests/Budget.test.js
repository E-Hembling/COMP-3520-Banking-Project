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

test('Budget should accept a zero monthly limit', () => {
    const budget = new Budget();

    budget.setMonthlyLimit(0);

    assert.strictEqual(budget.monthlyLimit, 0);
});

test('Budget should accept decimal monthly limits', () => {
    const budget = new Budget();

    budget.setMonthlyLimit(150.50);

    assert.strictEqual(budget.monthlyLimit, 150.50);
});

test('Budget should reject non-numeric monthly limits', () => {
    const budget = new Budget();

    assert.throws(() => {
        budget.setMonthlyLimit("hello");
    });
});

test('Budget should reject infinite monthly limits', () => {
    const budget = new Budget();

    assert.throws(() => {
        budget.setMonthlyLimit(Infinity);
    });
});