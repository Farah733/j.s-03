     // CHAPTERS:9-11: USER INPUT AND CONDITIONAL STATEMENT :

       // QUESTION NO 1
         //  ANS
// var city = prompt("Enter your city name");
// if (city === "Karachi") {
//     alert("Welcome to city of lights");
//     document.write("Welcome to city of lights");
// }  



   // QUESTION NO 2
         //  ANS
// var gender = prompt("Enter your gender");
// if (gender === "male") {
//     alert("Good Morning Sir");
//     document.write("Good Morning Sir");
// }
// else if (gender === "female") {
//     alert("Good Morning Ma'am");
//     document.write("Good Morning Ma'am");
// }




      // QUESTION NO 3   
        //  ANS 
// var signalColor = prompt("Enter color of road traffic signal");
// if (signalColor === "Red") {
//     alert("Must Stop");
//     document.write("Must Stop");
// }
// else if (signalColor === "Yellow") {
//     alert("Ready to move");
//     document.write("Ready to move");
// }
// else if (singalColor === "Green") {
//     alert("Move now");
//     document.write("Move now");
// } 


 
     // QUESTION NO 4
          //  ANS 
// var fuel = +prompt("Enter remaining fuel in car (in litres)");
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
//     document.write("Please refill the fuel in your car");
// }



   // QUESTION NO 5
    //  ANS 
    // Question 5 - a
// var a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }

//  Question 5 - b
// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

//  Question 5 - c
// var c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");
// }
// if (c === 13) {
//     alert("condition 2 is true");
// }
// if (++c < 14) {
//     alert("condition 3 is true");
// }
// if (c === 14) {
//     alert("condition 4 is true");
// }

// Question 5 - d
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// Question 5 - e
// if (true) {
//     alert("True");
// }
// if (false) {
//     alert("False");
// }

// Question 5 - f
// if ("car" < "cat") {  
//     alert("car is smaller than cat");
// }






     // QUESTION NO 6
       //  ANS
// var totalMarks = +prompt("Enter total marks");
// var obtainedMarks1 = +prompt("Enter obtained marks of first subject");
// var obtainedMarks2 = +prompt("Enter obtained marks of second subject");
// var obtainedMarks3 = +prompt("Enter obtained marks of third subject");

// var obtainedMarks = obtainedMarks1 + obtainedMarks2 + obtainedMarks3;
// var percentage = (obtainedMarks / totalMarks) * 100;
// var grade;
// var remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else {
//     grade = "Fail";
//     remarks = "Sorry";
// }
// document.write("<h1>Marks Sheet</h1>");
// document.write("Total marks : " + totalMarks + "<br>");
// document.write("Marks obtained : " + obtainedMarks + "<br>");
// document.write("Percentage : " + percentage + "%<br>");
// document.write("Grade : " + grade + "<br>");
// document.write("Remarks : " + remarks);




    // QUESTION NO 7
        // ANS
// var secretNumber = 7;
// var guess = +prompt("Guess the secret number (1 to 10)");
// if (guess === secretNumber) {
//     alert("Bingo! Correct answer");
//     document.write("Bingo! Correct answer");
// }
// else if (guess + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
//     document.write("Close enough to the correct answer");
// }
// else {
//     alert("Wrong guess, try again");
//     document.write("Wrong guess, try again");
// }




     // QUESTION NO 8
        // ANS
// var num = +prompt("Enter a number");
// if (num % 3 === 0) {
//     alert("Number is divisible by 3");
//     document.write("Number is divisible by 3");
// }
// else {
//     alert("Number is not divisible by 3");
//     document.write("Number is not divisible by 3");
// }


      // QUESTION NO 9 
        //   ANS
// var num = +prompt("Enter a number");
// if (num % 2 === 0) {
//     alert("Even number");
//     document.write("Even number");
// }
// else {
//     alert("Odd number");
//     document.write("Odd number");
// } 




   // QUESTION NO 10
     //   ANS 
// var T = +prompt("Enter temperature");
// if (T > 40) {
//     alert("It is too hot outside.");
//     document.write("It is too hot outside.");
// }
// else if (T > 30) {
//     alert("The Weather today is Normal.");
//     document.write("The Weather today is Normal.");
// }
// else if (T > 20) {
//     alert("Today's Weather is cool.");
//     document.write("Today's Weather is cool.");
// }
// else if (T > 10) {
//     alert("OMG! Today's weather is so Cool.");
//     document.write("OMG! Today's weather is so Cool.");
// }




    // QUESTION NO 11
        // ANS
// var firstNum = +prompt("Enter first number");
// var secondNum = +prompt("Enter second number");
// var operation = prompt("Enter operation (+, -, *, /, %)");

// var result;
// if (operation === "+") {
//     result = firstNum + secondNum;
// }
// else if (operation === "-") {
//     result = firstNum - secondNum;
// }
// else if (operation === "*") {
//     result = firstNum * secondNum;
// }
// else if (operation === "/") {
//     result = firstNum / secondNum;
// }
// else if (operation === "%") {
//     result = firstNum % secondNum;
// }
// else {
//     result = "Invalid operation";
// }
// alert("Result is: " + result);
// document.write("Result is: " + result);





              // END
