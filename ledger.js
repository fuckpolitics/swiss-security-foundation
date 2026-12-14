// One simulated case, in whole CHF. Activity rows are status observations,
// not three receipts to sum. A pending refund becomes a posted credit.
const caseFile = {
  payment: { time: "09:14", amount: 24000, id: "PAY-8041" },
  supplier: { time: "09:38", amount: 18000, id: "PAY-8041" },
  notice: { time: "10:05", amount: 6000, id: "RF-209", parent: "PAY-8041" },
  activity: [
    { time: "10:18", amount: 6000, id: "RF-290", posted: true },
    { time: "10:42", amount: 6000, id: "RF-209", posted: false },
    { time: "11:06", amount: 6000, id: "RF-209", posted: true },
  ],
};

function reconcileCase(entry, file = caseFile) {
  const { payment, supplier, notice } = file;
  const gap = payment.amount - supplier.amount;
  const linked = payment.id === supplier.id && payment.id === notice.parent;
  let result = "open";
  if (entry) {
    if (!linked || entry.id !== notice.id) result = "reference";
    else if (entry.amount !== gap || notice.amount !== gap) result = "amount";
    else result = entry.posted ? "matched" : "pending";
  }
  const returned = result === "matched" ? entry.amount : 0;
  return { gap, returned, unresolved: gap - returned, net: payment.amount - returned, result };
}

if (typeof module !== "undefined") module.exports = { caseFile, reconcileCase };
