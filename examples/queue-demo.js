
import { Queue } from "../src/queue/Queue.js";

const queue = new Queue();

queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");


console.log("Queue size:", queue.size());
console.log("Front element:", queue.front());
console.log("Rear element:", queue.rear());


console.log("Removed element:", queue.dequeue());

console.log("New front:", queue.front());
console.log("Queue size:", queue.size());
console.log("Is Queue empty?", queue.isEmpty());

queue.clear();

console.log("Size after clear:", queue.size());
console.log("Is Queue empty?", queue.isEmpty());
