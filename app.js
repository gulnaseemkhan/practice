// ============================= // Chapter 1 — Alerts // =============================

alert("Welcome to my website!"); alert("Error! Please enter a valid password."); alert("Welcome to JS Land...\nHappy Coding!"); alert("Welcome to JS Land..."); alert("Happy Coding!");

// ============================= // Chapter 2 — Variables for Strings // =============================

var username; var myName = "Naseem";

var message = "Hello World"; alert(message);

var studentName = "Naseem"; var age = 20; var course = "Cybersecurity";

alert(studentName); alert(age); alert(course);

// ============================= // Chapter 3 — Variables for Numbers // =============================

var age = 20; alert("I am " + age + " years old");

var visits = 10; alert("You have visited this site " + visits + " times");

var birthYear = 2005; document.write("My birth year is " + birthYear + "<br>");

// ============================= // Chapter 4 — Variable Names Rules // =============================

var name; var userAge; var userCity;

document.write("Variable names can only contain letters, numbers, $, _ <br>"); document.write("Variables must begin with a letter, $ or _ <br>"); document.write("Variable names are case sensitive <br>"); document.write("Variable names should not be JS keywords <br>");

// ============================= // Chapter 5 — Math Expressions // =============================

var num1 = 5; var num2 = 3;

document.write("Sum: " + (num1 + num2) + "<br>"); document.write("Subtraction: " + (num1 - num2) + "<br>"); document.write("Multiplication: " + (num1 * num2) + "<br>"); document.write("Division: " + (num1 / num2) + "<br>");

var number = 5; number++; document.write("Incremented number: " + number + "<br>");

// ============================= // Chapter 6 — Increment / Decrement // =============================

var a = 10;

document.write("Value of a is: " + a + "<br>"); document.write("Value of ++a is: " + (++a) + "<br>"); document.write("Value of a++ is: " + (a++) + "<br>"); document.write("Now value of a is: " + a + "<br>");

// ============================= // Chapter 7 — Operator Precedence // =============================

var result1 = 2 + 3 * 4; document.write("Result without brackets: " + result1 + "<br>");

var result2 = (2 + 3) * 4; document.write("Result with brackets: " + result2 + "<br>");

// ============================= // Chapter 8 — Concatenating Strings // =============================

var firstName = "Naseem"; var lastName = "Ahmed";

var fullName = firstName + " " + lastName; alert(fullName);

var greeting = "Hello " + firstName; alert(greeting);

// ============================= // Chapter 9 — Prompts // =============================

var userName = prompt("Enter your name"); alert("Welcome " + userName);

var city = prompt("Enter your city");

if (city === "Karachi") { alert("Welcome to city of lights"); }

// ============================= // Chapter 10 — if Statements // =============================

var ageCheck = prompt("Enter your age");

if (ageCheck >= 18) { alert("You are eligible"); }

// ============================= // Chapter 11 — Comparison Operators // =============================

var numCheck = prompt("Enter number");

if (numCheck > 10) { alert("Number is greater than 10"); }

var password = prompt("Enter password");

if (password === "12345") { alert("Correct password"); }

// ============================= // Chapter 12 — if else & else if // =============================

var marks = prompt("Enter marks");

if (marks >= 80) { alert("Grade A"); } else if (marks >= 60) { alert("Grade B"); } else { alert("Fail"); }

var evenOdd = prompt("Enter number");

if (evenOdd % 2 === 0) { alert("Even number"); } else { alert("Odd number"); }