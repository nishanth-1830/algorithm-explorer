// Approach 1: Brute Force (Exhaustive Search)
// Evaluates every subset (2^n combinations) recursively without early pruning.

window.KnapsackAlgorithms.bruteForce = function (items, capacity) {
  const start = performance.now();
  const n = items.length;
  let bestValue = 0;
  let bestWeight = 0;
  let bestItems = [];
  let combinationsChecked = 0;
  let recursiveCalls = 0;

  function explore(index, currentWeight, currentValue, chosen) {
    recursiveCalls++;

    // Base case: full subset built
    if (index === n) {
      combinationsChecked++;
      if (currentWeight <= capacity && currentValue > bestValue) {
        bestValue = currentValue;
        bestWeight = currentWeight;
        bestItems = [...chosen];
      }
      return;
    }

    // Branch 1: Exclude current item
    explore(index + 1, currentWeight, currentValue, chosen);

    // Branch 2: Include current item (validity checked only at leaf)
    chosen.push(items[index]);
    explore(
      index + 1,
      currentWeight + items[index].weight,
      currentValue + items[index].value,
      chosen
    );
    chosen.pop();
  }

  explore(0, 0, 0, []);
  const end = performance.now();

  return {
    key: "bruteForce",
    shortName: "Brute Force",
    name: "Brute Force (Exhaustive Search)",
    isOptimal: true,
    timeComplexity: "O(2^n)",
    spaceComplexity: "O(n)",
    complexityNote: "n = number of items",
    selectedItems: bestItems,
    totalValue: Number(bestValue.toFixed(4)),
    totalWeight: bestWeight,
    workCount: recursiveCalls,
    operationsLabel: `${combinationsChecked.toLocaleString()} subsets (${recursiveCalls.toLocaleString()} calls)`,
    runtimeMs: (end - start).toFixed(3),
    explanation: [
      "Start at index 0 with weight = 0 and value = 0.",
      "For each item, recursively branch into two choices: pack the item or skip the item.",
      "Continue exploring every branch down to the last item—even if the bag is already overweight.",
      "At each leaf (complete subset), check if total weight <= capacity.",
      "Keep whichever valid subset achieves the highest total value."
    ],
    trace: [
      `Checked all 2^${n} = ${combinationsChecked.toLocaleString()} subsets (${recursiveCalls.toLocaleString()} total recursive calls).`,
      `Optimal Selection: ${
        bestItems.length ? bestItems.map((i) => `${i.name} (${i.weight}kg, val ${i.value})`).join(", ") : "None fit"
      }`,
      `Total Value: ${Number(bestValue.toFixed(4))} | Total Weight: ${bestWeight}/${capacity} kg`
    ].join("\n")
  };
};