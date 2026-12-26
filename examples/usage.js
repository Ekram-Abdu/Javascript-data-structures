import { Stack, Queue, LinkedList } from "../src/index.js";

const stack = new Stack();
stack.push(10);
stack.push(20);

console.log("STACK:", stack.peek());

const queue = new Queue();
queue.enqueue("A");
queue.enqueue("B");

console.log("QUEUE:", queue.front());

const list = new LinkedList();
list.append(100);
list.append(200);

console.log("LINKED LIST:", list.toArray());