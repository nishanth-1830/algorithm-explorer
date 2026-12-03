// Approach 3: Greedy Heuristic (Highest Value-to-Weight Ratio)
// Sorts items by efficiency (value / weight) and picks in one pass.

window.KnapsackAlgorithms.greedy = function (items, capacity) {
  const start = performance.now();
  const n = items.length;

  const sorted = items
    .map((item) => ({
      ...item,
      ratio: item.value / item.weight
    }))
    .sort((a, b) => b.ratio - a.ratio || b.value - a.value);

  let remainingCapacity = capacity;
  let totalValue = 0;
  let totalWeight = 0;
  const selectedItems = [];
  const rankedDecision = [];
  const traceLines = [];

  for (const item of sorted) {
    if (item.weight <= remainingCapacity) {
      selectedItems.push(item);
      remainingCapacity -= item.weight;
      totalWeight += item.weight;
      totalValue += item.value;
      rankedDecision.push({ ...item, decision: "PICKED" });
      traceLines.push(
        `[PICK] "${item.name}" | ratio: ${item.ratio.toFixed(2)} val/kg | wt: ${item.weight}kg -> left: ${remainingCapacity}kg`
      );
    } else {
      rankedDecision.push({ ...item, decision: "SKIPPED" });
      traceLines.push(
        `[SKIP] "${item.name}" | ratio: ${item.ratio.toFixed(2)} val/kg | wt: ${item.weight}kg > left: ${remainingCapacity}kg`
      );
    }
  }

  const end = performance.now();
  const approxOps = Math.max(1, Math.round(n * Math.log2(Math.max(2, n))) + n);

  return {
    key: "greedy",
    shortName: "Greedy",
    name: "Greedy Heuristic (Value/Weight Ratio)",
    isOptimal: false,
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    complexityNote: "Sorting dominates runtime",
    selectedItems,
    totalValue: Number(totalValue.toFixed(4)),
    totalWeight,
    workCount: approxOps,
    operationsLabel: `${n} items sorted & scanned once`,
    rankedDecision,
    runtimeMs: (end - start).toFixed(3),
    explanation: [
      "Compute the efficiency ratio (Value / Weight) for each item.",
      "Sort items in descending order of their efficiency ratio.",
      "Iterate through the sorted list in a single pass.",
      "Pack the item if its weight fits in the remaining capacity; otherwise skip it.",
      "Important: Because 0/1 items cannot be split into fractions, Greedy is a fast approximation and may miss the optimal combination."
    ],
    trace: traceLines.join("\n")
  };
};