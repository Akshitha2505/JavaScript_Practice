/*
1. Create a Student Object
Create a student object with the following properties:
- name
- age
- course
- marks
Print all properties.

let student={
    name:'Akshitha',
    age:22,
    course:'Data Science',
    marks:85
};
console.log('Student Name:',student.name);
console.log('Age:',student.age);
console.log('Course:',student.course);
console.log('Marks:',student.marks);

2. Access Object Properties
Create an employee object with name, salary, and department.
Access all properties using:
- Dot notation
- Bracket notation

let employee ={
    name:'Rahul',
    salary:45000,
    department:'IT'
};
//Dot Notation
console.log(employee.name);

console.log(employee.name);
console.log(employee.salary);
console.log(employee.department);

//Bracket Notation
console.log('Using Bracket Notation:');

console.log(employee['name']);
console.log(employee['salary']);
console.log(employee['department']);

3. Update Object Properties
Create a car object with brand, model, and price.
Update the price and print the updated object.

let car={
    brand:'Toyota',
    model:'Fortuner',
    price:3000000
};
console.log('Before Updating:',car);
car.price=3500000;
console.log('After updating:',car);

4. Add and Delete Properties

Create a student object.
- Add a grade property.
- Delete the age property.
- Print the final object.

let student = {
    name: "Akshitha",
    age: 22,
    course: "Python"
};

// Adding Property
student.grade = "A";

// Deleting Property
delete student.age;

console.log(student);

5. Filter Employees
Create an array of 5 employee objects.
Print employees whose salary is greater than ₹30,000.

let employees = [
    { name: "Rahul", salary: 25000 },
    { name: "Priya", salary: 45000 },
    { name: "Arjun", salary: 35000 },
    { name: "Sneha", salary: 28000 },
    { name: "Kiran", salary: 50000 }
];

for (let emp of employees) {

    if (emp.salary > 30000) {
        console.log(emp.name, emp.salary);
    }
}

6. Count Object Properties
Create an object with 5 properties.
Find the total number of properties without using Object.keys().

let student = {
    name: "Akshitha",
    age: 22,
    course: "Python",
    marks: 90,
    city: "Hyderabad"
};
let count = 0;
for (let key in student) {
    count++;
}
console.log("Total Properties:", count);

7. Student Marks Calculator
Create a student object containing marks in 5 subjects.
Calculate:
- Total marks
- Average marks

let student = {
    name: "Akshitha",
    python: 90,
    java: 85,
    sql: 95,
    html: 80,
    javascript: 90
};
let total = 0;
let count = 0;
for (let key in student) {

    if (typeof student[key] === "number") {
        total += student[key];
        count++;
    }
}
let average = total / count;
console.log("Student:", student.name);
console.log("Total Marks:", total);
console.log("Average Marks:", average);

8. Find the Highest Value
Create an object containing different subjects and their marks.
Find the subject with the highest marks.

let marks = {
    Python: 85,
    Java: 90,
    SQL: 95,
    HTML: 80,
    JavaScript: 88
};
let highest = 0;
let subject = "";
for (let key in marks) {

    if (marks[key] > highest) {

        highest = marks[key];
        subject = key;
    }
}
console.log("Highest Marks:", highest);
console.log("Subject:", subject);

9. Sort Students by Marks
Create an array of student objects containing:
- Name
- Age
- Marks
Sort students according to marks in descending order.

let students = [
    { name: "Rahul", age: 22, marks: 75 },
    { name: "Priya", age: 21, marks: 95 },
    { name: "Arjun", age: 23, marks: 80 },
    { name: "Sneha", age: 22, marks: 90 },
    { name: "Kiran", age: 21, marks: 85 }
];
students.sort((a, b) => b.marks - a.marks);
for (let student of students) {

    console.log(
        student.name,
        student.age,
        student.marks
    );
}

10. Group Employees by Department
Create an array of employee objects containing:
- Name
- Salary
- Department
Group employees based on their departments.

let employees = [
    { name: "Rahul", salary: 30000, department: "IT" },
    { name: "Priya", salary: 40000, department: "HR" },
    { name: "Arjun", salary: 35000, department: "IT" },
    { name: "Sneha", salary: 45000, department: "Finance" },
    { name: "Kiran", salary: 50000, department: "HR" },
    { name: "Anil", salary: 38000, department: "Finance" }
];
let grouped = {};
for (let emp of employees) {

    let dept = emp.department;

    if (!grouped[dept]) {
        grouped[dept] = [];
    }

    grouped[dept].push(emp);
}
console.log(grouped);

*/

