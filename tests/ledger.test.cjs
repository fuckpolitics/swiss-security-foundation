const test = require("node:test");
const assert = require("node:assert/strict");
const {centimes,reconcileCase} = require("../ledger.js");
test("centime precision and invalid values",()=>{
  assert.equal(centimes("12,01"),1201);
  for (const raw of ["-1","1.234","","1e3","1,250.00"]) assert.equal(centimes(raw),null);
});
test("split refunds and overpayments",()=>{
  const data = {paid:"100.10",kept:"20",rows:[{amount:"20.01",posted:true},{amount:"60.09",posted:false}]};
  assert.deepEqual(reconcileCase(data),{total:10010,retained:2000,expected:8010,posted:2001,pending:6009,balance:6009,projected:0});
  data.rows[1].posted=true;
  assert.equal(reconcileCase(data).balance,0);
  data.kept="21";
  assert.equal(reconcileCase(data).balance,-100);
  data.kept="101";
  assert.equal(reconcileCase(data).error,"retained");
});
