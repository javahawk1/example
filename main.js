// // function func(nums) {
// //     let obj = {}
// //     for (let i = 0; i < nums.length; i++) {
// //         if (obj[nums[i]]) {
// //             obj[nums[i]] += 1
// //         } else {
// //             obj[nums[i]] = 1
// //         }
// //     }

// //     for (let i in obj) {
// //         if (obj[i] == 1) {
// //             return Number(i)
// //         }
// //     }
// // }

// // console.log(func([2,2,3,3,4]))


// // function func(prices) {
// //     let min = Infinity
// //     let maxProfit = 0

// //     for (let i = 0; i < prices.length; i++) {
// //         if (prices[i] < min) {
// //             min = prices[i]
// //         } else {
// //             let profit = prices[i] - min
// //             if (profit > maxProfit) {
// //                 maxProfit = profit
// //             }
// //         }
// //     }
// //     return maxProfit
// // }


// // console.log(func([1,4,2]))

// // [7,1,5,3,6,4]

// function func2(prices) {
//     function func(prices) {
//         let min = Infinity
//         let maxProfit = 0

//         for (let i = 0; i < prices.length; i++) {
//             if (prices[i] < min) {
//                 min = prices[i]
//             } else {
//                 let profit = prices[i] - min
//                 if (profit > maxProfit) {
//                     maxProfit = profit
//                 }
//             }
//         }
//         return maxProfit
//     }

//     let maxProfit = 0
//     for (let i = 0; i < prices.length; i++) {
//         for (let j = i + 1; j < prices.length - 1; j++) {
//             if (prices[i] < prices[j]) {
//                 maxProfit += prices[j] - prices[i]
//                 i++
//             } else {
//                 i++
//             }
//         }
//     }

//     let func_value = func(prices)

//     if (func_value > maxProfit) {
//         return func_value
//     } else {
//         return maxProfit
//     }
// }

// console.log(func2([6,1,3,2,4,7]))

function func(nums, target) {
    if (nums.length === 0) return 0
    let left = 0
    let right = nums.length - 1
    nums.sort((x, y) => x - y)

    while (left < right) {
        let sum = nums[left] + nums[right]

        if (sum === target) {
            return [nums.indexOf(nums[left]), nums.lastIndexOf(nums[right])]
        } else if (sum > target) {
            right--
        } else if (sum < target) {
            left++ 
        }
    }
}

console.log(func([2,7,11,15,1], 9))