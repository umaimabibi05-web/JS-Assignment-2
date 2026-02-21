///////Chap 1
// 1. Greet website visitor
alert("Welcome to our website!");

// 2. Display error message
alert("Error! Please enter a valid password.");

// 3. Display message with line break
alert("Welcome to JS Land...\nHappy Coding!");

// 4. Display messages in sequence
alert("Welcome to JS Land...");
alert("Happy Coding!");

// 5. Message in browser console
console.log("Hello... I can run JS through my web browser's console");


///////Chap 2
////Task 1
var username;

////Task 2
var myName = "Umaima Aslam";

////Task 3
var message = "Hello World";
alert(message);

////Task 4
var studentName = "Jhone Doe";
var age = "15 years old";
var course = "Certified Mobile Application Development";

alert(studentName);
alert(age);
alert(course);

////Task 5
var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(pizza);

////Task 6
var email = "example@example.com";
alert("My email address is " + email);

////Task 7
var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the Book " + book);

////Task 8
document.write("Yah! I can write HTML content through JavaScript<br><br>");

////Task 9
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);
document.write(design + "<br><br>");


//////chap 3
// Task 1
var age = 15;
alert("I am " + age + " years old");

// Task 2
var visitCount = 14;
alert("You have visited this site " + visitCount + " times");

// Task 3
var birthYear = 2009;
document.write("My birth year is " + birthYear + "<br>");
document.write("Data type of my declared variable is " + typeof (birthYear) + "<br><br>");

// Task 4
var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5;

document.write(visitorName + " ordered " + quantity + " " + productTitle + "(s) on XYZ Clothing store" + "<br><br>");

////chap 4

// Task 1
var name = "Umaima", age = 15, city = "Lahore";

// Task 2
var myName;
var _age;
var $price;
var firstName1;
var user_name;

// Task 3
document.write("<h2>Rules for naming JS variables</h2><br>");

document.write("Variable names can only contain letters, numbers, $ and _. ");
document.write("For example: $my_1stVariable <br>");

document.write("Variables must begin with a letter, $ or _. ");
document.write("For example: $name, _name or name <br>");

document.write("Variable names are case sensitive.<br>");

document.write("Variable names should not be JS keywords." + "<br><br>");

////Chap 5

// Task 1 
var num1 = 3;
var num2 = 5;

// Addition
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br><br>");

// Task 2
// Subtraction
var subtract = num1 - num2;
document.write("Subtraction of " + num1 + " and " + num2 + " is " + subtract + "<br>");

// Multiplication
var multiply = num1 * num2;
document.write("Multiplication of " + num1 + " and " + num2 + " is " + multiply + "<br>");

// Division
var divide = num1 / num2;
document.write("Division of " + num1 + " and " + num2 + " is " + divide + "<br>");

// Modulus
var modulus = num1 % num2;
document.write("Modulus of " + num1 + " and " + num2 + " is " + modulus + "<br><br>");

// Task 3
var number;
document.write("Value after variable declaration is: " + number + "<br>");

number = 5;
document.write("Initial value: " + number + "<br>");

number++;
document.write("Value after increment is: " + number + "<br>");

number += 7;
document.write("Value after addition is: " + number + "<br>");

number--;
document.write("Value after decrement is: " + number + "<br>");

document.write("The remainder is: " + (number % 3) + "<br><br>");

// Task 4
var ticketPrice = 600;
document.write("Total cost to buy 5 tickets to a movie is " + (ticketPrice * 5) + " PKR<br><br>");

// Task 5
var tableNumber = 4;
document.write("<h3>Table of " + tableNumber + "</h3>");

for (var i = 1; i <= 10; i++) {
    document.write(tableNumber + " × " + i + " = " + (tableNumber * i) + "<br>");
}

document.write("<br>");

// Task 6
var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;
document.write(celsius + "\u00B0C is " + fahrenheit + "\u00B0F<br>");

var fahrenheit2 = 70;
var celsius2 = (fahrenheit2 - 32) * 5 / 9;
document.write(fahrenheit2 + "\u00B0F is " + celsius2 + "\u00B0C<br><br>");

// Task 7
document.write("<h1>Shopping Cart</h1>");

var priceItem1 = 650;
var priceItem2 = 100;
var quantityItem1 = 3;
var quantityItem2 = 7;
var shippingCharges = 100;

var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;

document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
document.write("Shipping charges " + shippingCharges + "<br><br>");

document.write("Total cost of your order is " + totalCost + "<br><br>");

// Task 8
document.write("<h1>Marks Sheet</h1>");

var totalMarks = 980;
var marksObtained = 804;

var percentage = (marksObtained / totalMarks) * 100;

document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");

// Task 9
document.write("<h1>Currency in PKR</h1>");

var totalPKR = (10 * 104.80) + (25 * 28);

document.write("Total currency in PKR: " + totalPKR + "<br><br>");

// Task 10
var number = 10;

var result = ((number + 5) * 10) / 2;

document.write("Result after calculations is: " + result + "<br><br>");
// Task 11
document.write("<h1>Age Calculator</h1>");

var currentYear = 2016;
var birthYear = 1992;
var age1 = currentYear - birthYear;

document.write("Current year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("Your age is: " + age1 + "<br><br>");

// Task 12
document.write("<h1>The Geometrizer</h1>");

var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("Radius of Circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br><br>");

// Task 13
document.write("<h1>The Lifetime Supply Calculator</h1>");

var favoriteSnack = "chocolate chip";
var currentAge = 15;
var maxAge = 65;
var snacksPerDay = 3;

var yearsRemaining = maxAge - currentAge;
var totalSnacks = yearsRemaining * 365 * snacksPerDay;

document.write("Favorite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + snacksPerDay + "<br>");
document.write("You will need " + totalSnacks + " " + favoriteSnack +
    " to last you until the ripe old age of " + maxAge + "." + "<br><br>");

////Chap 6-9
// // Task 1
document.write("<h2>Result:</h2>");

var a = 10;

document.write("The value of a is: " + a + "<br>");
document.write("..............................................<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// // Task 2
var a = 2, b = 1;
var result = --a - --b + ++b + b--;

var a = 2, b = 1;

var result = --a - --b + ++b + b--;

document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("Result is " + result + "<br><br>");
// // Task 3
var userName = prompt("Enter your name:");
alert("Hello " + userName + "! Welcome.");

// // Task 5
var number = prompt("Enter a number for multiplication table:");

if (number === "" || number === null) {
    number = 5;
}

document.write("<h2>Multiplication Table of " + number + "</h2>");

for (var i = 1; i <= 10; i++) {
    document.write(number + " × " + i + " = " + (number * i) + "<br>");
}
document.write("<br>");

// // Task 6
// Subject Names
var subject1 = prompt("Enter first subject name:");
var subject2 = prompt("Enter second subject name:");
var subject3 = prompt("Enter third subject name:");

// Total Marks Per Subject
var totalMarksPerSubject = 100;

// Obtained Marks
var marks1 = +prompt("Enter obtained marks for " + subject1 + ":");
var marks2 = +prompt("Enter obtained marks for " + subject2 + ":");
var marks3 = +prompt("Enter obtained marks for " + subject3 + ":");

// Total & Percentage Calculations
var totalMarks = totalMarksPerSubject * 3;
var obtainedTotal = marks1 + marks2 + marks3;

var percentage1 = (marks1 / totalMarksPerSubject) * 100;
var percentage2 = (marks2 / totalMarksPerSubject) * 100;
var percentage3 = (marks3 / totalMarksPerSubject) * 100;
var overallPercentage = (obtainedTotal / totalMarks) * 100;

// Display Table
document.write("<h2>Marks Sheet</h2><br>");

document.write("<table border='1' cellpadding='10' style='text-align: center;'>");

document.write("<tr>");
document.write("<th>Subjects</th>");
document.write("<th>Total Marks</th>");
document.write("<th>Obtained Marks</th>");
document.write("<th>Percentage</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject1 + "</td>");
document.write("<td>" + totalMarksPerSubject + "</td>");
document.write("<td>" + marks1 + "</td>");
document.write("<td>" + percentage1 + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject2 + "</td>");
document.write("<td>" + totalMarksPerSubject + "</td>");
document.write("<td>" + marks2 + "</td>");
document.write("<td>" + percentage2 + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject3 + "</td>");
document.write("<td>" + totalMarksPerSubject + "</td>");
document.write("<td>" + marks3 + "</td>");
document.write("<td>" + percentage3 + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<th>Total</th>");
document.write("<th>" + totalMarks + "</th>");
document.write("<th>" + obtainedTotal + "</th>");
document.write("<th>" + overallPercentage + "%</th>");
document.write("</tr>");

document.write("</table><br>");

////Chap 9-11
// // Task 1
var city = prompt("Enter your city name:").toLowerCase();

if (city === "karachi") {
    alert("Welcome to city of lights");
}

// // Task 2
var gender = prompt("Enter your gender (male/female):");

if (gender === "male") {
    alert("Good Morning Sir.");
}
else if (gender === "female") {
    alert("Good Morning Ma’am.");
}

// // Task 3
var signal = prompt("Enter traffic signal color (Red/Yellow/Green):").toLowerCase();

if (signal === "red") {
    alert("Must Stop");
}
else if (signal === "yellow") {
    alert("Ready to move");
}
else if (signal === "green") {
    alert("Move now");
}

// // Task 4
var fuel = parseFloat(prompt("Enter remaining fuel in litres:"));

if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// // Task 5
// (a)
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

// (b)
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

// (c)
var c = 12;

if (c++ === 13) {
    alert("condition 1 is true");
}

if (c === 13) {
    alert("condition 2 is true");
}

if (++c < 14) {
    alert("condition 3 is true");
}

if (c === 14) {
    alert("condition 4 is true");
}

// (d)
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

// (e)
if (true) {
    alert("True");
}

if (false) {
    alert("False");
}

// (f)
if ("car" < "cat") {
    alert("car is smaller than cat");
}

// // Task 6
var sub1 = +prompt("Enter marks of Subject 1:");
var sub2 = +prompt("Enter marks of Subject 2:");
var sub3 = +prompt("Enter marks of Subject 3:");

var totalMarks = +prompt("Enter total marks:");

var obtainedMarks = sub1 + sub2 + sub3;

var percentage = (obtainedMarks / totalMarks) * 100;

var grade;
var remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1><br>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br><br>");


// // Task 7
var secretNumber = 7;
var guess = +prompt("Guess the secret number (1 to 10):");

if (guess === secretNumber) {
    alert("Bingo! Correct answer");
}
else if (guess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
}

// // Task 8
var num1 = +prompt("Enter a number to check divisibility by 3:");

if (num1 % 3 === 0) {
    alert(num1 + " is divisible by 3");
}

// // Task 9
var num2 = +prompt("Enter a number to check even or odd:");

if (num2 % 2 === 0) {
    alert(num2 + " is an Even number");
}
else {
    alert(num2 + " is an Odd number");
}

// // Task 10
var temp = +prompt("Enter temperature:");

if (temp > 40) {
    alert("It is too hot outside.");
}
else if (temp > 30) {
    alert("The Weather today is Normal.");
}
else if (temp > 20) {
    alert("Today’s Weather is cool.");
}
else if (temp > 10) {
    alert("OMG! Today’s weather is so Cool.");
}

// // Task 11
var firstNum = +prompt("Enter first number:");
var secondNum = +prompt("Enter second number:");
var operator = prompt("Enter operation (+, -, *, /, %):");

var result;

if (operator === "+") {
    result = firstNum + secondNum;
}
else if (operator === "-") {
    result = firstNum - secondNum;
}
else if (operator === "*") {
    result = firstNum * secondNum;
}
else if (operator === "/") {
    result = firstNum / secondNum;
}
else if (operator === "%") {
    result = firstNum % secondNum;
}
else {
    alert("Invalid operator");
}

if (result !== undefined) {
    alert("Result: " + result);
}

////Chap 12-13
// // Task 1
var char = prompt("Enter a single character:");
var code = char.charCodeAt(0);

if (code >= 48 && code <= 57) {
    alert("It is a Number");
}
else if (code >= 65 && code <= 90) {
    alert("It is an Uppercase Letter");
}
else if (code >= 97 && code <= 122) {
    alert("It is a Lowercase Letter");
}
else {
    alert("It is a special character");
}

// // Task 2
var num1 = +prompt("Enter first integer:");
var num2 = +prompt("Enter second integer:");

if (num1 > num2) {
    alert(num1 + " is larger");
}
else if (num2 > num1) {
    alert(num2 + " is larger");
}
else {
    alert("Both numbers are equal");
}

// // Task 3
var number = +prompt("Enter a number:");

if (number > 0) {
    alert("The number is Positive");
}
else if (number < 0) {
    alert("The number is Negative");
}
else {
    alert("The number is Zero");
}

// // Task 4
var letter = prompt("Enter a single character:");

if (letter === "a" || letter === "e" || letter === "i" ||
    letter === "o" || letter === "u" ||
    letter === "A" || letter === "E" || letter === "I" ||
    letter === "O" || letter === "U") {
    alert("True (It is a vowel)");
}
else {
    alert("False (It is not a vowel)");
}

// // Task 5
var correctPassword = "abc123";
var userPassword = prompt("Enter your password:");

if (!userPassword) {
    alert("Please enter your password");
}
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}

// // Task 6
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);

// // Task 7
var time = +prompt("Enter time in 24-hour format (e.g., 1900 for 7PM):");

if (time >= 0 && time < 1200) {
    alert("Good morning");
}
else if (time >= 1200 && time < 1700) {
    alert("Good afternoon");
}
else if (time >= 1700 && time < 2100) {
    alert("Good evening");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good night");
}
else {
    alert("Invalid time entered");
}

////Chap 14-16
// // Task 1
var studentNames1 = [];

// // Task 2
var studentNames2 = new Array();

// // Task 3
var fruits = ["Apple", "Banana", "Mango"];

// // Task 4
var numbers = [10, 20, 30, 40];

// // Task 5
var flags = [true, false, true];

// // Task 6
var mixedArray = ["Ali", 25, true, 3.14];

// // Task 7
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];

document.write("<h1>Qualifications:</h1><br>");
for (var i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}
document.write("<br>");

// // Task 8
var studentNames = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var totalMarks = 500;

for (var i = 0; i < studentNames.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;

    document.write("Score of " + studentNames[i] + " is " + scores[i] +
        ". Percentage " + percentage + "%<br>"
    );
}
document.write("<br>");

// // Task 9
var colors = ["Red", "Blue", "Green", "Yellow"];
document.write("<b>Initial Colors:</b> " + colors.join(", ") + "<br>");

// a. Add color to beginning
var colorBegin = prompt("Enter a color to add at the beginning:");
colors.unshift(colorBegin);
document.write("<b>After adding at beginning:</b> " + colors.join(", ") + "<br>");

// b. Add color to end
var colorEnd = prompt("Enter a color to add at the end:");
colors.push(colorEnd);
document.write("<b>After adding at end:</b> " + colors.join(", ") + "<br>");

// c. Add two more colors to beginning
colors.unshift("Orange", "Purple");
document.write("<b>After adding two more at beginning:</b> " + colors.join(", ") + "<br>");

// d. Delete first color
colors.shift();
document.write("<b>After deleting first color:</b> " + colors.join(", ") + "<br>");

// e. Delete last color
colors.pop();
document.write("<b>After deleting last color:</b> " + colors.join(", ") + "<br>");

// f. Add color at user-specified index
var indexToAdd = parseInt(prompt("Enter the index where you want to add a color:"));
var colorToAdd = prompt("Enter the color to add:");
colors.splice(indexToAdd, 0, colorToAdd);
document.write("<b>After adding at index " + indexToAdd + ":</b> " + colors.join(", ") + "<br>");

// g. Delete colors at user-specified index
var indexToDelete = parseInt(prompt("Enter the index from where you want to delete color(s):"));
var numToDelete = parseInt(prompt("How many colors do you want to delete?"));
colors.splice(indexToDelete, numToDelete);
document.write("<b>After deleting from index " + indexToDelete + ":</b> " + colors.join(", ") + "<br><br>");

// // Task 10
var scores = [320, 230, 480, 120];
document.write("Scores of Students: " + scores.join(", ") + "<br>");

// Sorting in ascending order
scores.sort(function (a, b) { return a - b; });
document.write("Ordered Scores of Students: " + scores.join(", "));
document.write("<br><br>");

// // Task 11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("<b>Cities List:</b> <br>" + cities.join(", ") + "<br><br>");

// Copying 3rd and 4th cities (index 2 & 3)
var selectedCities = cities.slice(2, 4);
document.write("<b>Selected Cities List:</b> <br>" + selectedCities.join(", "));
document.write("<br><br>");

// // Task 12
var arr = ["This", " is", " my", " cat"];
document.write("<h1>Array:</h1>");
document.write("<h1>" + arr.join(",") + "</h1><br>");

var str = arr.join("");
document.write("<h1>String:</h1> ");
document.write("<h1>" + str + "</h1><br>");

// // Task 13
var devices = ["Keyboard", "Mouse", "Printer", "Monitor"];
document.write("<b>Devices:</b> <br>" + devices.join(", ") + "<br><br>");

while (devices.length > 0) {
    var outDevice = devices.shift();
    document.write("Out: <br>" + outDevice + "<br>");
}
document.write("<br>");

// // Task 14
var devices = ["Keyboard", "Mouse", "Printer", "Monitor"];
document.write("<b>Devices:</b> <br>" + devices.join(", ") + "<br><br>");

while (devices.length > 0) {
    var outDevice = devices.pop();
    document.write("Out: <br>" + outDevice + "<br>");
}
document.write("<br>");
// // Task 15
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");
for (var i = 0; i < manufacturers.length; i++) {
    document.write("<option>" + manufacturers[i] + "</option>");
}
document.write("</select>" + "<br><br>");

////Chap 17-20
// // Task 1
var multiArr = [[], [], []];
document.write("Empty Multidimensional Array: <br>");
document.write(JSON.stringify(multiArr));
document.write("<br><br>");

// // Task 2
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

for (var i = 0; i < matrix.length; i++) {
    document.write(matrix[i].join(" ") + "<br>");
}
document.write("<br>");

// // Task 3
for (var i = 1; i <= 10; i++) {
    document.write(i + "<br>");
}
document.write("<br>");

// // Task 4
var tableNum = parseInt(prompt("Enter the number for multiplication table:"));
var length = parseInt(prompt("Enter the length of table:"));

document.write("<b>Multiplication Table of " + tableNum + "</b><br>");
document.write("<b>Length: " + length + "</b><br><br>");

for (var i = 1; i <= length; i++) {
    document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
document.write("<br>");

// // Task 5
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

document.write("<b>Fruits List:</b><br>");
for (var i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}

document.write("<br><b>Fruits with Index:</b><br>");
for (var i = 0; i < fruits.length; i++) {
    document.write("Element of index " + i + " is " + fruits[i] + "<br>");
}
document.write("<br>");
// // Task 6
document.write("<h2>Counting:</h2>");
var counting = [];
for (var i = 1; i <= 15; i++) {
    counting.push(i);
}
document.write(counting.join(", ") + "<br><br>");

// b. Reverse counting 10 to 1
document.write("<h2>Reverse Counting:</h2>");
var reverseCounting = [];
for (var i = 10; i >= 1; i--) {
    reverseCounting.push(i);
}
document.write(reverseCounting.join(", ") + "<br><br>");

// c. Even numbers 0 to 20
document.write("<h2>Even:</h2>");
var even = [];
for (var i = 0; i <= 20; i += 2) {
    even.push(i);
}
document.write(even.join(", ") + "<br><br>");

// d. Odd numbers 1 to 19
document.write("<h2>Odd:</h2>");
var odd = [];
for (var i = 1; i < 20; i += 2) {
    odd.push(i);
}
document.write(odd.join(", ") + "<br><br>");

// e. Series: 2k, 4k, ..., 20k
document.write("<h2>Series:</h2>");
var series = [];
for (var i = 2; i <= 20; i += 2) {
    series.push(i + "k");
}
document.write(series.join(", ") + "<br><br>");
// // Task 7
var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];

var userItem = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();

var index = bakery.indexOf(userItem);

if (index !== -1) {
    document.write(userItem + " is <b>available</b> at index " + index + " in our bakery");
} else {
    document.write("We are sorry. " + userItem + " is <b>not available</b> in our bakery" + "<br><br>");
}

// // Task 8
var A = [24, 53, 78, 91, 12];

var largest = A[0];

for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}

document.write("Array items: " + A.join(",") + "<br>");
document.write("The largest number is " + largest + "<br><br>");

// // Task 9
var A = [24, 53, 78, 91, 12];

var smallest = A[0]; // Assume first element is smallest

for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}

document.write("Array items: " + A.join(",") + "<br>");
document.write("The smallest number is " + smallest + "<br><br>");

// // Task 10
var multiplesOf5 = [];

for (var i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        multiplesOf5.push(i);
    }
}

document.write(multiplesOf5.join(", "));
