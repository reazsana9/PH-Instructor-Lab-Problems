// Problem-03: BCS Final Score Calculator
// ⚠️ Function Name Must be finalScore()

// BCS পরীক্ষার OMR sheet ডিজিটালভাবে চেক করা হয়। এটা right, wrong, missed সব কটি গণনা করতে পারে, কিন্তু ফাইনাল স্কোর বের করতে পারে না। তোমার কাজ হলো একটি ফাংশন বানানো যা Object নেবে এবং ফাইনাল স্কোর ক্যালকুলেট করবে।

// ফাংশনের কাজ: ফাংশনটি ইনপুট হিসেবে একটি Object নেবে এবং নিচের শর্ত ও নিয়ম অনুযায়ী ফলাফল প্রদান করবে।

// 📥 Input:
// একটি Object যার প্রপার্টিগুলো হবে:

// {
//   right: Number,
//   wrong: Number,
//   skip: Number
// }
// 🚀 Output:
// সঠিক হলে → Number (রাউন্ডেড ফাইনাল স্কোর)
// 🎯 BCS পরীক্ষার নিয়ম:
// মোট প্রশ্ন: ১০০টি
// সুতরাং, ইনপুটে থাকা right + wrong + skip এর যোগফল অবশ্যই ১০০ হতে হবে
// 🚩 Challenge:
// যদি

// right + wrong + skip এর যোগফল ১০০ না হয়
// তাহলে "Invalid" রিটার্ন করতে হবে।
// 🎯 Scoring Rules:
// প্রতিটি সঠিক উত্তরের জন্য: +১ পয়েন্ট।
// প্রতিটি ভুল উত্তরের জন্য: -০.৫ পয়েন্ট (০.৫ নম্বর কাটা যাবে)।
// বাদ দেওয়া(skip) প্রশ্নের জন্য: ০ পয়েন্ট।
// 💡 Hints:
// Rounded ভ্যালু বের করার জন্য Math.round() ব্যবহার করতে পারো।


// Test Cases
// Example 1
// Input:
// finalScore({"right":67,"wrong":23,"skip":10})
// Expected Output:
// 56
// Example 2
// Input:
// finalScore({"right":80,"wrong":25,"skip":0})
// Expected Output:
// "Invalid"
// Example 3
// Input:
// finalScore({"right":50,"wrong":10,"skip":40})
// Expected Output:
// 45
// Example 4
// Input:
// finalScore({"right":30,"wrong":30,"skip":40})
// Expected Output:
// 15
// Example 5
// Input:
// finalScore("!@#")
// Expected Output:
// "Invalid"
// Example 6
// Input:
// finalScore(["Raj"])
// Expected Output:
// "Invalid"

function finalScore(omr) {
    if(typeof omr !== 'object' || omr === null || Array.isArray(omr)) {
        return 'Invalid'
    }
    

const {right, wrong, skip} = omr;
if(typeof right !== 'number' || typeof wrong !== 'number' || typeof skip !== 'number') {
    return 'Invalid'
}
if(right + wrong + skip !== 100) {
    return 'Invalid'
}
let totalScore = (right * 1) - (wrong * 0.5);
return Math.round(totalScore)
}

const total1 = finalScore({"right":67,"wrong":23,"skip":10});
const total2 = finalScore({"right":80,"wrong":25,"skip":0});
const total3 = finalScore("!@#");

console.log(total1);
console.log(total2);
console.log(total3);
