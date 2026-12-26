# JavaScript Data Structures Library

## 1. Project Description

JavaScript Data Structures Library is a reusable JavaScript library that implements three fundamental data structures: Stack, Queue, and Singly Linked List.

The project demonstrates how data structures work and provides reusable classes for JavaScript developers.

## 2. Features

### Stack

- push(value)
- pop()
- peek()
- isEmpty()
- size()
- clear()

### Queue

- enqueue(value)
- dequeue()
- front()
- rear()
- isEmpty()
- size()
- clear()

### Singly Linked List

- append(value)
- prepend(value)
- insertAt(index, value)
- remove(value)
- removeAt(index)
- find(value)
- get(index)
- size()
- isEmpty()
- clear()
- toArray()

## 3. Project Structure

````text
javascript-data-structures/
│
├── src/
│   ├── stack/
│   │   └── Stack.js
│   ├── queue/
│   │   └── Queue.js
│   ├── linked-list/
│   │   ├── Node.js
│   │   └── LinkedList.js
│   └── index.js
│
├── examples/
│   ├── stack-demo.js
│   ├── queue-demo.js
│   ├── linked-list-demo.js
│   └── usage.js
│
├── docs/
├── package.json
└── README.md

## 4. Usage

Import the data structures:

```js
import { Stack, Queue, LinkedList } from "./src/index.js";
````

### Stack Example

```js
const stack = new Stack();

stack.push(10);
stack.push(20);

console.log(stack.peek()); // 20
console.log(stack.pop()); // 20
```

### Queue Example

```js
const queue = new Queue();

queue.enqueue("A");
queue.enqueue("B");

console.log(queue.front()); // A
console.log(queue.dequeue()); // A
```

### Linked List Example

```js
const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);

console.log(list.toArray()); // [10, 20, 30]
console.log(list.find(20)); // 1
```

## 5. Running Examples

Run the examples using Node.js:

```bash
node examples/stack-demo.js
node examples/queue-demo.js
node examples/linked-list-demo.js
node examples/usage.js
```

## 6. Technologies Used

- JavaScript (ES Modules)
- Node.js
- npm

## 7. License

This project is licensed under the MIT License.
