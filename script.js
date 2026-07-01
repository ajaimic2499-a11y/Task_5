// 1. Employee Salary
function yearlySalary(monthlySalary) {
  return monthlySalary * 12;
}
console.log("Yearly Salary : ₹" + yearlySalary(45000));
// Output: Yearly Salary : ₹540000


// 2. Student Pass or Fail
function checkPassFail(marks) {
  return marks >= 35 ? "Pass" : "Fail";
}
console.log(checkPassFail(72)); // Output: Pass


// 3. Food Bill
function totalBill(price, qty) {
  return price * qty;
}
console.log("Total Bill : ₹" + totalBill(180, 3)); // Output: Total Bill : ₹540


// 4. Welcome Employee
function welcomeEmployee(name, dept) {
  console.log("Welcome " + name);
  console.log("Department : " + dept);
}
welcomeEmployee("Naveen", "Development");
// Output:
// Welcome Naveen
// Department : Development


// 5. Shopping Discount
function finalAmount(price, discount) {
  return price - discount;
}
console.log("Final Amount : ₹" + finalAmount(5000, 500)); // Output: Final Amount : ₹4500


// 6. Company Login (Callback Function)
function login(callback) {
  console.log("Login Successful");
  callback();
}
function loadDashboard() {
  console.log("Loading Dashboard...");
}
login(loadDashboard);
// Output:
// Login Successful
// Loading Dashboard...


// 7. Food Delivery (Higher Order Function)
function foodDelivery(steps) {
  steps.forEach(step => console.log(step));
}
foodDelivery(["Order Received", "Preparing Food", "Out for Delivery", "Delivered"]);
// Output:
// Order Received
// Preparing Food
// Out for Delivery
// Delivered


// 8. Lucky Draw (Generator Function)
function* luckyDraw() {
  yield "10%";
  yield "20%";
  yield "50%";
  yield "Better Luck Next Time";
}
const draw = luckyDraw();
console.log(draw.next().value); // 10%
console.log(draw.next().value); // 20%
console.log(draw.next().value); // 50%
console.log(draw.next().value); // Better Luck Next Time


// 9. Employee Bonus (Currying)
function bonus(salary) {
  return function (bonusAmount) {
    console.log("Total Salary : " + (salary + bonusAmount));
  };
}
bonus(50000)(5000);
// Output: Total Salary : 55000


// 10. Merge Employee Details (Spread Operator)
const employeePersonal = { name: "Naveen", age: 25 };
const employeeOffice = { dept: "IT", salary: 50000 };
const mergedEmployee = { ...employeePersonal, ...employeeOffice };
console.log(mergedEmployee);
// Output: { name: 'Naveen', age: 25, dept: 'IT', salary: 50000 }


// 11. Shopping Cart Merge
const cart1 = ["Mobile", "Laptop"];
const cart2 = ["Headphone", "Charger"];
const mergedCart = [...cart1, ...cart2];
console.log(mergedCart);
// Output: [ 'Mobile', 'Laptop', 'Headphone', 'Charger' ]


// 12. Student Marks (Rest Operator)
function student(name, ...marks) {
  const total = marks.reduce((acc, m) => acc + m, 0);
  const average = total / marks.length;
  console.log("Student : " + name);
  console.log("Total Marks : " + total);
  console.log("Average : " + average);
}
student("Naveen", 90, 85, 88, 95);
// Output:
// Student : Naveen
// Total Marks : 358
// Average : 89.5


// 13. Product Details (Object Destructuring)
const product = { name: "Laptop", price: 65000, brand: "Dell", stock: 20 };
const { name, price } = product;
console.log("Name : " + name);
console.log("Price : " + price);
// Output:
// Name : Laptop
// Price : 65000


// 14. Customer Details (Array Destructuring)
const customer = [101, "Naveen", "Chennai", 9876543210];
const [id, custName, city] = customer;
console.log("ID : " + id);
console.log("Name : " + custName);
console.log("City : " + city);
// Output:
// ID : 101
// Name : Naveen
// City : Chennai


// 15. Add Product (push)
let cartItems = ["Mobile", "Laptop"];
cartItems.push("Headphone");
console.log(cartItems);
// Output: [ 'Mobile', 'Laptop', 'Headphone' ]


// 16. Remove Last Product (pop)
let cartItems2 = ["Mobile", "Laptop", "Headphone"];
cartItems2.pop();
console.log(cartItems2);
// Output: [ 'Mobile', 'Laptop' ]


// 17. Replace Employee (splice)
let employees = ["Rahul", "Arun", "John", "David"];
employees.splice(2, 1, "Naveen");
console.log(employees);
// Output: [ 'Rahul', 'Arun', 'Naveen', 'David' ]


// 18. Search Product (includes)
const products = ["Mouse", "Keyboard", "Monitor", "Laptop"];
console.log(products.includes("Laptop")); // Output: true


// 19. Employee Ranking (sort)
const salaries = [25000, 45000, 30000, 70000];
salaries.sort((a, b) => a - b);
console.log(salaries);
// Output: [ 25000, 30000, 45000, 70000 ]


// 20. Reverse Chat Messages (reverse)
const messages = ["Hi", "Hello", "How are you?", "Good Morning"];
messages.reverse();
console.log(messages);
// Output: [ 'Good Morning', 'How are you?', 'Hello', 'Hi' ]