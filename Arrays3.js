/*
Move all zeros to the end.

let arr = [0, 1, 0, 3, 12];
let result = [];
let zeros = [];
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {
        zeros.push(arr[i]);
    } else {
        result.push(arr[i]);
    }
}
result = result.concat(zeros);
console.log(result);

Rotate an array by K positions.

let arr = [1, 2, 3, 4, 5];
let k = 2;
k = k % arr.length;
let result = [];
for (let i = arr.length - k; i < arr.length; i++) {
    result.push(arr[i]);
}
for (let i = 0; i < arr.length - k; i++) {
    result.push(arr[i]);
}
console.log(result);

Find missing numbers.

let arr = [1, 2, 4, 6, 7];
let n = 7;
let missing = [];
for (let i = 1; i <= n; i++) {
    if (!arr.includes(i)) {
        missing.push(i);
    }
}
console.log(missing);

Find frequency of each element.

let arr = [1, 2, 2, 3, 3, 3, 4];
let frequency = {};
for (let i = 0; i < arr.length; i++) {
    if (frequency[arr[i]]) {
        frequency[arr[i]]++;
    } else {
        frequency[arr[i]] = 1;
    }
}
console.log(frequency);

Find pairs whose sum equals a target.

let arr = [2, 7, 11, 15, 3, 6];
let target = 9;
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {

        if (arr[i] + arr[j] === target) {
            console.log(arr[i], arr[j]);
        }
    }
}

Find maximum subarray sum (Kadane's Algorithm).

let arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
let currentSum = arr[0];
let maxSum = arr[0];
for (let i = 1; i < arr.length; i++) {
    currentSum = Math.max(arr[i], currentSum + arr[i]);

    maxSum = Math.max(maxSum, currentSum);
}
console.log("Maximum Subarray Sum:", maxSum);

Find majority element.

let arr = [2, 2, 1, 1, 2, 2, 2];
let count = 0;
let candidate = null;
for (let num of arr) {

    if (count === 0) {
        candidate = num;
    }

    if (num === candidate) {
        count++;
    } else {
        count--;
    }
}
let frequency = 0;
for (let num of arr) {
    if (num === candidate) {
        frequency++;
    }
}
if (frequency > arr.length / 2) {
    console.log("Majority Element:", candidate);
} else {
    console.log("No Majority Element");
}

Find the intersection of two arrays.

let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];
let result = [];
for (let i = 0; i < arr1.length; i++) {

    if (arr2.includes(arr1[i]) && !result.includes(arr1[i])) {
        result.push(arr1[i]);
    }
}
console.log(result);

Find the union of two arrays.

let arr1 = [1, 2, 3, 4];
let arr2 = [3, 4, 5, 6];
let result = [];
for (let num of arr1) {
    if (!result.includes(num)) {
        result.push(num);
    }
}
for (let num of arr2) {
    if (!result.includes(num)) {
        result.push(num);
    }
}
console.log(result);

Find the longest consecutive sequence.

let arr = [100, 4, 200, 1, 3, 2];
let set = new Set(arr);
let longest = 0;
for (let num of set) {

    if (!set.has(num - 1)) {

        let current = num;
        let count = 1;

        while (set.has(current + 1)) {
            current++;
            count++;
        }

        longest = Math.max(longest, count);
    }
}
console.log("Longest Consecutive Length:", longest);


*/