/*
Find the sum of array elements.

let arr = [10, 20, 30, 40, 50];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}
console.log("Sum:", sum);

Find maximum and minimum elements.

let arr = [10, 5, 30, 2, 50];
let max = arr[0];
let min = arr[0];
for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }

    if (arr[i] < min) {
        min = arr[i];
    }
}
console.log("Maximum:", max);
console.log("Minimum:", min);

Count even and odd numbers.

let arr = [1, 2, 3, 4, 5, 6];
let even = 0;
let odd = 0;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        even++;
    } else {
        odd++;
    }
}
console.log("Even:", even);
console.log("Odd:", odd);

Reverse an array.

let arr = [10, 20, 30, 40, 50];
let reverse = [];
for (let i = arr.length - 1; i >= 0; i--) {
    reverse.push(arr[i]);
}
console.log(reverse);

Search an element in an array.

let arr = [10, 20, 30, 40, 50];
let target = 30;
let found = false;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        console.log("Element found at index:", i);
        found = true;
        break;
    }
}
if (!found) {
    console.log("Element not found");
}
*/