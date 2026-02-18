1) What is the difference between null and undefined?

1. Difference between null and undefined
Feature	undefined	null
Meaning	Variable declared but not assigned a value	Intentional absence of value
Type	typeof undefined → "undefined"	typeof null → "object" 

When it occurs	• Uninitialized variables
• Missing function parameters
• Non-existent object properties	• Assigned by developers
• To reset/clear a variable
Intentional?	Usually unintentional	Always intentional


2) What is the use of the map() function in JavaScript? How is it different from forEach()? 

2. map() vs forEach()
Feature	map()	forEach()
Returns	Returns a new array	Returns undefined
Purpose	Transform data	Perform side effects
Chaining	Can chain other methods (filter, reduce)	Cannot chain
Immutability	Doesn't change original array	Can modify original array




3) What is the difference between == and ===?



3. Feature	== (Loose)	=== (Strict)
Type checking	Performs type coercion	No type coercion
Compares	Values after conversion	Values AND types
Best practice	Avoid in modern code	Always use this


4) What is the significance of async/await in fetching API data?

4. async/await makes asynchronous code look and behave like synchronous code, improving readability and error handling.

Without async/await (Promise chain): 

5) Explain the concept of Scope in JavaScript (Global, Function, Block).

5. Scope determines where variables are accessible in your code.

5. 
Global Scope
Variables declared outside any function/block - accessible everywhere.
Function Scope
Variables declared with var inside a function - only accessible within that function.

Variables declared with let and const inside {} - only accessible within that block.

