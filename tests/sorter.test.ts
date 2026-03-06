import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { sort, isBulky } from '../src/sorter.ts';
import { STACKS } from '../src/types.ts';

describe('isBulky', () => {
    test('returns true for dimensions exceeding 150', () => {
        assert.equal(isBulky(200, 100, 50), true); // Width exceeds 150
        assert.equal(isBulky(100, 200, 50), true); // Height exceeds 150
        assert.equal(isBulky(50, 100, 200), true); // Length exceeds 150
    });

    test('returns true for volume exceeding 1,000,000', () => {
        assert.equal(isBulky(100, 100, 100), true);
    });

    test('returns false for dimensions and volume within non-bulky limits', () => {
        assert.equal(isBulky(50, 100, 100), false);
    });
});

describe('sort', () => {
    test('returns REJECTED for heavy and bulky items', () => {
        const result = sort({ width: 200, height: 200, length: 200, mass: 50 });
        assert.equal(result, STACKS.REJECTED);
    });

    test('returns SPECIAL for bulky non-heavy items', () => {
        const result = sort({ width: 200, height: 200, length: 200, mass: 10 });
        assert.equal(result, STACKS.SPECIAL);
    });

    test('returns SPECIAL for heavy non-bulky items', () => {
        const result = sort({ width: 10, height: 10, length: 10, mass: 50 });
        assert.equal(result, STACKS.SPECIAL);
    });

    test('returns STANDARD for non-heavy and non-bulky items', () => {
        const result = sort({ width: 10, height: 10, length: 10, mass: 10 });
        assert.equal(result, STACKS.STANDARD);
    });

    test('throws error for negative mass', () => {
        assert.throws(() => { sort({ width: 10, height: 10, length: 10, mass: -10 }) });
    });

    test('throws error for negative dimensions', () => {
        assert.throws(() => { sort({ width: -10, height: 10, length: 10, mass: 10 }) });
    });

    test('throws error if any input is missing', () => {
        //@ts-ignore
        assert.throws(() => sort(({ width: null, height: 10, length: 10, mass: 10 })));
        //@ts-ignore
        assert.throws(() => sort(({ width: 10, height: undefined, length: 10, mass: 10 })));
        //@ts-ignore
        assert.throws(() => sort(({ width: 10, height: 10, length: null, mass: 10 })));
        //@ts-ignore
        assert.throws(() => sort(({ width: 10, height: 10, length: 10, mass: undefined })));
    });
});