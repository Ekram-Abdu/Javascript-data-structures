
import { LinkedList } from "../src/index.js";

const list = new LinkedList();

console.log("Is empty?", list.isEmpty());

list.append(10);
list.append(20);
list.append(30);

console.log("After append:", list.toArray());

list.prepend(5);
console.log("After prepend:", list.toArray());

list.insertAt(2, 15);
console.log("After insertAt:", list.toArray());

console.log("Find 20:", list.find(20));
console.log("Get index 2:", list.get(2));

list.remove(10);
console.log("After remove:", list.toArray());

list.removeAt(2);
console.log("After removeAt:", list.toArray());

console.log("Size:", list.size());

list.clear();
console.log("After clear:", list.toArray());
console.log("Is empty?", list.isEmpty());
