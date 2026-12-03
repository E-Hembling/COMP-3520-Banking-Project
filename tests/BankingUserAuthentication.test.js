import test from "node:test";

import {
    isValidPassword,
    hashPassword,
    verifyPassword
} from "../src/models/BankingUserAuthentication.js";
import * as assert from "node:assert/strict";
import bcrypt from "bcryptjs";



// Test cases for password length validation
test("Reject empty password.", () => {
    const password = "";

    assert.equal(isValidPassword(password), false);
});

test("Reject password shorter than 6 characters.", () => {
    const password = "Abcde";

    assert.equal(isValidPassword(password), false);
});

test("Accept password with exactly 6 characters.", () => {
    const password = "Abcdef";

    assert.equal(isValidPassword(password), true);
});

test("Accept password longer than 6 characters.", () => {
    const password = "Abcdefg";

    assert.equal(isValidPassword(password), true);
});



// Test cases for password hashing
test("Hash password successfully.", () => {
    const password = "John117";

    const passwordHash = hashPassword(password);

    assert.equal(verifyPassword(password, passwordHash), true);
});



// Test cases for password hash verification
test("Accept password that matches the expected hash.", () => {
    const password = "John117";

    const passwordHash = bcrypt.hashSync(password, 10);

    assert.equal(verifyPassword(password, passwordHash), true);
});

test("Reject password that does not match the expected hash.", () => {
    const password = "John117";

    const passwordHash = bcrypt.hashSync(password + "a", 10);


    assert.equal(verifyPassword(password, passwordHash), false);
});