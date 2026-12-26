
import { Node } from "./Node.js";

export class LinkedList {

    constructor() {
        this.head = null;
        this.length = 0;
    }

append(value) {

    const newNode = new Node(value);

    if (this.head === null) {
        this.head = newNode;
    } 
    else {
        let current = this.head;

        while (current.next !== null) {
            current = current.next;
        }

        current.next = newNode;
    }

    this.length++;
}
 prepend(value) {
        const newNode = new Node(value);

        newNode.next = this.head;
        this.head = newNode;

        this.length++;
    }

insertAt(index, value) {
if (index < 0 || index > this.length) {
        return false;
    }

    const newNode = new Node(value);

    if (index === 0) {
        newNode.next = this.head;
        this.head = newNode;
    } 
    else {
        let current = this.head;
        let previous = null;
        let currentIndex = 0;

        while (currentIndex < index) {
            previous = current;
            current = current.next;
            currentIndex++;
        }

        previous.next = newNode;
        newNode.next = current;
    }

    this.length++;

    return true;
}

remove(value) {


    if (this.head === null) {
        return false;
    }

    let current = this.head;
    let previous = null;

    while (current !== null) {

        if (current.value === value) {

            if (previous === null) {
                this.head = current.next;
            } 
            else {
                previous.next = current.next;
            }

            this.length--;

            return true;
        }

        previous = current;
        current = current.next;
    }

    return false;
}
removeAt(index) {
    if (index < 0 || index >= this.length) {
        return false;
    }

    let current = this.head;

    if (index === 0) {
        this.head = current.next;
    } else {
        let previous = null;
        let currentIndex = 0;

        while (currentIndex < index) {
            previous = current;
            current = current.next;
            currentIndex++;
        }

        previous.next = current.next;
    }

    this.length--;

    return true;
}
find(value) {
    let current = this.head;
    let index = 0;

    while (current !== null) {
        if (current.value === value) {
            return index;
        }

        current = current.next;
        index++;
    }

    return -1;
}
get(index) {
    if (index < 0 || index >= this.length) {
        return undefined;
    }

    let current = this.head;
    let currentIndex = 0;

    while (currentIndex < index) {
        current = current.next;
        currentIndex++;
    }

    return current.value;
}
size() {
    return this.length;
}
isEmpty() {
    return this.length === 0;
}
clear() {
    this.head = null;
    this.length = 0;
}
toArray() {
    const result = [];
    let current = this.head;

    while (current !== null) {
        result.push(current.value);
        current = current.next;
    }

    return result;
}



}
