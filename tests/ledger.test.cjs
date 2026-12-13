const test = require("node:test");
const assert = require("node:assert/strict");
const { buildLedger } = require("../ledger.js");

for (let amount = 50; amount <= 950; amount += 50) {
  test("Conserves the opening balance at " + amount / 10 + "% allocation", () => {
    const snapshots = [
      [1000, 0, 0, 0],
      [0, 1000, 0, 0],
      [0, 1000 - amount, amount, 0],
      [0, 0, amount, 1000 - amount],
    ];
    snapshots.forEach((expected, stage) => {
      const { instructions, balances } = buildLedger(amount, stage);
      assert.deepEqual(balances, expected);
      assert.equal(instructions.length, stage);
      assert.equal(
        balances.reduce((x, y) => x + y, 0),
        1000,
      );
      const replay = [1000, 0, 0, 0];
      for (const [from, to, value] of instructions) {
        assert(value > 0 && value <= replay[from]);
        replay[from] -= value;
        replay[to] += value;
      }
      assert.deepEqual(replay, expected);
    });
  });
}
