const test = require("node:test");
const assert = require("node:assert/strict");
const { caseFile, reconcileCase } = require("../ledger.js");
for (const [i, reason] of ["reference","pending","matched"].entries()) {
  test(reason, () => {
    const state = reconcileCase(caseFile.activity[i]);
    assert.equal(state.result, reason);
    assert.equal(state.gap, 6000);
    assert.equal(state.returned, i === 2 ? 6000 : 0);
    assert.equal(state.net, 18000 + state.unresolved);
    assert.equal(state.returned + state.unresolved, 6000);
  });
}
test("No proof until a linked credit matches the amount", () => {
  const credit = caseFile.activity[2];
  assert.equal(reconcileCase().result, "open");
  assert.equal(reconcileCase({...credit, amount: 5000}).result, "amount");
  assert.equal(reconcileCase(credit, {...caseFile, notice: {...caseFile.notice, parent:"other"}}).result, "reference");
});
