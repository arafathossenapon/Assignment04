
## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Ans : 
getElementById() returns a single elements usign its id.
getElementByClassName() returns all elements with a specific class as an htmlCollection.
querySelector() returns the first element matching a css selector.
querySelectorAll() returns all matching elements as a NodeList.


### 2. How do you create and insert a new element into the DOM?
Ans:
I use document.createElement() to create an element and appendChild() to insert it into the DOM. 
example: 
const div = document.createElement("div");
section.appendChild(div);


### 3. What is Event Bubbling? And how does it work?
Ans:
Event Bubbling is the process where an event starts from the target element and then moves upward through its parent elements.
In this project clicks on buttons bubble up to:
document.getElementById("jobs-container") which handles all button clicks.

### 4. What is Event Delegation in JavaScript? Why is it useful?
Ans:
Event Delegation means attaching a single event listener to a parent element instead of multiple child elements.
Example:
document.getElementById("jobs-container")
.addEventListener("click", function(event) {
    
});
its useful because it gives better performance,less code and it works for dynamically added elements.

### 5. What is the difference between preventDefault() and stopPropagation() methods?

stopPropagation() stops the event from bubbling to parent elements.
---
