/*
Find the length of an array.

let arr = [10, 20, 30, 40, 50];
console.log("Array Length:", arr.length);

Print array elements using loops.

let arr = [10, 20, 30, 40, 50];
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}

Find the average of array elements.

let arr = [10, 20, 30, 40, 50];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}
let average = sum / arr.length;
console.log("Sum:", sum);
console.log("Average:", average);

Count positive and negative numbers.

let arr = [10, -5, 20, -8, 0, 15, -3];
let positive = 0;
let negative = 0;
let zero = 0;
for (let i = 0; i < arr.length; i++) {

    if (arr[i] > 0) {
        positive++;
    }
    else if (arr[i] < 0) {
        negative++;
    }
    else {
        zero++;
    }
}
console.log("Positive Numbers:", positive);
console.log("Negative Numbers:", negative);
console.log("Zeros:", zero);

Copy one array into another.

let arr1 = [10, 20, 30, 40, 50];
let arr2 = [];
for (let i = 0; i < arr1.length; i++) {
    arr2[i] = arr1[i];
}
console.log("Original Array:", arr1);
console.log("Copied Array:", arr2);

Find the second-largest element.

let arr = [10, 50, 30, 80, 60];
let largest = -Infinity;
let secondLargest = -Infinity;
for (let i = 0; i < arr.length; i++) {

    if (arr[i] > largest) {
        secondLargest = largest;
        largest = arr[i];
    }
    else if (arr[i] > secondLargest && arr[i] < largest) {
        secondLargest = arr[i];
    }
}

if (secondLargest === -Infinity) {
    console.log("Second largest element not found");
}
else {
    console.log("Second Largest:", secondLargest);
}

Remove duplicate elements.

let arr = [10, 20, 30, 20, 40, 10, 50];
let result = [];
for (let i = 0; i < arr.length; i++) {

    if (!result.includes(arr[i])) {
        result.push(arr[i]);
    }
}
console.log("Original Array:", arr);
console.log("After Removing Duplicates:", result);

Find common elements between two arrays.

let arr1 = [10, 20, 30, 40, 50];
let arr2 = [30, 40, 50, 60, 70];
let common = [];
for (let i = 0; i < arr1.length; i++) {
    if (arr2.includes(arr1[i]) && !common.includes(arr1[i])) {
        common.push(arr1[i]);
    }
}
console.log("Common Elements:", common);

Merge two arrays.

let arr1 = [10, 20, 30];
let arr2 = [40, 50, 60];
let result = [];
for (let i = 0; i < arr1.length; i++) {
    result.push(arr1[i]);
}
for (let i = 0; i < arr2.length; i++) {
    result.push(arr2[i]);
}

console.log("Merged Array:", result);

Sort an array without using sort().
let arr = [50, 20, 40, 10, 30];
for (let i = 0; i < arr.length; i++) {

    for (let j = 0; j < arr.length - i - 1; j++) {

        if (arr[j] > arr[j + 1]) {

            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;

        }
    }
}
console.log("Sorted Array:", arr);
*/