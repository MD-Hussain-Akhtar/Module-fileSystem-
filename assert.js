const assert = require('assert');

assert(2 + 2 === 4, "Math is wrong!");
assert.equal(2 + 2, 4, "Math is still wrong!");
assert.strictEqual(2 + 2, 5, "Math is still wrong!");