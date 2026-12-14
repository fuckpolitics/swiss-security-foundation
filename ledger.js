// Keep arithmetic in integer centimes. Never round ambiguous inputs.
function centimes(raw) {
  const match = /^(\d{1,10})(?:[.,](\d{1,2}))?$/.exec(raw.trim());
  return match ? Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0")) : null;
}

function reconcileCase({ paid, kept, rows }) {
  const amounts = [paid, kept, ...rows.map(row => row.amount)].map(centimes);
  const invalid = amounts.findIndex(x => x === null);
  if (invalid >= 0) return { error: "format", invalid };
  const [total, retained, ...credits] = amounts;
  if (!total) return { error: "zero", invalid: 0 };
  if (retained > total) return { error: "retained", invalid: 1 };
  let posted = 0, pending = 0;
  credits.forEach((value,i) => {
    if (rows[i].posted) posted += value;
    else pending += value;
  });
  const expected = total - retained;
  const balance = expected - posted;
  return { total, retained, expected, posted, pending, balance, projected: balance - pending };
}
if (typeof module !== "undefined") module.exports = { centimes, reconcileCase };
