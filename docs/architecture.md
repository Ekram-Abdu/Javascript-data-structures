# System Architecture

## 1. Overview

The JavaScript Data Structures Library uses a modular architecture. Each data structure is implemented in a separate module to improve organization, readability, reusability, and maintenance.

The library contains three main data structures:

- Stack
- Queue
- Singly Linked List

## 2. Project Structure

```text
src/
│
├── index.js
│
├── stack/
│   └── Stack.js
│
├── queue/
│   └── Queue.js
│
└── linked-list/
    ├── Node.js
    └── LinkedList.js
```

## 3. Stack Architecture

The Stack is implemented using a JavaScript array.

It follows the LIFO (Last In, First Out) principle.

The last element added is the first element removed.

Main operations:

- push(): Adds an element.
- pop(): Removes the top element.
- peek(): Returns the top element.
- isEmpty(): Checks whether the stack is empty.
- size(): Returns the number of elements.
- clear(): Removes all elements.

## 4. Queue Architecture

The Queue is implemented using a JavaScript array.

It follows the FIFO (First In, First Out) principle.

The first element added is the first element removed.

Main operations:

- enqueue(): Adds an element at the rear.
- dequeue(): Removes the front element.
- front(): Returns the first element.
- rear(): Returns the last element.
- isEmpty(): Checks whether the queue is empty.
- size(): Returns the number of elements.
- clear(): Removes all elements.

## 5. Singly Linked List Architecture

The Singly Linked List consists of nodes connected through references.

Each node contains two properties:

- value: Stores the data.
- next: Stores a reference to the next node.

The Node class is implemented separately in Node.js.

The LinkedList class manages the nodes through a head reference and a length counter.

Main operations:

- append(): Adds a node at the end.
- prepend(): Adds a node at the beginning.
- insertAt(): Inserts a node at a specified index.
- remove(): Removes a node by value.
- removeAt(): Removes a node by index.
- find(): Searches for a value.
- get(): Returns a value at a specified index.
- size(): Returns the list length.
- isEmpty(): Checks whether the list is empty.
- clear(): Removes all nodes.
- toArray(): Converts the list into an array.

## 6. Central Entry Point

The index.js file exports all three data structures.

```js
export { Stack } from "./stack/Stack.js";
export { Queue } from "./queue/Queue.js";
export { LinkedList } from "./linked-list/LinkedList.js";
```

This allows users to import all data structures from a single entry point.

## 7. Design Benefits

- Modularity: Each data structure has its own implementation.
- Reusability: Classes can be imported into other projects.
- Maintainability: Changes can be made independently.
- Readability: The project has a clear folder structure.
- Extensibility: Additional data structures can be added in the future.
