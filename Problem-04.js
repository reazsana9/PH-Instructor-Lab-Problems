// Problem-04: Upcoming Gono Vote
// ⚠️ Function Name Must be gonoVote()

// আসন্ন গণভোটের ফলাফল বিশ্লেষণের জন্য তোমাকে একটি দায়িত্ব দেওয়া হয়েছে। ভোটের ডাটাগুলো একটি Array-তে জমা করা হয়েছে যেখানে ভোটারদের মতামত "ha" অথবা "na" হিসেবে আছে। তোমার কাজ হলো একটি ফাংশন তৈরি করা যা ভোট গণনা করবে এবং দেখবে "ha" ভোট সংখ্যাগরিষ্ঠ(Majority) কি না।

// ফাংশনের কাজ: ফাংশনটি ইনপুট হিসেবে একটি Array নেবে এবং ভোটের সংখ্যার ওপর ভিত্তি করে একটি Boolean (true/false) এবং "equal" রিটার্ন করবে।

// 📥 Input:
// একটি Array,
// উদাহরণ: ["ha", "na", "ha"]

// 🚀 Output:
// "ha" ভোটের সংখ্যা "na" ভোটের বেশি হলে → true**
// "ha" ভোটের সংখ্যা "na" ভোটের সমান হলে → equal
// অন্যথায় → false
// 🚩 Challenge:
// যদি

// ইনপুটটি একটি Array না হয় (যেমন: String, Number বা Object)
// তাহলে "Invalid" রিটার্ন করতে হবে।

// Test Cases
// Example 1
// Input:
// gonoVote(["ha","na","ha","na"])
// Expected Output:
// "equal"
// Example 2
// Input:
// gonoVote(["ha","na","na"])
// Expected Output:
// false
// Example 3
// Input:
// gonoVote(["ha","ha","ha","na"])
// Expected Output:
// true
// Example 4
// Input:
// gonoVote("ha, na")
// Expected Output:
// "Invalid"
// Example 5
// Input:
// gonoVote(12345)
// Expected Output:
// "Invalid"

function gonoVote(array) {
    if(!Array.isArray(array)) {
        return 'Invalid'
    }
    let ha = 0;
    let na = 0;
    for(let i = 0; i < array.length; i++) {
        if(array[i] === 'ha') {
            ha++;
        }
        else if(array[i] === 'na') {
            na++;
        }
    }
    if(ha > na) {
        return true;
    }
    else if(ha === na) {
        return 'equal';
    }
    else{ return false;
    }
}

const total1 = gonoVote(["ha","na","ha","na"]);
const total2 = gonoVote(["ha","na","na"]);
const total3 = gonoVote(["ha","ha","ha","na"]);
const total4 = gonoVote("ha, na");

console.log(total1);
console.log(total2);
console.log(total3);
console.log(total4);
