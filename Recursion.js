/*
Factorial using recursion.

function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log(factorial(5));

Fibonacci using recursion.

function fibonacci(n) {

    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
}

let n = 7;

for (let i = 0; i < n; i++) {
    console.log(fibonacci(i));
}

Sum of N natural numbers using recursion.

function sum(n) {

    if (n === 0) {
        return 0;
    }

    return n + sum(n - 1);
}

console.log(sum(5));

Reverse a string using recursion.

function reverse(str) {

    if (str === "") {
        return "";
    }

    return reverse(str.substring(1)) + str[0];
}

console.log(reverse("hello"));

Callback function using calculator example.

function calculator(a, b, callback) {

    return callback(a, b);

}

function addition(a, b) {
    return a + b;
}

function multiplication(a, b) {
    return a * b;
}

console.log(calculator(10, 5, addition));

console.log(calculator(10, 5, multiplication));

Higher-order function using addition and multiplication.

function operation(a, b, fun) {

    return fun(a, b);

}

function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

console.log(operation(10, 20, add));

console.log(operation(10, 20, multiply));

Arrow function using different operations.

let addition = (a, b) => a + b;

let subtraction = (a, b) => a - b;

let multiplication = (a, b) => a * b;

let division = (a, b) => a / b;

let modulus = (a, b) => a % b;

console.log("Addition:", addition(20, 10));

console.log("Subtraction:", subtraction(20, 10));

console.log("Multiplication:", multiplication(20, 10));

console.log("Division:", division(20, 10));

console.log("Modulus:", modulus(20, 10));

Function returning another function.

function outer() {

    function inner() {
        console.log("This is inner function");
    }

    return inner;
}

let result = outer();

result();

Closure-based counter.

function counter() {

    let count = 0;

    return function() {

        count++;

        console.log(count);

    };
}

let result = counter();

result();
result();
result();
result();

Recursive palindrome check.

function palindrome(str, start, end) {

    if (start >= end) {
        return true;
    }

    if (str[start] !== str[end]) {
        return false;
    }

    return palindrome(str, start + 1, end - 1);
}

let str = "madam";

if (palindrome(str, 0, str.length - 1)) {
    console.log("Palindrome");
} 
else {
    console.log("Not a Palindrome");
}
    
*/