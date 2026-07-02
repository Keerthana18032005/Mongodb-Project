const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function main() {
  await client.connect();
  console.log("Connected");

  const db = client.db("collegeDB");

  // Collection 1 - Employee
  const employee = db.collection("employee");

  await employee.insertMany([
    { emp_name: "harika", emp_age: 23, job_role: "teacher", salary: 20000 },
    { emp_name: "sai", emp_age: 17, job_role: "store manager", salary: 100000 },
    { emp_name: "teja", emp_age: 15, job_role: "store assistant", salary: 40000 }
  ]);

  const employeeData = await employee.find().toArray();
  console.log("Employee Data:");
  console.log(employeeData);


  // Collection 2 - Inventory
  const inventory = db.collection("inventory");

  await inventory.insertMany([
    { name: "book", price: 80, quantity: 100, category: "stationary" },
    { name: "pen", price: 10, quantity: 300, category: "stationary" },
    { name: "eraser", price: 5, quantity: 500, category: "stationary" }
  ]);

  const inventoryData = await inventory.find().toArray();
  console.log("Inventory Data:");
  console.log(inventoryData);


  // Collection 3 - Accounts
  const accounts = db.collection("accounts");

  await accounts.insertMany([
    { acc_amount: 100.65 },
    { acc_amount: 40.35 },
    { acc_amount: 133.33 }
  ]);

  const accountData = await accounts.find().toArray();
  console.log("Accounts Data:");
  console.log(accountData);


  // Collection 4 - Prices
  const prices = db.collection("prices");

  await prices.insertMany([
    { item: "bike", daily_sales: [100, 200, 300] },
    { item: "phone", daily_sales: [50, 100, 150] },
    { item: "laptop", daily_sales: [80, 120, 160] }
  ]);

  const priceData = await prices.find().toArray();
  console.log("Prices Data:");
  console.log(priceData);

}

main();