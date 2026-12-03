// Approach 4: Dynamic Programming (Bottom-Up Tabulation)
// Solves all subproblems dp[i][w] once and stores them in an (n+1) x (W+1) matrix.

window.KnapsackAlgorithms.dynamicProgramming = function (items, capacity) {
  const start = performance.now();
  const n = items.length;

  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));
  let cellCount = 0;

  for (let i = 1; i <= n; i++) {
    const item = items[i - 1];
    for (let w = 0; w <= capacity; w++) {
      cellCount++;
      if (item.weight <= w) {
        dp[i][w] = Math.max(dp[i - 1][w], item.value + dp[i - 1][w - item.weight]);
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  // Reconstruct packed items & record path cells for matrix visualization
  const selectedItems = [];
  const pathCells = new Set([`${n},${capacity}`]);
  let w = capacity;
  let totalWeight = 0;

  for (let i = n; i >= 1; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      const item = items[i - 1];
      selectedItems.push(item);
      w -= item.weight;
      totalWeight += item.weight;
    }
    pathCells.add(`${i - 1},${w}`);
  }

  selectedItems.reverse();
  const totalValue = dp[n][capacity];
  const end = performance.now();

  return {
    key: "dynamicProgramming",
    shortName: "Dynamic Prog.",
    name: "Dynamic Programming (Bottom-Up Table)",
    isOptimal: true,
    timeComplexity: "O(n * W)",
    spaceComplexity: "O(n * W)",
    complexityNote: "n = items, W = integer capacity",
    selectedItems,
    totalValue: Number(totalValue.toFixed(4)),
    totalWeight,
    workCount: Math.max(1, cellCount),
    operationsLabel: `${cellCount.toLocaleString()} DP cells (${n + 1} × ${capacity + 1})`,
    dpMatrix: capacity <= 25 && n <= 12 ? dp : null,
    pathCells,
    runtimeMs: (end - start).toFixed(3),
    explanation: [
      "Create a table dp[i][w] storing the maximum value using the first i items with capacity w.",
      "Initialize row 0 and column 0 to 0 (0 items or 0 capacity gives 0 value).",
      "For each item i and capacity w: if item fits (weight <= w), take max(skip: dp[i-1][w], pack: value + dp[i-1][w - weight]).",
      "The final optimal value is located at bottom-right cell dp[n][W].",
      "Trace backward from dp[n][W] to recover the exact items packed."
    ],
    trace: [
      `Constructed (${n + 1} × ${capacity + 1}) DP table = ${cellCount.toLocaleString()} cell evaluations.`,
      `Optimal Value at dp[${n}][${capacity}] = ${Number(totalValue.toFixed(4))}`,
      `Backtracked Items: ${
        selectedItems.length ? selectedItems.map((i) => `${i.name} (${i.weight}kg)`).join(" -> ") : "None fit"
      }`
    ].join("\n")
  };
};