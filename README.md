# Algorithm Explorer
 
An interactive web-based platform designed to help students understand and compare different algorithmic approaches through visual demonstrations and performance analysis.
 
- **Live site:** https://nishanth-1830.github.io/algorithm-explorer/
- **Source code:** https://github.com/nishanth-1830/algorithm-explorer
 
## About the Project
 
Algorithm Explorer makes learning algorithms easier by presenting different problem-solving techniques, their execution steps, and their performance.
 
The project focuses on the **0/1 Knapsack Problem** (Emergency Relief Cargo Packing), demonstrating how different algorithm design techniques solve the same problem.
 
### What is the problem?
A relief drone can carry only a fixed weight **W**. Each supply item has an indivisible weight and a priority value. Every item is either packed (1) or left behind (0). The goal is to pick the items with the highest total value without exceeding the capacity.
 
### Why it matters in real life
Disaster-relief logistics, airline cargo loading, cloud server placement and capital budgeting all need the most value out of a limited capacity.
 
### What the program computes
The best set of items to pack, total value, total weight packed, operations performed and runtime for each algorithm, and whether each answer is optimal.
 
## Algorithms Implemented
 
| # | Approach | Idea | Time | Space | Always optimal? |
|---|---|---|---|---|---|
| 1 | **Brute Force** | Explores all possible combinations to find the optimal solution | O(2^n) | O(n) | Yes |
| 2 | **Backtracking** | Uses feasibility and upper-bound pruning to reduce unnecessary exploration | O(2^n) worst case | O(n) | Yes |
| 3 | **Greedy Approach** | Selects items based on their value-to-weight ratio | O(n log n) | O(n) | No |
| 4 | **Dynamic Programming** | Uses previously calculated results to avoid repeated computations | O(n * W) | O(n * W) | Yes |
 
*n = number of items, W = capacity.*
 
## Features
 
* Interactive algorithm demonstrations.
* Comparison of different algorithmic approaches.
* Execution time and operation count analysis.
* Selected items, total weight, and total value.
* Step-by-step explanations and execution traces.
* Algorithm complexity information.
* Input form with validation and clear error messages.
* Presets: Disaster Relief, Greedy Trap, Dense (10 items).
* Dark and light theme.
 
## Input Rules
 
| Field | Rule |
|---|---|
| Capacity | Whole number, 1 to 500 kg |
| Item name | Must not be empty |
| Weight | Whole number, 1 to 500 kg |
| Value | Positive number |
| Number of items | 1 to 18 |
 
## Example: Greedy Trap (capacity 10 kg)
 
| Item | Weight | Value |
|---|---|---|
| Heavy Generator | 6 | 60 |
| Thermal Tent A | 5 | 45 |
| Thermal Tent B | 5 | 45 |
| First Aid Pack | 2 | 12 |
 
Greedy gives **72** (Generator + First Aid). Brute Force, Backtracking and Dynamic Programming give **90** (Tent A + Tent B). Greedy takes the best-ratio item first and never reconsiders, so it misses the better combination.
 
## Technologies Used
 
* HTML5
* CSS3
* JavaScript
 
## Project Structure
 
```
algorithm-explorer/
│
├── algorithms/
│   ├── bruteForce.js
│   ├── backtracking.js
│   ├── dynamicProgramming.js
│   └── greedy.js
│
├── app.js
├── index.html
├── style.css
└── README.md
```
 
## How to Run
 
1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in your browser, or use the VS Code Live Server extension.
4. Explore the available algorithms and compare their results.
 
## Learning Objectives
 
* Understand different algorithm design techniques.
* Compare algorithm efficiency and complexity.
* Learn how pruning improves search-based algorithms.
* Understand the practical applications of algorithm analysis.
 
## Contributors
 
| Name | PRN |
|---|---|
| Nishanth Reddy | PRN |
| Parimala | PRN |
| Manvitha | PRN |
| Sai Teja | PRN |
 
## Purpose
 
This project was developed as part of an academic learning activity to demonstrate algorithm design, implementation, and performance comparison.
 