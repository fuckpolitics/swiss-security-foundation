function buildLedger(forwarded, transferCount) {
  const rest = 1000 - forwarded,
    instructions = [
      [0, 1, 1000, "09:14"],
      [1, 2, forwarded, "09:21"],
      [1, 3, rest, "09:38"],
    ].slice(0, transferCount);
  const balances = [1000, 0, 0, 0];
  for (const [a, b, v] of instructions) {
    balances[a] -= v;
    balances[b] += v;
  }
  return { instructions, balances };
}

if (typeof module !== "undefined") module.exports = { buildLedger };
