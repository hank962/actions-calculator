import test from 'node:test';
import assert from 'node:assert/strict';

import {
    add,
    subtract,
    multiply,
    divide
} from '../src/calculator.js';

test('adds positive numbers', () => {
    assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
    assert.equal(add(-2, -3), -5);
});

test('subtracts positive numbers', () => {
    assert.equal(subtract(5, 3), 2);
});

test('subtracts negative numbers', () => {
    assert.equal(subtract(-5, -3), -2);
});

test('multiplies numbers', () => {
    assert.equal(multiply(4, 3), 12);
});

test('divides numbers', () => {
    assert.equal(divide(10, 2), 5);
});

test('division by zero throws an error', () => {
    assert.throws(
        () => divide(10, 0),
        /Cannot divide by zero/
    );
});
