// Problem-01: New Price for Eid Sale
// ⚠️ Function Name Must be newPrice()

// আসন্ন ইদ উপলক্ষে তুমি তোমার দোকানের প্রোডাক্টে ডিসকাউন্ট দিতে চাচ্ছ। কিন্তু প্রতিটা প্রোডাক্টের নতুন দাম আলাদা আলাদা হিসাব করতে গেলে ঝামেলা। তাই তুমি একটা ফাংশন বানাতে চাও, যা মূল দাম এবং ডিসকাউন্ট% নিলে নতুন দাম বের করে দেবে।

// 📥 Input:
// প্রথম ইনপুট: একটি সংখ্যা যা মূল দাম
// (currentPrice : Number)
// দ্বিতীয় ইনপুট: একটি সংখ্যা যা ডিসকাউন্ট
// (discount : Number %)
// 🚀 Output:
// ফাংশনটি ডিসকাউন্ট করে নতুন দাম return করবে (return type string হতে পারে!)
// Output দশমিক সংখ্যা ও হতে পারে
// দশমিক এর পর ৩ ঘর দেখাতে হবে
// 🚩 Challenge:
// যদি

// কোনো ইনপুট সংখ্যা না হয়
// অথবা discount এর পরিমান যদি 0 এর থেকে কম এবং 100 এর চেয়ে বেশি হয়
// তাহলে "Invalid" string রিটার্ন করবে

// 💡 Hints:
// যদি
// currentPrice = 1500 এবং discount = 20 হয়

// Discount = (1500 * 20) / 100 = 300
// New Price = 1200


// Test Cases
// Example 1
// Input:
// newPrice(1500, 20)
// Expected Output:
// "1200.000"
// Example 2
// Input:
// newPrice(2000, 15)
// Expected Output:
// "1700.000"
// Example 3
// Input:
// newPrice(1200, 7)
// Expected Output:
// "1116.000"
// Example 4
// Input:
// newPrice("1000", 10)
// Expected Output:
// "Invalid"
// Example 5
// Input:
// newPrice(2000, 17.17)
// Expected Output:
// "1656.600"
// Example 6
// Input:
// newPrice(500, "5")
// Expected Output:
// "Invalid"

function newPrice(currentPrice, discount) {
    if(typeof currentPrice !== 'number' || typeof discount !== 'number') {
        return 'Invalid'
    }
    if(discount < 0 || discount > 100) {
        return 'Invalid'
    }
    let discountAmount = (currentPrice * discount) / 100;
    let finalPrice = currentPrice - discountAmount;
    return finalPrice.toFixed(3);
}

const total1 = newPrice(1500, 20)
const total2 = newPrice("1000", 10)
const total3 = newPrice(2000, 17.17)

console.log(total1);
console.log(total2);
console.log(total3);

