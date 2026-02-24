# Job-tracker-new

## 1. Difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll

### ID / CLASS

- **getElementById** is a way in JavaScript to find one specific element on a webpage using its unique id. It returns a single object.

- **getElementsByClassName** is a way in JavaScript to find all elements on a webpage that share the same class name. It returns a collection (array-like object).

### querySelector / querySelectorAll

- **querySelector** finds the first element on a webpage that matches a CSS selector. A CSS selector can be an id, class, tag, or more complex rule.

- **querySelectorAll** finds all elements on a webpage that match a CSS selector. Unlike querySelector, it returns all matching elements.

---

## 2. How do you create and insert a new element into the DOM?

To create and insert a new element into the DOM, first create the element using `document.createElement()`. Then add content using `textContent` or add a class using `className`. Finally, attach it to a parent element using methods like `appendChild()` or `prepend()`.

---

## 3. What is Event Bubbling? And how does it work?

Event Bubbling is a process where an event starts from the clicked element and then moves upward to its parent elements in the DOM.

For example, if you click a button inside a div, the event runs on the button first, then on the div, then the body, and continues upward. This upward movement is called bubbling.

---

## 4. What is Event Delegation in JavaScript? Why is it useful?

Event Delegation is a technique where you attach a single event listener to a parent element instead of multiple child elements. The parent listens for events that bubble up from its children.

It is useful because it improves performance, keeps the code cleaner, and works for dynamically added elements.

---

## 5. Difference between preventDefault() and stopPropagation()

- **preventDefault()** stops the browser’s default action (like preventing form submission or link navigation).

- **stopPropagation()** stops the event from bubbling up to parent elements.

In short, `preventDefault()` stops default behavior, while `stopPropagation()` stops event spreading.