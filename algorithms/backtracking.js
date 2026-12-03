// Approach 2: Backtracking with Feasibility & Upper-Bound Pruning
// Cuts off overweight branches and unpromising branches before reaching leaves.

window.KnapsackAlgorithms.backtracking = function (items, capacity) {
  const start = performance.now();
  const n = items.length;

  // Suffix sum of remaining values for upper-bound pruning
  const suffixSum = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    suffixSum[i] = suffixSum[i + 1] + items[i].value;
  }

  let bestValue = 0;
  let bestWeight = 0;
  let bestItems = [];
  let recursiveCalls = 0;
  let prunedOverweight = 0;
  let prunedBound = 0;
  const traceLines = [];

  function backtrack(index, currentWeight, currentValue, chosen) {
    recursiveCalls++;

    if (currentValue > bestValue) {
      bestValue = currentValue;
      bestWeight = currentWeight;
      bestItems = [...chosen];
    }

    if (index === n) {
      return;
    }

    // Upper-bound pruning: can remaining items beat bestValue?
    if (currentValue + suffixSum[index] <= bestValue) {
      prunedBound++;
      if (traceLines.length < 18) {
        traceLines.push(
          `[BOUND PRUNE] At "${items[index].name}": max possible ${(currentValue + suffixSum[index]).toFixed(1)} <= best ${bestValue.toFixed(1)}`
        );
      }
      return;
    }

    const item = items[index];

    // Branch 1: Include only if it fits (feasibility pruning)
    if (currentWeight + item.weight <= capacity) {
      chosen.push(item);
      backtrack(index + 1, currentWeight + item.weight, currentValue + item.value, chosen);
      chosen.pop();
    } else {
      prunedOverweight++;
      if (traceLines.length < 18) {
        traceLines.push(
          `[WEIGHT PRUNE] "${item.name}" (+${item.weight}kg) exceeds ${capacity}kg limit`
        );
      }
    }

    // Branch 2: Exclude item
    backtrack(index + 1, currentWeight, currentValue, chosen);
  }

  backtrack(0, 0, 0, []);
  const end = performance.now();

  if (traceLines.length === 0) {
    traceLines.push("All branches remained feasible; no pruning needed.");
  }

  return {
    key: "backtracking",
    shortName: "Backtracking",
    name: "Backtracking (Feasibility & Bound Pruning)",
    isOptimal: true,
    timeComplexity: "O(2^n) worst case",
    spaceComplexity: "O(n)",
    complexityNote: "Typically explores far fewer states than Brute Force",
    selectedItems: bestItems,
    totalValue: Number(bestValue.toFixed(4)),
    totalWeight: bestWeight,
    workCount: recursiveCalls,
    operationsLabel: `${recursiveCalls.toLocaleString()} calls (${prunedOverweight + prunedBound} pruned)`,
    prunedCount: prunedOverweight + prunedBound,
    runtimeMs: (end - start).toFixed(3),
    explanation: [
      "Precompute the sum of remaining item values from each index to the end.",
      "Explore the binary decision tree while tracking the best valid value found so far.",
      "Feasibility Pruning: If packing an item would exceed capacity, abandon that branch immediately.",
      "Bound Pruning: If current value + all remaining items' value cannot beat the best value found so far, stop early.",
      "Backtrack cleanly by removing the last chosen item and testing the alternative branch."
    ],
    trace: traceLines.join("\n")
  };
};