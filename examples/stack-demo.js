
import { Stack } from "../src/stack/Stack.js";

const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log("Stack size:", stack.size());
console.log("Top element:", stack.peek());

console.log("Removed element:", stack.pop());

console.log("New top:", stack.peek());
console.log("Is Stack empty?", stack.isEmpty());
 
stack.clear();

console.log("Size after clear:", stack.size());
console.log("Is Stack empty?", stack.isEmpty());
