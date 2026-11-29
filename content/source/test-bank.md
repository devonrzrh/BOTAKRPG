---
type: lesson
id: source-test-bank
title: Test bank
topic: algorithms
summary: 103 questions and explained answers
source: BOTAK_Stage3_Test_Bank_Interactive.pdf
---

[Open the Stage 3 interactive test bank](/BOTAK_Stage3_Test_Bank_Interactive.pdf)

Open-ended exercises are self-assessed. Use your book notes to keep your answers.

## A1

An algorithm must finish after a finite number of steps.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

Finiteness is a required property. Instructions that could run forever are not an algorithm.

</details>

## A2

An algorithm and a program are exactly the same thing.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

An algorithm is the step-by-step method. A program is one implementation of that method in a programming language; one algorithm can be written as many programs.

</details>

## A3

Pseudocode must follow the exact syntax of one programming language.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Pseudocode is programming-like but has no fixed syntax. It describes the steps without the rules of a particular language.

</details>

## A4

After the first pass of bubble sort (ascending order), the largest value is in the last position.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

Each comparison carries the larger value to the right, so the largest value "bubbles" to the end in pass 1.

</details>

## A5

Bubble sort with an early-exit check needs only one pass on a list that is already sorted.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

The first pass makes no swaps, so the swapped flag stays false and the algorithm stops (n − 1 comparisons).

</details>

## A6

In the worst case, bubble sort's running time grows as O(n log n).

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Its worst case is O(n²): up to n − 1 passes, each comparing up to n − 1 pairs.

</details>

## A7

After the first pass of selection sort (ascending order), the smallest value is in the first position.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

Pass 1 scans the whole list for the smallest value and swaps it into the first position.

</details>

## A8

Selection sort makes fewer comparisons on an already-sorted list than on a list in reverse order.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Selection sort always scans the whole unsorted part to find the smallest value, so it makes n(n − 1)/2 comparisons whatever the order: 15 for six items, sorted or not.

</details>

## A9

Insertion sort on an already-sorted list of n items makes only n − 1 comparisons.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

Each card after the first is compared once with its left neighbour, which is not bigger, so it stays where it is: n − 1 comparisons, O(n).

</details>

## A10

Insertion sort keeps a sorted part at the start of the list and inserts each next item into its correct place in that part.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

That is how it works: like sorting cards in your hand, each new card moves left past the bigger cards and drops into the gap.

</details>

## A11

Binary search works correctly on any list, whether it is sorted or not.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Binary search needs sorted data. Discarding half the list is only safe because the order tells us which half cannot contain the target.

</details>

## A12

An O(1) operation takes about the same time no matter how many items there are.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

O(1) means constant time: the work does not grow with n (e.g. reading an array item by its index).

</details>

## A13

If the work is T(n) = cn² for a fixed positive c, doubling the input size doubles the work.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Doubling the input quadruples the work in this model: T(2n) = c(2n)² = 4cn². The O(n²) upper bound by itself gives no doubling ratio.

</details>

## A14

BFS explores every cell one step away from the start before it explores any cell two steps away.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

BFS uses a queue, so it explores in order of distance: all of distance 1, then all of distance 2, and so on.

</details>

## A15

DFS always finds the route with the fewest steps.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

DFS follows one branch as deep as it can. The first route it finds may be long; BFS is the one that guarantees the fewest steps when every move costs the same.

</details>

## A16

Dijkstra's algorithm is an example of a greedy algorithm.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

Each round it settles the unsettled vertex with the smallest known total cost and never changes that choice. With no negative costs, this greedy choice is always safe.

</details>

## A17

A greedy algorithm always finds the best possible solution.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Greedy algorithms take the best-looking step each time, which can fail. With coins 1, 3 and 4, greedy change for 6 is 4 + 1 + 1 (3 coins), but 3 + 3 uses only 2.

</details>

## A18

Reading the item at index 2 of an array takes O(1) time.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

Array items are stored side by side, so the computer calculates the position and jumps straight to it.

</details>

## A19

In a singly linked list, you can jump directly to the 50th node without visiting the earlier nodes.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Nodes are found by following links from the head, so reaching the 50th node means passing through the 49 before it (O(n)).

</details>

## A20

A stack follows the first in, first out (FIFO) rule.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

A stack is last in, first out (LIFO): the most recently pushed item is popped first. A queue is FIFO.

</details>

## A21

BFS uses a queue to decide which location to explore next.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

The queue makes earlier-discovered (closer) locations come out first, which gives BFS its level-by-level order.

</details>

## A22

A recursive function can work correctly without a base case, as long as the input is small.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Without a base case the function never stops calling itself, whatever the input; the call stack grows until the program fails (in Python, a RecursionError). Every recursive function needs a base case.

</details>

## A23

A deque (double-ended queue) allows items to be added and removed at both ends.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

That is what "double-ended" means. Input-restricted and output-restricted deques limit one of the two operations to one end.

</details>

## A24

In a binary search tree, every value in a node's left subtree is smaller than that node's value.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

That is the BST rule: left subtree smaller, right subtree larger. It lets a search go left or right at each node.

</details>

## A25

In an undirected graph, an edge can only be followed in one direction.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Undirected edges work both ways, like a friendship: if Nicky is linked to Neil, Neil is linked to Nicky. Edges with one direction belong to a directed graph.

</details>

## A26

Inserting the keys 1, 3, 8, 10 into an empty binary search tree in that order produces a balanced tree.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Each new key is larger than all the others, so each becomes a right child: the tree is a chain of height 4, and searching it is as slow as a linked list (O(n)).

</details>

## A27

In a binary search tree, the successor of a key is the next larger key in sorted order.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

If the node has a right subtree, the successor is the smallest key there; otherwise it is the first ancestor reached from a left child.

</details>

## A28

In an artificial neuron, the bias is multiplied by one of the inputs before it is added.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Each input is multiplied by its weight; the bias is then added on its own. It shifts the result, like the b in y = mx + b.

</details>

## A29

A single neuron that draws one straight line can learn XOR.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

XOR's two 1s are on opposite corners, (0, 1) and (1, 0), and no single straight line separates them from (0, 0) and (1, 1). A hidden layer is needed.

</details>

## A30

A dense layer with 3 inputs and 4 neurons has 16 parameters.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

3 × 4 = 12 weights plus 4 biases = 16.

</details>

## A31

A stack of dense layers of the form Wx + b with no activation between them is equivalent to a single affine transformation.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

An affine transformation is a weighted sum plus a bias. Two layers combine as W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂), and the same reasoning applies to any number of layers.

</details>

## A32

A defect detector that is 98% accurate on bottles of which 2% are defective must be good at finding defects.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

A model that always answers "ok" is 98% accurate on this data and finds no defects at all. For rare events, check recall: the share of real defects that are found.

</details>

## A33

Before testing a forecasting model, the time series should be shuffled randomly and then split into training and test sets.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Time series must be split by time: train on the past and test on the future. Shuffling lets the model learn from days that come after the test days, so the results look better than real use.

</details>

## A34

For continuous demand, actual demand should be at or below a well-calibrated P90 forecast about 90% of the time.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

P90 is the 90th percentile. With continuous demand, a calibrated P90 has about 90% coverage. With unit counts, ties at the forecast can put coverage above 90%.

</details>

## A35

A positive forecast bias means the forecasts are, on average, too low.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Bias = average of (forecast − actual). A positive bias means the forecasts are too high on average; a negative bias means too low.

</details>

## A36

In online learning, the model updates as labelled examples become available, often one at a time.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

Labels can arrive after predictions. The model can score the saved prediction when its label arrives and then update. Update frequency and replay depend on the system.

</details>

## A37

Collaborative filtering needs a description of each item's content, such as its genre, to make recommendations.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

Collaborative filtering uses only the pattern of ratings or clicks across users. Content-based filtering is the method that uses item features.

</details>

## A38

In reinforcement learning, the agent is told the correct action for each state.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**False**

The agent only receives rewards, often only at the end. It must discover good actions by trial and error. Being told the correct answer is supervised learning.

</details>

## A39

With a discount factor of γ = 0, the agent cares only about the immediate reward.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

Later rewards are multiplied by γ, γ², …, which are all 0. A γ close to 1 makes the agent far-sighted.

</details>

## A40

A training loss far lower than the validation loss is a sign of overfitting.

A. True\
B. False

<details><summary>Answer and explanation</summary>

**True**

The model fits the training data much better than new data, so it has memorised details instead of learning the general pattern.

</details>

## B1

Which of the following is not a required property of an algorithm?

A. It produces an output.\
B. Its steps are precise and unambiguous.\
C. It is written in Python.\
D. It finishes after a finite number of steps.

<details><summary>Answer and explanation</summary>

**It is written in Python.**

An algorithm can be written in any form (steps, pseudocode, flowchart) or any language. A, B and D are required properties: output, definiteness and finiteness.

</details>

## B2

In a flowchart, which shape is used for a yes/no decision such as "Is score > highest?"

A. Oval\
B. Rectangle\
C. Diamond\
D. Parallelogram

<details><summary>Answer and explanation</summary>

**Diamond**

Diamond = decision. Oval = start/end, rectangle = process step, parallelogram = input/output.

</details>

## B3

Bubble sort (ascending) is applied to [5, 1, 4]. What is the list after the first pass?

A. [1, 5, 4]\
B. [1, 4, 5]\
C. [5, 4, 1]\
D. [4, 1, 5]

<details><summary>Answer and explanation</summary>

**[1, 4, 5]**

5 > 1, swap → [1, 5, 4]; 5 > 4, swap → [1, 4, 5]. Option A is the list after only the first comparison.

</details>

## B4

Ascending bubble sort with early exit and shrinking passes runs on the sorted list [4, 9, 12, 18, 27, 31, 42]. How many comparisons between values does it make?

A. 0\
B. 6\
C. 5\
D. 21

<details><summary>Answer and explanation</summary>

**6**

The first pass compares six adjacent pairs and makes no swaps, so the algorithm stops. A counts swaps, C misses one pair, and D counts all shrinking passes without early exit.

</details>

## B5

Selection sort (ascending) is applied to [4, 3, 1, 2]. What is the list after the first pass?

A. [1, 3, 4, 2]\
B. [3, 1, 2, 4]\
C. [1, 2, 3, 4]\
D. [1, 4, 3, 2]

<details><summary>Answer and explanation</summary>

**[1, 3, 4, 2]**

Pass 1 finds the smallest value, 1, and swaps it with the first card, 4: [1, 3, 4, 2]. Option B is one pass of bubble sort, option C is the fully sorted list, and option D shifts the others instead of swapping.

</details>

## B6

Insertion sort is working on [40, 72, 85, 29]. The first three cards are already in order. How many comparisons does it make to insert 29?

A. 1\
B. 3\
C. 4\
D. 6

<details><summary>Answer and explanation</summary>

**3**

29 is compared with 85, 72 and 40. Each is bigger, so each shifts right and 29 reaches the front: 3 comparisons, 3 shifts.

</details>

## B7

Binary search looks for 14 in [2, 4, 6, 8, 10, 12, 14, 16], always checking the lower middle when there is an even number of items. Which values does it check, in order?

A. 2, 4, 6, 8, 10, 12, 14\
B. 10, 14\
C. 8, 14\
D. 8, 12, 14

<details><summary>Answer and explanation</summary>

**8, 12, 14**

Middle of 8 items = 8 (14 is larger, keep 10–16); middle = 12 (keep 14–16); middle = 14, found. Option A is linear search.

</details>

## B8

A sorted list has 1,024 items. How many times can binary search halve the range before only one item is left?

A. 10\
B. 32\
C. 512\
D. 1,024

<details><summary>Answer and explanation</summary>

**10**

1,024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1 is 10 halvings, because 2¹⁰ = 1,024.

</details>

## B9

Which growth rate means the most work for very large n?

A. O(1)\
B. O(log n)\
C. O(n)\
D. O(n²)

<details><summary>Answer and explanation</summary>

**O(n²)**

For large n: 1 < log n < n < n². For n = 1,000,000, n² is a trillion.

</details>

## B10

Which operation takes Θ(n) time in the worst case for n items? Assume the stack has spare capacity and the queue uses a circular array.

A. Reading an array item by its index\
B. Linear search in an unsorted list\
C. Pushing onto a stack\
D. Dequeuing the front item of a queue

<details><summary>Answer and explanation</summary>

**Linear search in an unsorted list**

Linear search may check all n items. Direct indexing, a push with spare capacity, and removing the front item by advancing a circular-array index each take constant time.

</details>

## B11

BFS starts at cell S in a maze where every move costs one step. It labels S with 0 and each newly discovered cell with its predecessor’s label plus one. What does a cell’s label mean?

A. The order in which DFS visited it\
B. The number of walls next to it\
C. Its row number\
D. Its number of steps from S along a shortest route

<details><summary>Answer and explanation</summary>

**Its number of steps from S along a shortest route**

BFS discovers cells in order of distance from S. A cell’s label is the number of moves on a shortest route from S to that cell.

</details>

## B12

A tree has root A; A's children are B and C; B's children are D and E; C's child is F. Visiting left neighbours first, which is a BFS order from A?

A. A, B, D, E, C, F\
B. A, B, C, D, E, F\
C. A, C, F, B, E, D\
D. D, E, B, F, C, A

<details><summary>Answer and explanation</summary>

**A, B, C, D, E, F**

BFS goes level by level: A (distance 0), B and C (distance 1), then D, E, F (distance 2). Option A is the DFS order.

</details>

## B13

A tree has root A. A’s children are B and C, B’s children are D and E, and C’s child is F. Visit the left child first. Which is a DFS order from A?

A. A, B, C, D, E, F\
B. A, C, B, F, E, D\
C. F, E, D, C, B, A\
D. A, B, D, E, C, F

<details><summary>Answer and explanation</summary>

**A, B, D, E, C, F**

DFS goes as deep as possible first: A → B → D, back to B → E, back to A → C → F.

</details>

## B14

Dijkstra's algorithm runs on an undirected graph with edges S–A (2), A–G (11), S–B (3), B–C (4) and C–G (3). What is the cheapest cost from S to G?

A. 13\
B. 7\
C. 10\
D. 3

<details><summary>Answer and explanation</summary>

**10**

Settle S (0): A = 2, B = 3. Settle A (2): G = 13. Settle B (3): C = 7. Settle C (7): G improves to 10. The cheapest route is S → B → C → G, costing 10. A is the fewer-edge route via A, B is the distance to C, and D is the last edge alone.

</details>

## B15

Botak-Bot has unlimited coins of 1, 4 and 5 and must make 8. The greedy rule takes the largest coin that fits the remainder. How many coins does greedy use, and what is the minimum number of coins?

A. Greedy: 2. Minimum: 2.\
B. Greedy: 4. Minimum: 2.\
C. Greedy: 4. Minimum: 4.\
D. Greedy: 3. Minimum: 2.

<details><summary>Answer and explanation</summary>

**Greedy: 4. Minimum: 2.**

Greedy starts with 5 and needs three 1s to cover the remaining 3, so it uses four coins. Two 4s make 8, and no single coin makes 8. A assumes greedy starts with 4, C treats greedy as optimal, and D uses too few coins for the remaining 3.

</details>

## B16

A program reads items by their position very often and almost never inserts items in the middle. Which structure fits best?

A. Array\
B. Singly linked list\
C. Stack\
D. Queue

<details><summary>Answer and explanation</summary>

**Array**

Arrays give O(1) access by index. Linked lists need O(n) to reach a position, and stacks and queues only give access at their ends.

</details>

## B17

Which statement about a singly linked list is correct?

A. Each node stores a value and a link to the next node.\
B. Its nodes must be stored next to each other in memory.\
C. Reaching the k-th node takes O(1) time.\
D. It cannot grow after it is created.

<details><summary>Answer and explanation</summary>

**Each node stores a value and a link to the next node.**

That is the definition of a node. Nodes can be anywhere in memory (B false), reaching the k-th node takes O(n) (C false), and lists grow easily by adding nodes (D false).

</details>

## B18

The array [72, 85, 91] has room for one more item. What is the array after inserting 80 at index 1?

A. [80, 72, 85, 91]\
B. [72, 85, 80, 91]\
C. [72, 80, 91, 85]\
D. [72, 80, 85, 91]

<details><summary>Answer and explanation</summary>

**[72, 80, 85, 91]**

Index 1 is the second position. 85 and 91 each shift one place right to make room, keeping their order.

</details>

## B19

Start with an empty stack. Do: push A, push B, pop, push C, push D, pop. Which item is on top now?

A. A\
B. B\
C. C\
D. D

<details><summary>Answer and explanation</summary>

**C**

[A] → [A, B] → pop B → [A] → [A, C] → [A, C, D] → pop D → [A, C]. The top is C.

</details>

## B20

Start with an empty FIFO queue. Do: enqueue 17, enqueue 23, enqueue 41, dequeue, enqueue 58, dequeue, enqueue 64, dequeue. Which value is at the front now?

A. 41\
B. 23\
C. 58\
D. 64

<details><summary>Answer and explanation</summary>

**58**

The three dequeues remove 17, 23 and 41, leaving [58, 64] from front to back. A misses the last removal, B misses the last two removals, and D reads the rear.

</details>

## B21

Select all that apply. Which are typical uses of a stack?

A. Undo history in an editor\
B. Checking that brackets match\
C. Serving print jobs in the order they arrive\
D. Keeping track of function calls

<details><summary>Answer and explanation</summary>

**Undo history in an editor; Checking that brackets match; Keeping track of function calls**

Undo, bracket matching and function calls all need the most recent item first (LIFO). Print jobs in arrival order need a queue (FIFO).

</details>

## B22

factorial(n) returns 1 when n == 1, and otherwise returns n × factorial(n − 1). When factorial(3) runs, which call finishes (returns) first?

A. factorial(3)\
B. factorial(2)\
C. factorial(1)\
D. They all finish at the same time

<details><summary>Answer and explanation</summary>

**factorial(1)**

factorial(3) waits for factorial(2), which waits for factorial(1). The base case factorial(1) is the last call pushed onto the call stack and the first to return (LIFO); then factorial(2) returns 2, then factorial(3) returns 6.

</details>

## B23

Which describes an input-restricted deque?

A. Items are added at one end only, but can be removed from both ends.\
B. Items can be added at both ends, but are removed from one end only.\
C. Items are removed in order of priority.\
D. Items can only be added when the deque is empty.

<details><summary>Answer and explanation</summary>

**Items are added at one end only, but can be removed from both ends.**

Input (adding) is restricted to one end; removing is allowed at both ends. Option B describes an output-restricted deque, and option C a priority queue.

</details>

## B24

In a friendship network, Nicky is linked to Darren and Neil, Neil is linked to Glen, and Darren is linked to Glen. Using BFS from Nicky, how many edges are on the shortest route to Glen?

A. 1\
B. 3\
C. 2\
D. 4

<details><summary>Answer and explanation</summary>

**2**

Distance 1: Darren and Neil. Distance 2: Glen (Nicky → Neil → Glen or Nicky → Darren → Glen). Nicky and Glen are not linked directly, so 1 is wrong.

</details>

## B25

A binary search tree has root 8, left child 3 (whose left child is 1) and right child 10. Where is 5 inserted?

A. Right child of 3\
B. Left child of 1\
C. Left child of 10\
D. It becomes the new root

<details><summary>Answer and explanation</summary>

**Right child of 3**

5 < 8, go left to 3; 5 > 3, go right; that spot is empty, so 5 becomes the right child of 3.

</details>

## B26

A BST has root 8 with children 3 and 10; 3 has left child 1 and right child 6, and 6 has right child 7. If 3 is deleted using its successor, which key takes its place?

A. 1\
B. 6\
C. 7\
D. 8

<details><summary>Answer and explanation</summary>

**6**

3 has two children, so it is replaced by its successor, the smallest key in its right subtree: 6. Then 7 moves up into the old place of 6. Inorder afterwards: 1, 6, 7, 8, 10.

</details>

## B27

In the adjacency matrix of the friendship network (Nicky–Darren, Nicky–Neil, Darren–Glen, Neil–Glen), what is in the cell for row Nicky, column Glen?

A. 1\
B. 2\
C. 0\
D. Darren, Neil

<details><summary>Answer and explanation</summary>

**0**

0, because there is no edge between Nicky and Glen. They are two edges apart, but a matrix cell only records a direct edge. Option D is what an adjacency list stores for Nicky.

</details>

## B28

A ReLU neuron has inputs [1, 3], weights [0.5, −0.5] and bias 0.2. What is its output?

A. 0\
B. −0.8\
C. 0.8\
D. 2.2

<details><summary>Answer and explanation</summary>

**0**

z = 0.5 × 1 − 0.5 × 3 + 0.2 = −0.8. ReLU turns negative values into 0, so the output is 0. Option B forgets the activation.

</details>

## B29

How many parameters (weights and biases) does a dense layer with 4 inputs and 2 neurons have?

A. 8\
B. 6\
C. 12\
D. 10

<details><summary>Answer and explanation</summary>

**10**

4 × 2 = 8 weights plus 2 biases = 10. Option A forgets the biases.

</details>

## B30

A weight is 0.5, its gradient is 2 and the learning rate is 0.1. What is the weight after one gradient-descent step?

A. 0.7\
B. 0.3\
C. 0.48\
D. 0.2

<details><summary>Answer and explanation</summary>

**0.3**

new w = w − learning rate × gradient = 0.5 − 0.1 × 2 = 0.3. A positive gradient means increasing w would raise the loss, so w goes down. Option A moves in the wrong direction.

</details>

## B31

A network must decide which of 10 digits (0–9) is in an image. Which output activation fits best?

A. Sigmoid\
B. Softmax\
C. Linear (no activation)\
D. Softplus

<details><summary>Answer and explanation</summary>

**Softmax**

Softmax turns the 10 scores into probabilities that add up to 1, for choosing one class out of many. Sigmoid suits one yes/no output, linear suits any number, and softplus suits a number that must be above 0.

</details>

## B32

Why is ReLU usually preferred to sigmoid in the hidden layers of a deep network?

A. ReLU always outputs values between 0 and 1.\
B. ReLU makes the network linear, which is easier to train.\
C. ReLU's slope is 1 for positive inputs, so the learning signal shrinks less across many layers.\
D. ReLU never outputs 0.

<details><summary>Answer and explanation</summary>

**ReLU's slope is 1 for positive inputs, so the learning signal shrinks less across many layers.**

Sigmoid's slope is at most 0.25, so multiplying it across many layers makes the gradient vanish. ReLU is not bounded above (A false), is non-linear (B false), and outputs 0 for negative inputs (D false).

</details>

## B33

Select all that apply. Which situations suit a neural network well?

A. Recognising objects in thousands of labelled photos\
B. Converting speech to text\
C. Adding up a short list of prices exactly\
D. Predicting from 10 rows of data when every decision must be fully explained

<details><summary>Answer and explanation</summary>

**Recognising objects in thousands of labelled photos; Converting speech to text**

Neural networks shine with lots of data and messy inputs such as images and audio. Exact arithmetic needs a simple rule, and a tiny dataset that must be fully explained suits a simpler model.

</details>

## B34

Actual sales are [10, 20, 30] and the forecasts are [12, 18, 33]. What is the mean absolute error (MAE)?

A. 1\
B. 7\
C. 2.33\
D. 0.33

<details><summary>Answer and explanation</summary>

**2.33**

The errors (forecast − actual) are +2, −2 and +3; their absolute values add up to 7, and 7 / 3 ≈ 2.33. Option A is the bias (average signed error), and option B is the total before dividing.

</details>

## B35

Running out of a cake loses 4 in profit, and each leftover cake wastes 1. Using the newsvendor rule, which quantile of the demand forecast should the shop stock to?

A. P80\
B. P20\
C. P50\
D. P100

<details><summary>Answer and explanation</summary>

**P80**

Stock to shortage cost ÷ (shortage cost + leftover cost) = 4 / (4 + 1) = 0.8, the P80. This quantile level is above P50, the median, because shortages cost more than leftovers.

</details>

## B36

A P90 (τ = 0.9) forecast is 110 and the actual value is 100. What is the pinball loss?

A. 9\
B. 10\
C. 0\
D. 1

<details><summary>Answer and explanation</summary>

**1**

The forecast is too high by 10, so the loss is (1 − 0.9) × 10 = 1. If it had been too low by 10, the loss would be 0.9 × 10 = 9 (option A).

</details>

## B37

The mean of 5 values is 6. A sixth value, 12, arrives. What is the new mean, updated without storing the old values?

A. 9\
B. 7\
C. 6.5\
D. 12

<details><summary>Answer and explanation</summary>

**7**

new mean = old mean + (new value − old mean) / n = 6 + (12 − 6) / 6 = 7. Check: (5 × 6 + 12) / 6 = 42 / 6 = 7. Option A averages only the old mean and the new value.

</details>

## B38

A recommender shows 5 films. 2 of them are relevant to the user, who has 4 relevant films in total. What are Precision@5 and Recall@5?

A. 0.5 and 0.4\
B. 0.4 and 0.4\
C. 0.5 and 0.5\
D. 0.4 and 0.5

<details><summary>Answer and explanation</summary>

**0.4 and 0.5**

Precision@5 = relevant shown / shown = 2 / 5 = 0.4. Recall@5 = relevant shown / all relevant = 2 / 4 = 0.5. Option A swaps them.

</details>

## B39

Two users rate three films on a 0–5 scale where 0 is an observed rating. A = [3, 4, 0] and B = [4, 3, 0]. What is their cosine similarity?

A. 0.96\
B. 1\
C. 0.5\
D. 0

<details><summary>Answer and explanation</summary>

**0.96**

Use all three ratings. The dot product is 24 and each vector has length 5, giving 24 / 25 = 0.96. The result is close to 1 because the vectors point in similar directions, but their first two ratings differ.

</details>

## B40

Q-learning: Q(s, a) = 0.5, α = 0.2, γ = 0.9 and reward r = 1. The next state is nonterminal and its best Q-value is 1. What is the new Q(s, a)?

A. 1.9\
B. 0.38\
C. 1.4\
D. 0.78

<details><summary>Answer and explanation</summary>

**0.78**

For this nonterminal transition, the target is r + γ × max Q(s′, a′) = 1 + 0.9 × 1 = 1.9. The update is 0.5 + 0.2 × (1.9 − 0.5) = 0.78. Option A gives only the target. A terminal transition would use the immediate reward alone.

</details>

## B41

An agent uses the ε-greedy rule with ε = 0.1. What does it do?

A. It always takes the action with the highest Q-value.\
B. It takes a random action about 90% of the time.\
C. It stops training when its reward falls below 0.1.\
D. It takes a random action about 10% of the time and the best-known action otherwise.

<details><summary>Answer and explanation</summary>

**It takes a random action about 10% of the time and the best-known action otherwise.**

With probability ε = 0.1 it explores (acts randomly); otherwise it exploits the best-known action. Option A would never explore, and option B swaps exploring and exploiting.

</details>

## B42

On a balanced two-class task, cross-entropy plateaus near 0.90 on both the training and validation sets. On the same splits, a reference model reaches 0.55 on both. Which diagnosis is most consistent with this pattern?

A. Underfitting\
B. Overfitting\
C. A perfect fit\
D. The test set was used for tuning

<details><summary>Answer and explanation</summary>

**Underfitting**

Both losses are high relative to the reference and neither split is fitted well, which suggests underfitting. Check model capacity, input quality, or optimisation. A much lower training loss than validation loss would be stronger evidence of overfitting.

</details>

## B43

Read the Python function below. What is total just before return, and what Boolean does the function return for prices = [6, 2, 3] and budget = 10?

```python
def fits(prices, budget):
    total = 0
    for price in prices:
        total += price
    return total <= budget
```

A. Total 8; True\
B. Total 11; False\
C. Total 11; True\
D. Total 3; True

<details><summary>Answer and explanation</summary>

**Total 11; False**

The loop adds all three prices, giving 6 + 2 + 3 = 11. The function returns False because 11 ≤ 10 is false. A stops early, C reverses the Boolean, and D keeps only the last price.

</details>

## B44

A model slides the same filter [−1, 1] across [1, 4, 3, 6], moving one position at a time with no padding. At each position, it multiplies and adds the two values in the window. Which architecture and output match this operation?

A. Recurrent network; [3, −1, 3]\
B. CNN; [−3, 1, −3]\
C. Dense network; [3, −1, 3]\
D. CNN; [3, −1, 3]

<details><summary>Answer and explanation</summary>

**CNN; [3, −1, 3]**

A CNN can share the same filter weights across positions. The three responses are −1 + 4 = 3, −4 + 3 = −1 and −3 + 6 = 3. B reverses the signs. A recurrent network carries a state between steps. An ordinary dense layer does not share a filter across windows.

</details>

## B45

An old receipt for three units points to released price snapshot v1, which priced the product at 12 per unit. The current released v2 price is 9. Which snapshot and total reproduce the receipt, and what is the total for a new purchase of three units?

A. Use v1: old 36, new 27\
B. Use v2: old 27, new 27\
C. Use v1: old 27, new 36\
D. Use v1: old 36, new 36

<details><summary>Answer and explanation</summary>

**Use v1: old 36, new 27**

Use the product ID and effective purchase date to find the applicable record. The receipt’s released version ID pins the price used, even if a newer draft exists. The old total is 3 × 12 = 36 from v1; a new purchase is 3 × 9 = 27 from released v2. B overwrites history, C swaps the prices, and D applies the old price to the new purchase.

</details>

## B46

Actual demand over five days is [31, 34, 38, 42, 48]. One model issues the same nominal 80% interval [30, 43] each day. Another issues [33, 49] each day. Endpoints count as covered. Which claim about observed coverage and width (upper minus lower bound) is correct?

A. The first covers 5/5, the second 4/5. Widths are 13 and 16.\
B. Both cover 4/5. The second is narrower, with width 13.\
C. Both cover 4/5. The first is narrower, with width 13.\
D. Both cover 4/5. Their widths are equal.

<details><summary>Answer and explanation</summary>

**Both cover 4/5. The first is narrower, with width 13.**

The first misses 48 above its upper bound and has width 43 − 30 = 13. The second misses 31 below its lower bound and has width 49 − 33 = 16. A counts 48 as covered, B swaps the widths, and D confuses coverage with width. Five days give limited evidence about long-run calibration.

</details>

## C1

Run ascending bubble sort with early exit and shrinking passes on [9, 3, 7, 2, 5] and [2, 3, 5, 7, 9]. Show the list, number of value comparisons, and number of swaps after every pass. Give both totals. Explain why the first swap-free pass stops the run and how the best-case and worst-case comparison counts grow with the input size.

<details><summary>Answer and explanation</summary>

List [9, 3, 7, 2, 5]. Pass 1: 4 comparisons, 4 swaps → [3, 7, 2, 5, 9]. Pass 2: 3 comparisons, 2 swaps → [3, 2, 5, 7, 9]. Pass 3: 2 comparisons, 1 swap → [2, 3, 5, 7, 9]. Pass 4: 1 comparison, 0 swaps, so the sort stops. Totals: 10 comparisons, 7 swaps.

List [2, 3, 5, 7, 9]. Pass 1: 4 comparisons, 0 swaps, so the sort stops at once. Totals: 4 comparisons, 0 swaps.

Stopping condition: after any pass that makes no swaps, every neighbouring pair is in order, so the list is sorted and later passes can be skipped. With shrinking passes the sort also ends after n − 1 passes.

Sorted input needs only one pass of n − 1 comparisons (best case, O(n)). In the worst case (reverse order) no pass is swap-free until the end, giving n(n − 1)/2 comparisons, which grows as O(n²); that is why bubble sort is described as O(n²).

Marking note: Accept any clear trace. Require both per-pass traces, the totals 10 comparisons/7 swaps and 4 comparisons/0 swaps, the swap-free stopping rule, and why the comparison count grows linearly in the best case and quadratically in the worst case.

</details>

## C2

Run ascending selection sort and insertion sort on [8, 3, 6, 2, 5]. Show the list, comparisons, and swaps or shifts after each pass, and give the totals. Count only value comparisons. Count only swaps between different positions and count shifts of existing items separately from the final insertion. Then explain which method you would use to place a new score appended to an already sorted leaderboard, and why.

<details><summary>Answer and explanation</summary>

Selection sort (comparisons, swaps per pass): pass 1 picks 2 → [2, 3, 6, 8, 5] (4, 1); pass 2 picks 3, already in place → unchanged (3, 0); pass 3 picks 5 → [2, 3, 5, 8, 6] (2, 1); pass 4 picks 6 → [2, 3, 5, 6, 8] (1, 1). Totals: 10 comparisons, 3 swaps.

Insertion sort (comparisons, shifts per step): insert 3 → [3, 8, 6, 2, 5] (1, 1); insert 6 → [3, 6, 8, 2, 5] (2, 1); insert 2 → [2, 3, 6, 8, 5] (3, 3); insert 5 → [2, 3, 5, 6, 8] (3, 2). Totals: 9 comparisons, 7 shifts.

Selection sort always scans the whole unsorted part, so it makes n(n − 1)/2 comparisons on any list. Insertion sort stops moving a value when it meets one that is not bigger: n − 1 comparisons on a sorted list, n(n − 1)/2 in reverse order.

Leaderboard: use the insertion step on the appended score. Move it left past the larger scores, shifting them one place. The earlier scores already form a sorted prefix, so there is no need to run selection sort or reprocess that prefix.

Marking note: Full credit needs correct per-pass states and the totals 10 comparisons/3 swaps and 9 comparisons/7 shifts, plus a choice justified by the starting order.

</details>

## C3

A school database has 1,000,000 student IDs. Explain why binary search needs at most about 20 checks while linear search may need 1,000,000. Then describe one situation in which you would still choose linear search, and justify your choice.

<details><summary>Answer and explanation</summary>

Binary search halves the remaining range at every check; 2²⁰ = 1,048,576 ≥ 1,000,000, so about 20 halvings leave one item. This is O(log n).

Linear search checks items one by one; if the ID is last or missing it checks all 1,000,000 (O(n)).

Binary search requires sorted data. Valid reasons to choose linear search: the data is unsorted and will only be searched once (sorting first would cost more than one linear search); the list is very small; items are added constantly in no order.

Strong answers mention that the speed advantage grows as n grows.

Marking note: Any reasonable situation is acceptable if it is justified by sortedness, list size, or how often the list is searched.

</details>

## C4

(a) Explain how a queue makes BFS explore in waves of increasing distance. (b) Explain how replacing the queue with a stack changes the order, using the tree A → B, C; B → D, E; C → F, or the guide’s maze. (c) A different undirected graph has unit-cost edges S–A, A–T, T–G, S–B and B–G. R is isolated. Give a shortest route from S to G and show G’s BFS predecessor. Explain when to mark a node discovered. Then give a shortest walk from S that visits A and B before ending at G. Revisits are allowed. Could the walk also visit R? Explain.

<details><summary>Answer and explanation</summary>

Queue = FIFO: locations are explored in the order they were discovered. All distance-1 locations are discovered before any distance-2 locations, so they come out of the queue first; this creates the waves.

With a stack (LIFO), the most recently discovered location is explored next, so the search dives down one branch before returning. This is depth-first search.

Tree example: queue gives A, B, C, D, E, F; stack-based DFS (left first) gives A, B, D, E, C, F.

Consequence: with a stack the first route found to the goal is not guaranteed to be the shortest.

(c) S → B → G takes two moves; BFS records B as G’s predecessor. Mark a node when enqueuing it to prevent duplicate entries and keep its first, shortest-route predecessor. S → A → S → B → G visits A and B in four moves. No three-move walk can visit both: it would need edges S–A–B–G or S–B–A–G, and A–B is absent. R is unreachable.

Marking note: For (a)–(b), accept either example if the answer links FIFO and LIFO to order. For (c), require a predecessor, a discovery rule, and a justification for the walk and R.

</details>

## C5

An undirected graph has edges S–A (3), A–G (12), S–B (4), B–C (2) and C–G (3). (a) Which route does BFS find from S to G, and what does it cost? (b) Trace Dijkstra's algorithm round by round (the totals after each round) and give the cheapest route. (c) A "greedy walker" takes the cheapest edge to a vertex it has not visited yet, and stops if there is none: which route does it take, and what does it cost? (d) Explain why only Dijkstra's algorithm is guaranteed to find the cheapest route. (e) The road C–G closes. How do the three answers change?

<details><summary>Answer and explanation</summary>

(a) BFS counts edges: S → A → G has 2 edges (the fewest) and costs 3 + 12 = 15.

(b) In the order S, A, B, C, G, the tentative distances after settling each vertex are: S: [0, 3, 4, ∞, ∞]; A: [0, 3, 4, ∞, 15]; B: [0, 3, 4, 6, 15]; C: [0, 3, 4, 6, 9]; G: [0, 3, 4, 6, 9]. The cheapest route S → B → C → G costs 9.

(c) From S the cheapest edge to an unvisited vertex is S–A (3); from A the only unvisited neighbour is G (12): S → A → G, cost 15, the same route as BFS.

(d) The walker and BFS never compare total costs from the start. Dijkstra settles the vertex with the smallest total; with no negative costs, no later route can make a settled vertex cheaper.

(e) Without C–G the only way to G is through A: BFS, the walker and Dijkstra all give S → A → G, cost 15. (Dijkstra now reaches C at 6 but C leads nowhere.)

Marking note: Full credit needs every part: the BFS route and cost, Dijkstra’s tentative distances by round and cheapest route, the greedy walk and cost, the nonnegative-edge guarantee and the result for all three methods after C–G closes. Accept any clear table or list.

</details>

## C6

A music app has two features: (1) a leaderboard where the app constantly reads "the song at position k"; (2) a playlist editor where users often insert songs in the middle of the current list. Choose a data structure for each feature and justify each choice using the cost of the important operations. Mention one disadvantage of each choice.

<details><summary>Answer and explanation</summary>

Leaderboard → array: access by index is O(1). Disadvantage: inserting or deleting in the middle requires shifting items, O(n).

Playlist → linked list (doubly linked is also acceptable): inserting after a known song only changes links, O(1) once the position is known. Disadvantage: reaching position k takes O(n), and each node needs extra memory for its link(s).

Strong answers note that the best structure depends on which operation is most frequent, and may mention that finding the insertion point in a list can still take O(n).

Marking note: Other justified answers are acceptable (e.g. a dynamic array for a short playlist) if the reasoning uses operation costs correctly.

</details>

## C7

Start with the binary search tree with root 8, left child 3 (whose left child is 1) and right child 10. Insert 6, then 9, then 14, explaining each decision. Draw the final tree and write its inorder traversal. Then explain why searching a BST is usually faster than checking every value, and what goes wrong if the same seven values are inserted in increasing order.

<details><summary>Answer and explanation</summary>

6: 6 < 8 go left to 3; 6 > 3 go right; empty, so 6 becomes the right child of 3. 9: 9 > 8 go right to 10; 9 < 10 go left; empty, so 9 becomes the left child of 10. 14: 14 > 8, 14 > 10, so 14 becomes the right child of 10.

Inorder traversal (left, node, right): 1, 3, 6, 8, 9, 10, 14, which is sorted order.

Each comparison sends the search left or right, so it skips a whole subtree. Searching for 9 visits only 8, 10 and 9 (3 nodes) instead of up to 7 values in a list.

Inserting 1, 3, 6, 8, 9, 10, 14 in increasing order makes every value a right child, so the tree becomes a chain like a linked list; searching for 14 then visits all 7 nodes (O(n)). Self-balancing trees such as AVL trees prevent this.

Marking note: Full credit needs all three insertions placed correctly with reasons, the correct inorder traversal, and the chain problem explained.

</details>

## C8

A neuron predicts ŷ = w × x + b with w = 0.5, b = 0, x = 2, target y = 3 and loss L = (ŷ − y)². (a) Calculate the initial prediction and loss. (b) Use the gradient 2(ŷ − y) × x and learning rate 0.1 to update w only. Keep b = 0. (c) Recalculate the prediction and loss. (d) Explain the forward pass, loss, backward pass and update. How many optimiser updates make one epoch over 24 examples if you use batches of 6 and update after each batch? (e) In a hidden-layer example, h₁ = ReLU(2w + 0.1), h₂ = 0.6 and ŷ = 0.5h₁ + 0.25h₂. Use w = 0.2, y = 1, learning rate 0.1 and the same squared-error loss. Freeze everything except w. Find the initial prediction, trace the gradient back to w, and give the updated w, prediction and loss.

<details><summary>Answer and explanation</summary>

(a) ŷ = 0.5 × 2 + 0 = 1; L = (1 − 3)² = 4.

(b) gradient = 2 × (1 − 3) × 2 = −8. new w = 0.5 − 0.1 × (−8) = 1.3. The negative gradient means increasing w lowers the loss.

(c) ŷ = 1.3 × 2 = 2.6; L = (2.6 − 3)² = 0.16, much lower than 4.

(d) Forward pass: make a prediction. Loss: measure how wrong it is. Backward pass (backpropagation): find how each weight affects the loss. Update: move each weight a small step against its gradient; the learning rate sets the step size.

An epoch is one pass through all the training examples. Each batch triggers one optimiser update, so 24 examples in batches of 6 give four updates per epoch.

(e) The preactivation is 0.5, so h₁ = 0.5 and ReLU’s derivative is 1. The prediction is 0.5 × 0.5 + 0.25 × 0.6 = 0.40. The gradient is 2(0.40 − 1) × 0.5 × 1 × 2 = −1.2. New w = 0.2 − 0.1(−1.2) = 0.32; h₁ becomes 0.74, prediction is 0.52, and loss is (0.52 − 1)² = 0.2304.

Marking note: Require the fixed-bias calculation, the four training steps, the distinction between an epoch and an update, and the chain rule through the active ReLU in (e).

</details>

## C9

Botak-Bot builds a network with 10 hidden layers of the form Wx + b, with no hidden activations, followed by a sigmoid output. (a) Explain why thresholding its output at 0.5 can give only an affine decision boundary. (b) After adding sigmoid to every hidden layer, the early layers barely learn. Explain how sigmoid’s maximum slope of 0.25 can contribute. (c) Suggest two fixes. (d) Choose output activations for a house price, spam or not spam, one of five animal species, and a forecast standard deviation.

<details><summary>Answer and explanation</summary>

(a) Affine layers compose to one affine transformation: W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂). The final sigmoid is nonlinear and monotonic. Its output crosses 0.5 when its affine input crosses zero, giving a straight boundary in two dimensions (a hyperplane in higher dimensions).

(b) Backpropagation multiplies activation derivatives and other factors, including the weights. Ten sigmoid derivatives contribute a product at most 0.25¹⁰ ≈ 9.5 × 10⁻⁷ along a path. This estimates the overall shrinkage along that path when the other factors are near one.

(c) Any two of: ReLU in hidden layers; residual connections; good weight initialisation; normalisation.

(d) House price: linear. Spam: sigmoid. 5 species: softmax. Standard deviation: softplus (must be above 0).

Marking note: Accept an example instead of algebra for (a). Require the threshold argument, the conditional gradient explanation, two plausible fixes and four suitable output activations.

</details>

## C10

A bakery sells croissants. Mon–Fri sales in Week 1: 30, 25, 28, 27, 40. Week 2: 32, 26, 29, 28, 42. Week 3 actuals: 31, 27, 31, 29, 45. (a) Use the previous week’s sales on the matching weekdays to forecast Week 3. Calculate errors (forecast − actual), MAE, WAPE and bias. (b) Explain why this is a useful baseline and why a test split should follow time. (c) For a single day, a croissant costs 1 and sells for 3. Unsold croissants have no salvage value and unmet sales are lost. Which demand quantile should the bakery stock to? How does its level compare with P50, and can both quantiles give the same stock count? (d) At the end of Week 2, which number can the baseline use to forecast next Monday and which number is available only for scoring? If all 34 pastries sell and there is no restock, what can you infer about demand? Explain why forecast methods should use the same cutoff and horizon.

<details><summary>Answer and explanation</summary>

(a) Forecast = week 2: 32, 26, 29, 28, 42. Errors: +1, −1, −2, −1, −3. MAE = 8 / 5 = 1.6. WAPE = 8 / 163 ≈ 4.9%. Bias = −6 / 5 = −1.2 (slightly too low).

(b) Sales repeat a weekly pattern (Friday highest, Tuesday lowest), which the seasonal naive forecast copies. A new model is only worth using if it beats this simple baseline. The split must follow time (train on the past, test on the future); shuffling leaks future information and makes test scores look too good.

(c) Shortage cost = 3 − 1 = 2 in lost margin. Leftover cost = 1. The stocking quantile level is 2 / (2 + 1) = 2/3, about P67, above P50 (the median). With integer demand, P67 and P50 can still give the same stock count.

(d) Week 2 Monday’s 32 is available at the cutoff; Week 3 Monday’s 31 is observed afterward and used to score the forecast. Selling all 34 means demand was at least 34, because additional buyers could not purchase any. The same cutoff and horizon give both methods the same information and prediction task.

Marking note: Look for the forecast and metrics, the baseline and time split rationale, the cost-based quantile and discrete-demand distinction, and the timing and stockout explanations.

</details>

## C11

(a) Users A = [3, 4, 0], B = [4, 3, 0] and C = [0, 0, 5] rate three videos on a 0–5 scale. Each zero is an observed rating. Calculate A’s cosine similarity with B and with C, and explain whose ratings should count most. (b) Name the problem faced by a new user with no history and give two responses. (c) After a holiday, errors remain higher over several batches. Name one possible change, explain how online updates and a sliding window could help, and say what evidence you would check before concluding that drift occurred. (d) Explain one recommendation feedback-loop risk. (e) For ŷ = wx, start with w = 0.5. Predict Monday with x = 4 and Tuesday with x = 2. Monday’s y = 3 arrives Wednesday. Record both predictions, score Monday using L = (ŷ − y)² and update w at learning rate 0.05. Assume no other updates. Explain the timing of prediction, scoring and updating.

<details><summary>Answer and explanation</summary>

(a) All zero ratings are observed. A · B = 24 and both lengths are 5, giving cosine 0.96. A · C = 0 and both lengths are nonzero, giving cosine 0. B’s ratings carry more weight because B is more similar to A.

(b) Cold start. Use content features (category, length), popular videos, a short questionnaire, or show a mix of videos and learn quickly from clicks.

(c) Sustained error after a change in viewing habits can suggest concept drift. Check several comparable time windows for a persistent pattern and rule out data-quality changes or a temporary holiday effect. Online updates can learn from new labels, and a recent sliding window gives current behaviour more influence.

(d) Users only click what they are shown, so the system shows more of the same: a filter bubble. Mixing in some new items (exploration) helps.

(e) The recorded predictions are Monday 2 and Tuesday 1. When Monday’s label arrives Wednesday, score the saved prediction: (2 − 3)² = 1. Its gradient at w = 0.5 is 2(2 − 3) × 4 = −8, so w becomes 0.5 − 0.05(−8) = 0.9. This update affects future predictions; Monday’s and Tuesday’s recorded predictions stay as issued.

Marking note: Require both cosine values, two valid cold-start responses, evidence and responses for possible drift, a feedback-loop risk and the delayed-label trace. Accept other justified strategies.

</details>

## C12

A robot starts at cell 0 and moves right through cells 1 and 2 to terminal cell 3. It receives +1 on entering cell 3 and 0 otherwise. Q(s, right) starts at 0 for every nonterminal cell. Use α = 1 and γ = 0.8. Update immediately after each move in forward order. For a nonterminal move use reward + γ × Q(next, right); for a terminal move use its immediate reward. (a) Give the three Q-values after episodes 1, 2 and 3. (b) Explain why value moves back one cell per episode. (c) Explain why a real agent needs exploration and why reward design matters.

<details><summary>Answer and explanation</summary>

(a) Episode 1: Q(2) = 0 + 1 × (1 − 0) = 1; Q(0) and Q(1) stay 0. Episode 2: Q(1) = 0.8 × 1 = 0.8; Q(2) = 1. Episode 3: Q(0) = 0.8 × 0.8 = 0.64; Q(1) = 0.8; Q(2) = 1.

(b) Each update looks only one step ahead, using the current Q of the next cell. A cell gains value only after the cell after it has some value, so the reward's value moves back one cell per episode, shrinking by γ each step.

(c) Here the robot was forced to move right. A real agent does not know which action is good, so it must sometimes try actions at random (explore) to discover rewards; ε-greedy acts randomly with probability ε and otherwise takes the best-known action.

Reward design: agents exploit loopholes, e.g. a boat-racing agent that circles to collect bonus points instead of finishing the race.

Marking note: Require the nine values from forward updates, the immediate-reward target on entering cell 3, and explanations of propagation, exploration and reward design.

</details>

## C13

For each run, give evidence, a plausible diagnosis and a check you would make before prescribing a fix. (1) Checkpoints 1–3 have training losses [0.15, 0.10, 0.06] and validation losses [0.42, 0.31, 0.46]. Which checkpoint do you keep? (2) Training and validation loss both plateau near 0.90. A reference model scores 0.72 on the same validation split and loss metric. (3) Loss becomes NaN at step 12. Which input, activation or gradient would you inspect first? (4) A four-class classifier starts with cross-entropy 3.6; a uniform prediction would give ln 4 ≈ 1.39. What would you inspect about labels and scores or probabilities for the true class? Finally, distinguish the roles of the training, validation and held-out test sets.

<details><summary>Answer and explanation</summary>

(1) Choose checkpoint 2 because its validation loss is lowest (0.31). The later validation increase to 0.46 while training improves suggests overfitting. Check that checkpoints used the same validation data and evaluation procedure. Reserve the held-out test set for final evaluation after choices are settled.

(2) Both losses plateau near 0.90 and the reference reaches 0.72 on the same validation task. Underfitting or an input or optimisation problem is plausible. Check whether the model can fit a small clean training subset and whether it receives the expected inputs.

(3) Inspect step 12’s inputs for missing or non-finite values and trace the first non-finite activation, loss or gradient. Plausible causes include invalid data, an unstable update or an undefined operation such as log(0).

(4) The initial loss of 3.6 exceeds the uniform baseline of 1.39. The model may assign very low probabilities to some true classes. Verify the label encoding and inspect the true-class scores or probabilities on a batch. Also check that the loss receives the expected logits or probabilities.

Training set: fits the weights. Validation set: chooses settings and checkpoints. Test set: used once at the end for an honest estimate; tuning on it makes the score too optimistic.

Marking note: Each case needs evidence, a diagnosis and a next check. Accept other reasonable checks. Full credit also needs the roles of the three sets.

</details>

## C14

Three distinct items have costs [2, 3, 4] and values [3, 5, 6]. Your budget is 5 and each item can be taken at most once. Define a dynamic programming state, give the zero-item and zero-budget cases, and explain the skip/take rule. Give the final row for budgets 0 through 5 and trace back to the chosen items.

<details><summary>Answer and explanation</summary>

Let best(i, b) be the maximum value using the first i items with budget b. With zero items or budget zero, the value is 0.

Skip item i for best(i − 1, b). If it fits, compare this with its value plus best(i − 1, b − cost of i). Both choices use row i − 1, which prevents reuse.

The final row is [0, 0, 3, 5, 6, 8]. At budget 5 skip item 3, take item 2 (leaving budget 2), and take item 1. Their cost is 5 and value is 8.

Marking note: Require the state, both base cases, the skip/take rule, the final row and reconstruction. Accept an equivalent table or recurrence.

</details>

## C15

A shop starts Day 1 with 4 units. Demand is 2 on Day 1 and 5 on Day 2. After Day 1 it orders 3 units if ending stock is 2 or less and no order is pending. No order is pending at the start, and there are no other deliveries. Compare the order arriving before Day 2 sales with it arriving after Day 2 sales. Unmet demand is lost. Trace stock, arrivals, sales, lost sales and end-of-day stock, and explain the difference.

<details><summary>Answer and explanation</summary>

Day 1 in both cases: start with 4, receive 0, sell 2, lose 0 sales, end with 2 and order 3.

On time: Day 2 starts with 2 and receives 3 before sales. It sells 5, loses 0 sales and ends at 0.

Delayed: Day 2 starts with 2 and sells 2. The other 3 sales are lost. The order arrives after sales, so Day 2 ends with 3. Stock received after sales cannot satisfy demand already lost.

Marking note: Require a trace for both delivery timings. Accept tables or a clearly labelled narrative.

</details>

## C16

Two units are needed on Day 2. Units cost 5 on Day 1 and 8 on Day 2. Holding a unit overnight costs 1, and at most one unit can be held. There is no starting stock. Give the Day 2 cost for each state (0 or 1 unit already held). Work backward to find the cheapest purchasing plan. Explain how planning with known prices and transitions differs from learning Q-values through corridor experience.

<details><summary>Answer and explanation</summary>

Holding 0 units on Day 2 means buying 2 for 16. Holding 1 means buying 1 for 8.

Buy none early for total 16. Buy one early for 5, hold it for 1, then buy the other on Day 2 for 8. The optimal total is 14.

Backward planning uses the known costs and transitions to compare future states. Q-learning estimates action values from experienced transitions and rewards.

Marking note: Require both Day 2 costs, the comparison of both Day 1 decisions and the planning-versus-learning explanation.

</details>

## C17

Before a cutoff date, Bakery A bought from Mill B and Bakery D bought from Mill E. A model will score a possible link from A to E. Explain what information it may use and how an audited list of links formed after the cutoff would test its predictions. Give one verification step before acting on a high score and one reason performance could change in a different supply chain.

<details><summary>Answer and explanation</summary>

Build features using the pre-cutoff graph and any supplier attributes available then. Exclude later purchases and later attributes from scoring.

Freeze the predictions at the cutoff and compare ranked candidates with audited later outcomes. Use the audited outcomes for evaluation and treat unresolved links as unknown unless verified.

Before acting, check an invoice, contract or direct supplier confirmation. Performance may change if purchasing patterns, supplier coverage or reporting practices differ.

Marking note: Require the timing distinction, an evaluation method, a practical verification step and a plausible reason performance may change.

</details>

## Optional final mission practice

Two shops charge 14 and 12 for the same grocery basket. Travel costs are 1 and 4 respectively. The budget is 15. Which option fits, what data structure would you use to store the shop inputs, and what prediction could change the decision?

<details><summary>Answer and explanation</summary>

The first shop totals 14 + 1 = 15 and fits. The second totals 12 + 4 = 16.

A list of records with a shop ID, basket price and travel cost works. A prediction of travel cost, a price change or stock availability could change which option fits.

Marking note: Accept another suitable structure and any prediction that could change the decision.

</details>

```question
type: question
id: bank-a1
title: Test bank A1
lesson: source-alg-01
format: choice
prompt: An algorithm must finish after a finite number of steps.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: Finiteness is a required property. Instructions that could run
  forever are not an algorithm.
```

```question
type: question
id: bank-a2
title: Test bank A2
lesson: source-alg-01
format: choice
prompt: An algorithm and a program are exactly the same thing.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: An algorithm is the step-by-step method. A program is one
  implementation of that method in a programming language; one algorithm can be
  written as many programs.
```

```question
type: question
id: bank-a3
title: Test bank A3
lesson: source-alg-01
format: choice
prompt: Pseudocode must follow the exact syntax of one programming language.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: Pseudocode is programming-like but has no fixed syntax. It
  describes the steps without the rules of a particular language.
```

```question
type: question
id: bank-a4
title: Test bank A4
lesson: source-alg-02
format: choice
prompt: After the first pass of bubble sort (ascending order), the largest value
  is in the last position.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: Each comparison carries the larger value to the right, so the
  largest value "bubbles" to the end in pass 1.
```

```question
type: question
id: bank-a5
title: Test bank A5
lesson: source-alg-02
format: choice
prompt: Bubble sort with an early-exit check needs only one pass on a list that
  is already sorted.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: The first pass makes no swaps, so the swapped flag stays false and
  the algorithm stops (n − 1 comparisons).
```

```question
type: question
id: bank-a6
title: Test bank A6
lesson: source-alg-02
format: choice
prompt: In the worst case, bubble sort's running time grows as O(n log n).
options:
  - "True"
  - "False"
answer:
  - 1
explanation: "Its worst case is O(n²): up to n − 1 passes, each comparing up to
  n − 1 pairs."
```

```question
type: question
id: bank-a7
title: Test bank A7
lesson: source-alg-02
format: choice
prompt: After the first pass of selection sort (ascending order), the smallest
  value is in the first position.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: Pass 1 scans the whole list for the smallest value and swaps it
  into the first position.
```

```question
type: question
id: bank-a8
title: Test bank A8
lesson: source-alg-02
format: choice
prompt: Selection sort makes fewer comparisons on an already-sorted list than on
  a list in reverse order.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: "Selection sort always scans the whole unsorted part to find the
  smallest value, so it makes n(n − 1)/2 comparisons whatever the order: 15 for
  six items, sorted or not."
```

```question
type: question
id: bank-a9
title: Test bank A9
lesson: source-alg-02
format: choice
prompt: Insertion sort on an already-sorted list of n items makes only n − 1
  comparisons.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: "Each card after the first is compared once with its left
  neighbour, which is not bigger, so it stays where it is: n − 1 comparisons,
  O(n)."
```

```question
type: question
id: bank-a10
title: Test bank A10
lesson: source-alg-02
format: choice
prompt: Insertion sort keeps a sorted part at the start of the list and inserts
  each next item into its correct place in that part.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: "That is how it works: like sorting cards in your hand, each new
  card moves left past the bigger cards and drops into the gap."
```

```question
type: question
id: bank-a11
title: Test bank A11
lesson: source-alg-03
format: choice
prompt: Binary search works correctly on any list, whether it is sorted or not.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: Binary search needs sorted data. Discarding half the list is only
  safe because the order tells us which half cannot contain the target.
```

```question
type: question
id: bank-a12
title: Test bank A12
lesson: source-alg-03
format: choice
prompt: An O(1) operation takes about the same time no matter how many items there are.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: "O(1) means constant time: the work does not grow with n (e.g.
  reading an array item by its index)."
```

```question
type: question
id: bank-a13
title: Test bank A13
lesson: source-alg-03
format: choice
prompt: If the work is T(n) = cn² for a fixed positive c, doubling the input
  size doubles the work.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: "Doubling the input quadruples the work in this model: T(2n) =
  c(2n)² = 4cn². The O(n²) upper bound by itself gives no doubling ratio."
```

```question
type: question
id: bank-a14
title: Test bank A14
lesson: source-alg-06
format: choice
prompt: BFS explores every cell one step away from the start before it explores
  any cell two steps away.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: "BFS uses a queue, so it explores in order of distance: all of
  distance 1, then all of distance 2, and so on."
```

```question
type: question
id: bank-a15
title: Test bank A15
lesson: source-alg-06
format: choice
prompt: DFS always finds the route with the fewest steps.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: DFS follows one branch as deep as it can. The first route it finds
  may be long; BFS is the one that guarantees the fewest steps when every move
  costs the same.
```

```question
type: question
id: bank-a16
title: Test bank A16
lesson: source-alg-06
format: choice
prompt: Dijkstra's algorithm is an example of a greedy algorithm.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: Each round it settles the unsettled vertex with the smallest known
  total cost and never changes that choice. With no negative costs, this greedy
  choice is always safe.
```

```question
type: question
id: bank-a17
title: Test bank A17
lesson: source-alg-06
format: choice
prompt: A greedy algorithm always finds the best possible solution.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: Greedy algorithms take the best-looking step each time, which can
  fail. With coins 1, 3 and 4, greedy change for 6 is 4 + 1 + 1 (3 coins), but 3
  + 3 uses only 2.
```

```question
type: question
id: bank-a18
title: Test bank A18
lesson: source-ds-03
format: choice
prompt: Reading the item at index 2 of an array takes O(1) time.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: Array items are stored side by side, so the computer calculates the
  position and jumps straight to it.
```

```question
type: question
id: bank-a19
title: Test bank A19
lesson: source-ds-03
format: choice
prompt: In a singly linked list, you can jump directly to the 50th node without
  visiting the earlier nodes.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: Nodes are found by following links from the head, so reaching the
  50th node means passing through the 49 before it (O(n)).
```

```question
type: question
id: bank-a20
title: Test bank A20
lesson: source-ds-05
format: choice
prompt: A stack follows the first in, first out (FIFO) rule.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: "A stack is last in, first out (LIFO): the most recently pushed
  item is popped first. A queue is FIFO."
```

```question
type: question
id: bank-a21
title: Test bank A21
lesson: source-ds-05
format: choice
prompt: BFS uses a queue to decide which location to explore next.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: The queue makes earlier-discovered (closer) locations come out
  first, which gives BFS its level-by-level order.
```

```question
type: question
id: bank-a22
title: Test bank A22
lesson: source-alg-04
format: choice
prompt: A recursive function can work correctly without a base case, as long as
  the input is small.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: Without a base case the function never stops calling itself,
  whatever the input; the call stack grows until the program fails (in Python, a
  RecursionError). Every recursive function needs a base case.
```

```question
type: question
id: bank-a23
title: Test bank A23
lesson: source-ds-06
format: choice
prompt: A deque (double-ended queue) allows items to be added and removed at both ends.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: That is what "double-ended" means. Input-restricted and
  output-restricted deques limit one of the two operations to one end.
```

```question
type: question
id: bank-a24
title: Test bank A24
lesson: source-ds-08
format: choice
prompt: In a binary search tree, every value in a node's left subtree is smaller
  than that node's value.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: "That is the BST rule: left subtree smaller, right subtree larger.
  It lets a search go left or right at each node."
```

```question
type: question
id: bank-a25
title: Test bank A25
lesson: source-ds-09
format: choice
prompt: In an undirected graph, an edge can only be followed in one direction.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: "Undirected edges work both ways, like a friendship: if Nicky is
  linked to Neil, Neil is linked to Nicky. Edges with one direction belong to a
  directed graph."
```

```question
type: question
id: bank-a26
title: Test bank A26
lesson: source-ds-08
format: choice
prompt: Inserting the keys 1, 3, 8, 10 into an empty binary search tree in that
  order produces a balanced tree.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: "Each new key is larger than all the others, so each becomes a
  right child: the tree is a chain of height 4, and searching it is as slow as a
  linked list (O(n))."
```

```question
type: question
id: bank-a27
title: Test bank A27
lesson: source-ds-08
format: choice
prompt: In a binary search tree, the successor of a key is the next larger key
  in sorted order.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: If the node has a right subtree, the successor is the smallest key
  there; otherwise it is the first ancestor reached from a left child.
```

```question
type: question
id: bank-a28
title: Test bank A28
lesson: source-ai-02
format: choice
prompt: In an artificial neuron, the bias is multiplied by one of the inputs
  before it is added.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: Each input is multiplied by its weight; the bias is then added on
  its own. It shifts the result, like the b in y = mx + b.
```

```question
type: question
id: bank-a29
title: Test bank A29
lesson: source-ai-02
format: choice
prompt: A single neuron that draws one straight line can learn XOR.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: XOR's two 1s are on opposite corners, (0, 1) and (1, 0), and no
  single straight line separates them from (0, 0) and (1, 1). A hidden layer is
  needed.
```

```question
type: question
id: bank-a30
title: Test bank A30
lesson: source-ai-02
format: choice
prompt: A dense layer with 3 inputs and 4 neurons has 16 parameters.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: 3 × 4 = 12 weights plus 4 biases = 16.
```

```question
type: question
id: bank-a31
title: Test bank A31
lesson: source-ai-04
format: choice
prompt: A stack of dense layers of the form Wx + b with no activation between
  them is equivalent to a single affine transformation.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: An affine transformation is a weighted sum plus a bias. Two layers
  combine as W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂), and the same reasoning
  applies to any number of layers.
```

```question
type: question
id: bank-a32
title: Test bank A32
lesson: source-ai-03
format: choice
prompt: A defect detector that is 98% accurate on bottles of which 2% are
  defective must be good at finding defects.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: 'A model that always answers "ok" is 98% accurate on this data and
  finds no defects at all. For rare events, check recall: the share of real
  defects that are found.'
```

```question
type: question
id: bank-a33
title: Test bank A33
lesson: source-ai-05
format: choice
prompt: Before testing a forecasting model, the time series should be shuffled
  randomly and then split into training and test sets.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: "Time series must be split by time: train on the past and test on
  the future. Shuffling lets the model learn from days that come after the test
  days, so the results look better than real use."
```

```question
type: question
id: bank-a34
title: Test bank A34
lesson: source-ai-06
format: choice
prompt: For continuous demand, actual demand should be at or below a
  well-calibrated P90 forecast about 90% of the time.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: P90 is the 90th percentile. With continuous demand, a calibrated
  P90 has about 90% coverage. With unit counts, ties at the forecast can put
  coverage above 90%.
```

```question
type: question
id: bank-a35
title: Test bank A35
lesson: source-ai-05
format: choice
prompt: A positive forecast bias means the forecasts are, on average, too low.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: Bias = average of (forecast − actual). A positive bias means the
  forecasts are too high on average; a negative bias means too low.
```

```question
type: question
id: bank-a36
title: Test bank A36
lesson: source-ai-07
format: choice
prompt: In online learning, the model updates as labelled examples become
  available, often one at a time.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: Labels can arrive after predictions. The model can score the saved
  prediction when its label arrives and then update. Update frequency and replay
  depend on the system.
```

```question
type: question
id: bank-a37
title: Test bank A37
lesson: source-ai-08
format: choice
prompt: Collaborative filtering needs a description of each item's content, such
  as its genre, to make recommendations.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: Collaborative filtering uses only the pattern of ratings or clicks
  across users. Content-based filtering is the method that uses item features.
```

```question
type: question
id: bank-a38
title: Test bank A38
lesson: source-ai-09
format: choice
prompt: In reinforcement learning, the agent is told the correct action for each state.
options:
  - "True"
  - "False"
answer:
  - 1
explanation: The agent only receives rewards, often only at the end. It must
  discover good actions by trial and error. Being told the correct answer is
  supervised learning.
```

```question
type: question
id: bank-a39
title: Test bank A39
lesson: source-ai-09
format: choice
prompt: With a discount factor of γ = 0, the agent cares only about the
  immediate reward.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: Later rewards are multiplied by γ, γ², …, which are all 0. A γ
  close to 1 makes the agent far-sighted.
```

```question
type: question
id: bank-a40
title: Test bank A40
lesson: source-ai-10
format: choice
prompt: A training loss far lower than the validation loss is a sign of overfitting.
options:
  - "True"
  - "False"
answer:
  - 0
explanation: The model fits the training data much better than new data, so it
  has memorised details instead of learning the general pattern.
```

```question
type: question
id: bank-b1
title: Test bank B1
lesson: source-alg-01
format: choice
prompt: Which of the following is not a required property of an algorithm?
options:
  - It produces an output.
  - Its steps are precise and unambiguous.
  - It is written in Python.
  - It finishes after a finite number of steps.
answer:
  - 2
explanation: "An algorithm can be written in any form (steps, pseudocode,
  flowchart) or any language. A, B and D are required properties: output,
  definiteness and finiteness."
```

```question
type: question
id: bank-b2
title: Test bank B2
lesson: source-alg-01
format: choice
prompt: In a flowchart, which shape is used for a yes/no decision such as "Is
  score > highest?"
options:
  - Oval
  - Rectangle
  - Diamond
  - Parallelogram
answer:
  - 2
explanation: Diamond = decision. Oval = start/end, rectangle = process step,
  parallelogram = input/output.
```

```question
type: question
id: bank-b3
title: Test bank B3
lesson: source-alg-02
format: choice
prompt: Bubble sort (ascending) is applied to [5, 1, 4]. What is the list after
  the first pass?
options:
  - "[1, 5, 4]"
  - "[1, 4, 5]"
  - "[5, 4, 1]"
  - "[4, 1, 5]"
answer:
  - 1
explanation: 5 > 1, swap → [1, 5, 4]; 5 > 4, swap → [1, 4, 5]. Option A is the
  list after only the first comparison.
```

```question
type: question
id: bank-b4
title: Test bank B4
lesson: source-alg-02
format: choice
prompt: Ascending bubble sort with early exit and shrinking passes runs on the
  sorted list [4, 9, 12, 18, 27, 31, 42]. How many comparisons between values
  does it make?
options:
  - "0"
  - "6"
  - "5"
  - "21"
answer:
  - 1
explanation: The first pass compares six adjacent pairs and makes no swaps, so
  the algorithm stops. A counts swaps, C misses one pair, and D counts all
  shrinking passes without early exit.
```

```question
type: question
id: bank-b5
title: Test bank B5
lesson: source-alg-02
format: choice
prompt: Selection sort (ascending) is applied to [4, 3, 1, 2]. What is the list
  after the first pass?
options:
  - "[1, 3, 4, 2]"
  - "[3, 1, 2, 4]"
  - "[1, 2, 3, 4]"
  - "[1, 4, 3, 2]"
answer:
  - 0
explanation: "Pass 1 finds the smallest value, 1, and swaps it with the first
  card, 4: [1, 3, 4, 2]. Option B is one pass of bubble sort, option C is the
  fully sorted list, and option D shifts the others instead of swapping."
```

```question
type: question
id: bank-b6
title: Test bank B6
lesson: source-alg-02
format: choice
prompt: Insertion sort is working on [40, 72, 85, 29]. The first three cards are
  already in order. How many comparisons does it make to insert 29?
options:
  - "1"
  - "3"
  - "4"
  - "6"
answer:
  - 1
explanation: "29 is compared with 85, 72 and 40. Each is bigger, so each shifts
  right and 29 reaches the front: 3 comparisons, 3 shifts."
```

```question
type: question
id: bank-b7
title: Test bank B7
lesson: source-alg-03
format: choice
prompt: Binary search looks for 14 in [2, 4, 6, 8, 10, 12, 14, 16], always
  checking the lower middle when there is an even number of items. Which values
  does it check, in order?
options:
  - 2, 4, 6, 8, 10, 12, 14
  - 10, 14
  - 8, 14
  - 8, 12, 14
answer:
  - 3
explanation: Middle of 8 items = 8 (14 is larger, keep 10–16); middle = 12 (keep
  14–16); middle = 14, found. Option A is linear search.
```

```question
type: question
id: bank-b8
title: Test bank B8
lesson: source-alg-03
format: choice
prompt: A sorted list has 1,024 items. How many times can binary search halve
  the range before only one item is left?
options:
  - "10"
  - "32"
  - "512"
  - 1,024
answer:
  - 0
explanation: 1,024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1 is 10
  halvings, because 2¹⁰ = 1,024.
```

```question
type: question
id: bank-b9
title: Test bank B9
lesson: source-alg-03
format: choice
prompt: Which growth rate means the most work for very large n?
options:
  - O(1)
  - O(log n)
  - O(n)
  - O(n²)
answer:
  - 3
explanation: "For large n: 1 < log n < n < n². For n = 1,000,000, n² is a trillion."
```

```question
type: question
id: bank-b10
title: Test bank B10
lesson: source-alg-03
format: choice
prompt: Which operation takes Θ(n) time in the worst case for n items? Assume
  the stack has spare capacity and the queue uses a circular array.
options:
  - Reading an array item by its index
  - Linear search in an unsorted list
  - Pushing onto a stack
  - Dequeuing the front item of a queue
answer:
  - 1
explanation: Linear search may check all n items. Direct indexing, a push with
  spare capacity, and removing the front item by advancing a circular-array
  index each take constant time.
```

```question
type: question
id: bank-b11
title: Test bank B11
lesson: source-alg-06
format: choice
prompt: BFS starts at cell S in a maze where every move costs one step. It
  labels S with 0 and each newly discovered cell with its predecessor’s label
  plus one. What does a cell’s label mean?
options:
  - The order in which DFS visited it
  - The number of walls next to it
  - Its row number
  - Its number of steps from S along a shortest route
answer:
  - 3
explanation: BFS discovers cells in order of distance from S. A cell’s label is
  the number of moves on a shortest route from S to that cell.
```

```question
type: question
id: bank-b12
title: Test bank B12
lesson: source-alg-06
format: choice
prompt: A tree has root A; A's children are B and C; B's children are D and E;
  C's child is F. Visiting left neighbours first, which is a BFS order from A?
options:
  - A, B, D, E, C, F
  - A, B, C, D, E, F
  - A, C, F, B, E, D
  - D, E, B, F, C, A
answer:
  - 1
explanation: "BFS goes level by level: A (distance 0), B and C (distance 1),
  then D, E, F (distance 2). Option A is the DFS order."
```

```question
type: question
id: bank-b13
title: Test bank B13
lesson: source-alg-06
format: choice
prompt: A tree has root A. A’s children are B and C, B’s children are D and E,
  and C’s child is F. Visit the left child first. Which is a DFS order from A?
options:
  - A, B, C, D, E, F
  - A, C, B, F, E, D
  - F, E, D, C, B, A
  - A, B, D, E, C, F
answer:
  - 3
explanation: "DFS goes as deep as possible first: A → B → D, back to B → E, back
  to A → C → F."
```

```question
type: question
id: bank-b14
title: Test bank B14
lesson: source-alg-06
format: choice
prompt: Dijkstra's algorithm runs on an undirected graph with edges S–A (2), A–G
  (11), S–B (3), B–C (4) and C–G (3). What is the cheapest cost from S to G?
options:
  - "13"
  - "7"
  - "10"
  - "3"
answer:
  - 2
explanation: "Settle S (0): A = 2, B = 3. Settle A (2): G = 13. Settle B (3): C
  = 7. Settle C (7): G improves to 10. The cheapest route is S → B → C → G,
  costing 10. A is the fewer-edge route via A, B is the distance to C, and D is
  the last edge alone."
```

```question
type: question
id: bank-b15
title: Test bank B15
lesson: source-alg-06
format: choice
prompt: Botak-Bot has unlimited coins of 1, 4 and 5 and must make 8. The greedy
  rule takes the largest coin that fits the remainder. How many coins does
  greedy use, and what is the minimum number of coins?
options:
  - "Greedy: 2. Minimum: 2."
  - "Greedy: 4. Minimum: 2."
  - "Greedy: 4. Minimum: 4."
  - "Greedy: 3. Minimum: 2."
answer:
  - 1
explanation: Greedy starts with 5 and needs three 1s to cover the remaining 3,
  so it uses four coins. Two 4s make 8, and no single coin makes 8. A assumes
  greedy starts with 4, C treats greedy as optimal, and D uses too few coins for
  the remaining 3.
```

```question
type: question
id: bank-b16
title: Test bank B16
lesson: source-ds-03
format: choice
prompt: A program reads items by their position very often and almost never
  inserts items in the middle. Which structure fits best?
options:
  - Array
  - Singly linked list
  - Stack
  - Queue
answer:
  - 0
explanation: Arrays give O(1) access by index. Linked lists need O(n) to reach a
  position, and stacks and queues only give access at their ends.
```

```question
type: question
id: bank-b17
title: Test bank B17
lesson: source-ds-03
format: choice
prompt: Which statement about a singly linked list is correct?
options:
  - Each node stores a value and a link to the next node.
  - Its nodes must be stored next to each other in memory.
  - Reaching the k-th node takes O(1) time.
  - It cannot grow after it is created.
answer:
  - 0
explanation: That is the definition of a node. Nodes can be anywhere in memory
  (B false), reaching the k-th node takes O(n) (C false), and lists grow easily
  by adding nodes (D false).
```

```question
type: question
id: bank-b18
title: Test bank B18
lesson: source-ds-03
format: choice
prompt: The array [72, 85, 91] has room for one more item. What is the array
  after inserting 80 at index 1?
options:
  - "[80, 72, 85, 91]"
  - "[72, 85, 80, 91]"
  - "[72, 80, 91, 85]"
  - "[72, 80, 85, 91]"
answer:
  - 3
explanation: Index 1 is the second position. 85 and 91 each shift one place
  right to make room, keeping their order.
```

```question
type: question
id: bank-b19
title: Test bank B19
lesson: source-ds-05
format: choice
prompt: "Start with an empty stack. Do: push A, push B, pop, push C, push D,
  pop. Which item is on top now?"
options:
  - A
  - B
  - C
  - D
answer:
  - 2
explanation: "[A] → [A, B] → pop B → [A] → [A, C] → [A, C, D] → pop D → [A, C].
  The top is C."
```

```question
type: question
id: bank-b20
title: Test bank B20
lesson: source-ds-05
format: choice
prompt: "Start with an empty FIFO queue. Do: enqueue 17, enqueue 23, enqueue 41,
  dequeue, enqueue 58, dequeue, enqueue 64, dequeue. Which value is at the front
  now?"
options:
  - "41"
  - "23"
  - "58"
  - "64"
answer:
  - 2
explanation: The three dequeues remove 17, 23 and 41, leaving [58, 64] from
  front to back. A misses the last removal, B misses the last two removals, and
  D reads the rear.
```

```question
type: question
id: bank-b21
title: Test bank B21
lesson: source-ds-05
format: multiple
prompt: Which are typical uses of a stack?
options:
  - Undo history in an editor
  - Checking that brackets match
  - Serving print jobs in the order they arrive
  - Keeping track of function calls
answer:
  - 0
  - 1
  - 3
explanation: Undo, bracket matching and function calls all need the most recent
  item first (LIFO). Print jobs in arrival order need a queue (FIFO).
```

```question
type: question
id: bank-b22
title: Test bank B22
lesson: source-ds-05
format: choice
prompt: factorial(n) returns 1 when n == 1, and otherwise returns n ×
  factorial(n − 1). When factorial(3) runs, which call finishes (returns) first?
options:
  - factorial(3)
  - factorial(2)
  - factorial(1)
  - They all finish at the same time
answer:
  - 2
explanation: factorial(3) waits for factorial(2), which waits for factorial(1).
  The base case factorial(1) is the last call pushed onto the call stack and the
  first to return (LIFO); then factorial(2) returns 2, then factorial(3) returns
  6.
```

```question
type: question
id: bank-b23
title: Test bank B23
lesson: source-ds-06
format: choice
prompt: Which describes an input-restricted deque?
options:
  - Items are added at one end only, but can be removed from both ends.
  - Items can be added at both ends, but are removed from one end only.
  - Items are removed in order of priority.
  - Items can only be added when the deque is empty.
answer:
  - 0
explanation: Input (adding) is restricted to one end; removing is allowed at
  both ends. Option B describes an output-restricted deque, and option C a
  priority queue.
```

```question
type: question
id: bank-b24
title: Test bank B24
lesson: source-ds-09
format: choice
prompt: In a friendship network, Nicky is linked to Darren and Neil, Neil is
  linked to Glen, and Darren is linked to Glen. Using BFS from Nicky, how many
  edges are on the shortest route to Glen?
options:
  - "1"
  - "3"
  - "2"
  - "4"
answer:
  - 2
explanation: "Distance 1: Darren and Neil. Distance 2: Glen (Nicky → Neil → Glen
  or Nicky → Darren → Glen). Nicky and Glen are not linked directly, so 1 is
  wrong."
```

```question
type: question
id: bank-b25
title: Test bank B25
lesson: source-ds-08
format: choice
prompt: A binary search tree has root 8, left child 3 (whose left child is 1)
  and right child 10. Where is 5 inserted?
options:
  - Right child of 3
  - Left child of 1
  - Left child of 10
  - It becomes the new root
answer:
  - 0
explanation: 5 < 8, go left to 3; 5 > 3, go right; that spot is empty, so 5
  becomes the right child of 3.
```

```question
type: question
id: bank-b26
title: Test bank B26
lesson: source-ds-08
format: choice
prompt: A BST has root 8 with children 3 and 10; 3 has left child 1 and right
  child 6, and 6 has right child 7. If 3 is deleted using its successor, which
  key takes its place?
options:
  - "1"
  - "6"
  - "7"
  - "8"
answer:
  - 1
explanation: "3 has two children, so it is replaced by its successor, the
  smallest key in its right subtree: 6. Then 7 moves up into the old place of 6.
  Inorder afterwards: 1, 6, 7, 8, 10."
```

```question
type: question
id: bank-b27
title: Test bank B27
lesson: source-ds-09
format: choice
prompt: In the adjacency matrix of the friendship network (Nicky–Darren,
  Nicky–Neil, Darren–Glen, Neil–Glen), what is in the cell for row Nicky, column
  Glen?
options:
  - "1"
  - "2"
  - "0"
  - Darren, Neil
answer:
  - 2
explanation: 0, because there is no edge between Nicky and Glen. They are two
  edges apart, but a matrix cell only records a direct edge. Option D is what an
  adjacency list stores for Nicky.
```

```question
type: question
id: bank-b28
title: Test bank B28
lesson: source-ai-02
format: choice
prompt: A ReLU neuron has inputs [1, 3], weights [0.5, −0.5] and bias 0.2. What
  is its output?
options:
  - "0"
  - −0.8
  - "0.8"
  - "2.2"
answer:
  - 0
explanation: z = 0.5 × 1 − 0.5 × 3 + 0.2 = −0.8. ReLU turns negative values into
  0, so the output is 0. Option B forgets the activation.
```

```question
type: question
id: bank-b29
title: Test bank B29
lesson: source-ai-02
format: choice
prompt: How many parameters (weights and biases) does a dense layer with 4
  inputs and 2 neurons have?
options:
  - "8"
  - "6"
  - "12"
  - "10"
answer:
  - 3
explanation: 4 × 2 = 8 weights plus 2 biases = 10. Option A forgets the biases.
```

```question
type: question
id: bank-b30
title: Test bank B30
lesson: source-ai-10
format: choice
prompt: A weight is 0.5, its gradient is 2 and the learning rate is 0.1. What is
  the weight after one gradient-descent step?
options:
  - "0.7"
  - "0.3"
  - "0.48"
  - "0.2"
answer:
  - 1
explanation: new w = w − learning rate × gradient = 0.5 − 0.1 × 2 = 0.3. A
  positive gradient means increasing w would raise the loss, so w goes down.
  Option A moves in the wrong direction.
```

```question
type: question
id: bank-b31
title: Test bank B31
lesson: source-ai-04
format: choice
prompt: A network must decide which of 10 digits (0–9) is in an image. Which
  output activation fits best?
options:
  - Sigmoid
  - Softmax
  - Linear (no activation)
  - Softplus
answer:
  - 1
explanation: Softmax turns the 10 scores into probabilities that add up to 1,
  for choosing one class out of many. Sigmoid suits one yes/no output, linear
  suits any number, and softplus suits a number that must be above 0.
```

```question
type: question
id: bank-b32
title: Test bank B32
lesson: source-ai-04
format: choice
prompt: Why is ReLU usually preferred to sigmoid in the hidden layers of a deep
  network?
options:
  - ReLU always outputs values between 0 and 1.
  - ReLU makes the network linear, which is easier to train.
  - ReLU's slope is 1 for positive inputs, so the learning signal shrinks less
    across many layers.
  - ReLU never outputs 0.
answer:
  - 2
explanation: Sigmoid's slope is at most 0.25, so multiplying it across many
  layers makes the gradient vanish. ReLU is not bounded above (A false), is
  non-linear (B false), and outputs 0 for negative inputs (D false).
```

```question
type: question
id: bank-b33
title: Test bank B33
lesson: source-ai-03
format: multiple
prompt: Which situations suit a neural network well?
options:
  - Recognising objects in thousands of labelled photos
  - Converting speech to text
  - Adding up a short list of prices exactly
  - Predicting from 10 rows of data when every decision must be fully explained
answer:
  - 0
  - 1
explanation: Neural networks shine with lots of data and messy inputs such as
  images and audio. Exact arithmetic needs a simple rule, and a tiny dataset
  that must be fully explained suits a simpler model.
```

```question
type: question
id: bank-b34
title: Test bank B34
lesson: source-ai-05
format: choice
prompt: Actual sales are [10, 20, 30] and the forecasts are [12, 18, 33]. What
  is the mean absolute error (MAE)?
options:
  - "1"
  - "7"
  - "2.33"
  - "0.33"
answer:
  - 2
explanation: The errors (forecast − actual) are +2, −2 and +3; their absolute
  values add up to 7, and 7 / 3 ≈ 2.33. Option A is the bias (average signed
  error), and option B is the total before dividing.
```

```question
type: question
id: bank-b35
title: Test bank B35
lesson: source-ai-06
format: choice
prompt: Running out of a cake loses 4 in profit, and each leftover cake wastes
  1. Using the newsvendor rule, which quantile of the demand forecast should the
  shop stock to?
options:
  - P80
  - P20
  - P50
  - P100
answer:
  - 0
explanation: Stock to shortage cost ÷ (shortage cost + leftover cost) = 4 / (4 +
  1) = 0.8, the P80. This quantile level is above P50, the median, because
  shortages cost more than leftovers.
```

```question
type: question
id: bank-b36
title: Test bank B36
lesson: source-ai-06
format: choice
prompt: A P90 (τ = 0.9) forecast is 110 and the actual value is 100. What is the
  pinball loss?
options:
  - "9"
  - "10"
  - "0"
  - "1"
answer:
  - 3
explanation: The forecast is too high by 10, so the loss is (1 − 0.9) × 10 = 1.
  If it had been too low by 10, the loss would be 0.9 × 10 = 9 (option A).
```

```question
type: question
id: bank-b37
title: Test bank B37
lesson: source-ai-07
format: choice
prompt: The mean of 5 values is 6. A sixth value, 12, arrives. What is the new
  mean, updated without storing the old values?
options:
  - "9"
  - "7"
  - "6.5"
  - "12"
answer:
  - 1
explanation: "new mean = old mean + (new value − old mean) / n = 6 + (12 − 6) /
  6 = 7. Check: (5 × 6 + 12) / 6 = 42 / 6 = 7. Option A averages only the old
  mean and the new value."
```

```question
type: question
id: bank-b38
title: Test bank B38
lesson: source-ai-08
format: choice
prompt: A recommender shows 5 films. 2 of them are relevant to the user, who has
  4 relevant films in total. What are Precision@5 and Recall@5?
options:
  - 0.5 and 0.4
  - 0.4 and 0.4
  - 0.5 and 0.5
  - 0.4 and 0.5
answer:
  - 3
explanation: Precision@5 = relevant shown / shown = 2 / 5 = 0.4. Recall@5 =
  relevant shown / all relevant = 2 / 4 = 0.5. Option A swaps them.
```

```question
type: question
id: bank-b39
title: Test bank B39
lesson: source-ai-08
format: choice
prompt: Two users rate three films on a 0–5 scale where 0 is an observed rating.
  A = [3, 4, 0] and B = [4, 3, 0]. What is their cosine similarity?
options:
  - "0.96"
  - "1"
  - "0.5"
  - "0"
answer:
  - 0
explanation: Use all three ratings. The dot product is 24 and each vector has
  length 5, giving 24 / 25 = 0.96. The result is close to 1 because the vectors
  point in similar directions, but their first two ratings differ.
```

```question
type: question
id: bank-b40
title: Test bank B40
lesson: source-ai-09
format: choice
prompt: "Q-learning: Q(s, a) = 0.5, α = 0.2, γ = 0.9 and reward r = 1. The next
  state is nonterminal and its best Q-value is 1. What is the new Q(s, a)?"
options:
  - "1.9"
  - "0.38"
  - "1.4"
  - "0.78"
answer:
  - 3
explanation: For this nonterminal transition, the target is r + γ × max Q(s′,
  a′) = 1 + 0.9 × 1 = 1.9. The update is 0.5 + 0.2 × (1.9 − 0.5) = 0.78. Option
  A gives only the target. A terminal transition would use the immediate reward
  alone.
```

```question
type: question
id: bank-b41
title: Test bank B41
lesson: source-ai-09
format: choice
prompt: An agent uses the ε-greedy rule with ε = 0.1. What does it do?
options:
  - It always takes the action with the highest Q-value.
  - It takes a random action about 90% of the time.
  - It stops training when its reward falls below 0.1.
  - It takes a random action about 10% of the time and the best-known action
    otherwise.
answer:
  - 3
explanation: With probability ε = 0.1 it explores (acts randomly); otherwise it
  exploits the best-known action. Option A would never explore, and option B
  swaps exploring and exploiting.
```

```question
type: question
id: bank-b42
title: Test bank B42
lesson: source-ai-10
format: choice
prompt: On a balanced two-class task, cross-entropy plateaus near 0.90 on both
  the training and validation sets. On the same splits, a reference model
  reaches 0.55 on both. Which diagnosis is most consistent with this pattern?
options:
  - Underfitting
  - Overfitting
  - A perfect fit
  - The test set was used for tuning
answer:
  - 0
explanation: Both losses are high relative to the reference and neither split is
  fitted well, which suggests underfitting. Check model capacity, input quality,
  or optimisation. A much lower training loss than validation loss would be
  stronger evidence of overfitting.
```

```question
type: question
id: bank-b43
title: Test bank B43
lesson: source-alg-00
format: choice
prompt: |-
  For prices = [6, 2, 3] and budget = 10, what are total and total <= budget after this loop?
  total = 0
  for price in prices:
      total += price
options:
  - Total 8; True
  - Total 11; False
  - Total 11; True
  - Total 3; True
answer:
  - 1
explanation: The loop adds all three prices, giving 6 + 2 + 3 = 11. The function
  returns False because 11 ≤ 10 is false. A stops early, C reverses the Boolean,
  and D keeps only the last price.
```

```question
type: question
id: bank-b44
title: Test bank B44
lesson: source-ai-02
format: choice
prompt: A model slides the same filter [−1, 1] across [1, 4, 3, 6], moving one
  position at a time with no padding. At each position, it multiplies and adds
  the two values in the window. Which architecture and output match this
  operation?
options:
  - Recurrent network; [3, −1, 3]
  - CNN; [−3, 1, −3]
  - Dense network; [3, −1, 3]
  - CNN; [3, −1, 3]
answer:
  - 3
explanation: A CNN can share the same filter weights across positions. The three
  responses are −1 + 4 = 3, −4 + 3 = −1 and −3 + 6 = 3. B reverses the signs. A
  recurrent network carries a state between steps. An ordinary dense layer does
  not share a filter across windows.
```

```question
type: question
id: bank-b45
title: Test bank B45
lesson: source-ds-10
format: choice
prompt: An old receipt for three units points to released price snapshot v1,
  which priced the product at 12 per unit. The current released v2 price is 9.
  Which snapshot and total reproduce the receipt, and what is the total for a
  new purchase of three units?
options:
  - "Use v1: old 36, new 27"
  - "Use v2: old 27, new 27"
  - "Use v1: old 27, new 36"
  - "Use v1: old 36, new 36"
answer:
  - 0
explanation: Use the product ID and effective purchase date to find the
  applicable record. The receipt’s released version ID pins the price used, even
  if a newer draft exists. The old total is 3 × 12 = 36 from v1; a new purchase
  is 3 × 9 = 27 from released v2. B overwrites history, C swaps the prices, and
  D applies the old price to the new purchase.
```

```question
type: question
id: bank-b46
title: Test bank B46
lesson: source-ai-06
format: choice
prompt: Actual demand over five days is [31, 34, 38, 42, 48]. One model issues
  the same nominal 80% interval [30, 43] each day. Another issues [33, 49] each
  day. Endpoints count as covered. Which claim about observed coverage and width
  (upper minus lower bound) is correct?
options:
  - The first covers 5/5, the second 4/5. Widths are 13 and 16.
  - Both cover 4/5. The second is narrower, with width 13.
  - Both cover 4/5. The first is narrower, with width 13.
  - Both cover 4/5. Their widths are equal.
answer:
  - 2
explanation: The first misses 48 above its upper bound and has width 43 − 30 =
  13. The second misses 31 below its lower bound and has width 49 − 33 = 16. A
  counts 48 as covered, B swaps the widths, and D confuses coverage with width.
  Five days give limited evidence about long-run calibration.
```
