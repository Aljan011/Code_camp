// rotating array
// function reverseArray(arr, start, end) {
//     while (start < end) {
//         let temp = arr[start];
//         arr[start] = arr[end];
//         arr[end] = temp;
//         start++;
//         end--;
//     }
// }

// function rotateArray(arr, k) {
// let n = arr.length;
// k = k % n;

// reverseArray(arr, 0, n - 1);
// reverseArray(arr, 0, n - k - 1);
// reverseArray(arr, n - k, n - 1);

// }

// let arr = [1, 2, 3, 4, 5];
// rotateArray(arr, 2);
// console.log(arr); 

// Merge Intervals
// let arr = [[8, 10], [1, 3], [2, 6], [15, 18], [17, 20]];
// function mergeIntervals(intervals) {

//     intervals.sort((a,b) => a[0] - b[0]);
//     let i;

//     let result = [intervals[0]];

//     for (i = 1; i < intervals.length; i++) {
//         let currentInterval = intervals[i];
//         let last = result[result.length - 1];

//         if (currentInterval[0] <= last[1]) {
//            if(currentInterval[1] > last[1]) {
//                 last[1] = currentInterval[1];
//             }

//         }  else {
//             result.push(currentInterval);
//         }
//     }
//     return result;
// }
// console.log(mergeIntervals(arr));


// find a missing number in an array

// let arr = [3, 0, 1, 4];
// function findMissingNumber(arr) {
//  n = arr.length;

//     let total = (n * (n + 1)) / 2;
//     let sum = 0 ;
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];
//     }
//     return total - sum;
// }
// console.log(findMissingNumber(arr));


// // Find the first non-repeating character in a string
// let str = "aaabbc";
// function UniqueCharacter(str) {
//     let charCount ={};

//     for (let char of str) {
//         charCount[char] = (charCount[char] || 0) + 1;
//     }
//     for (let char of str) {
//         if (charCount[char] === 1) {
//             return char;
//         }
//     }
//     return null; 
// }
// console.log(UniqueCharacter(str));


// // binary search algorithm
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
// function binarySearch(arr, target) {
//     let left = 0;
//     let right = arr.length - 1;

//     while (left <= right) {
//         let mid = parseInt((left + right) / 2);

//         if (arr[mid] === target) {
//             return mid; 
//         } else if (arr[mid] < target) {
//             left = mid + 1; 
//         } else {
//             right = mid - 1; 
//         }
//     }
//     return -1; 
// }
// console.log(binarySearch(arr, 5)); 

// find all pairs with a given sum 
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let seen = [];
// let i;
// function findPairs(arr, targetSum) {
    

//     for (i = 0; i < arr.length; i++) {
//         let num = arr[i];
//         let complement = targetSum - num;

//         let found =false;

//         for (let j = 0; j < seen.length; j++) {
//         if (seen[j] === complement) {
//             found = true;
//             break;
//         }
//     }
//     if (found === true) {
//         console.log(`Pair found: ${num}, ${complement}`);
//     } 
//         seen.push(num);
//     }
// }

// let targetSum = 10;
// findPairs(arr, targetSum);

// // check the valid brackets
// let str = "{[(]}";
// function isValidBrackets(str) {
//     let stack = [];
//     let bracketsMap = {
//         '(': ')',
//         '{': '}',
//         '[': ']'
//     };

//     for (let char of str) {
//         if (bracketsMap[char]) {
//             stack.push(char);
//         } else {
//             if (stack.length === 0 || bracketsMap[stack.pop()] !== char) {
//                 return false;
//             }
//         }
//     }
//     return stack.length === 0;
// }
// console.log(isValidBrackets(str)); 

// count ways to climb stairs
function climbStairs(n) {
    if (n <= 1) return 1;

    let dp = [];
    dp[0] = 1;
    dp[1] = 1;

    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}
console.log(climbStairs(5)); 

