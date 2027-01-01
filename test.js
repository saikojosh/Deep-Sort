'use strict';

const assert = require('assert');
const sort = require('./deepSort');

for (const empty of ['', null]) {
	const items = [{ title: 'b' }, { title: empty }, { title: 'a' }];
	assert.deepStrictEqual(sort(items, 'title').map(item => item.title), ['a', 'b', empty]);
	assert.deepStrictEqual(sort(items, 'title', 'desc').map(item => item.title), ['b', 'a', empty]);
}

const values = [{ n: null }, { n: 1 }, { n: 0 }, { n: '' }];
assert.deepStrictEqual(sort(values, 'n').map(item => item.n), [0, 1, null, '']);
assert.strictEqual(sort(values, 'n', 'asc', ({ propA, propB }) =>
	propA === '' ? -1 : (propB === '' ? 1 : 0))[0].n, '');
