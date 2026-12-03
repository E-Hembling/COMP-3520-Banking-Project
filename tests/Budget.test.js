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

test('Budget should reject negative category limits', () => {
    const budget = new Budget();

    assert.throws(() => {
        budget.setCategoryLimit("Groceries", -100);
    }, /non-negative/);
});

test('Budget should reject empty category names', () => {
    const budget = new Budget();

    assert.throws(() => {
        budget.setCategoryLimit("", 400);
    }, /Category name cannot be empty/);
});

test('Budget should return zero for an unknown category', () => {
    const budget = new Budget();

    assert.strictEqual(budget.getCategoryLimit("Groceries"), 0);
});

test('Budget should store a category limit', () => {
    const budget = new Budget();

    budget.setCategoryLimit("Groceries", 400);

    assert.strictEqual(budget.getCategoryLimit("Groceries"), 400);
});

test('Budget should update an existing category limit', () => {
    const budget = new Budget();

    budget.setCategoryLimit("Groceries", 400);
    budget.setCategoryLimit("Groceries", 500);

    assert.strictEqual(budget.getCategoryLimit("Groceries"), 500);
});

test('Budget should store multiple category limits', () => {
    const budget = new Budget();

    budget.setCategoryLimit("Groceries", 400);
    budget.setCategoryLimit("Transportation", 200);

    assert.deepStrictEqual(budget.getCategoryLimits(), {
        Groceries: 400,
        Transportation: 200
    });
});