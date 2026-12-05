// CHAPTER 1 // ALERT, CONSOLE LOG

// alert("Hello");
// console.log("Welcome Areeb");

// CHAPTER 2 // VARIABLES FOR STRINGS

// let userName = "Areeb";
// console.log(userName);


// CHAPTER 3 // VARIABLES FOR NUMBER

// let num = 123123;
// console.log(num);

// CHAPTER 4 // VARIABLE NAME LEGAL & ILLEGAL

// let userName = "Areeb";
// console.log(userName);


// let user Name = "Ahmed";
// console.log(user Name);

// CHAPTER 5 // Math Expressions: familiar operators

// let a = 6;
// let b = 10;

// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// console.log(a / b);

// CHAPTER 6 // Math Expressions: unfamiliar operators

// let num = 12

// //POST // FIRST UPDATE & LAST PRINT

// console.log(num++);
// console.log(num);

// //PRE // FIRST PRINT & LAST UPDATE

// console.log(++num);

// CHAPTER 7 //  Math Expressions: eliminating ambiguity

// let a = 5;
// let b = 5;

// console.log((a + b) + a * b);
// console.log((a + b) + a + b);

// CHAPTER 8 //  Concatenating text strings

// let firstName = "Areeb";
// let lastName = "Ahmed";
// let fullName = firstName +" "+ lastName;

// console.log("Hello", fullName);

// CHAPTER 9 //  prompts

// let userName = prompt("Enter Your Name")
// console.log("Hello", userName);

// let userCountry = prompt("Enter Your Country Name")
// console.log("Welcome To", userCountry);

// CHAPTER 10 // if statements

// let country = prompt("Enter your country name");


// if ( country === "Pakistan" || country === "pakistan") {
//     alert("Welcome To Pakistan");    
// }



// let age = prompt("Enter your age");

// // if ( age >= 18) {
// //     console.log("Yeah are you adult");
// // }

// // CHAPTER 12 // if...else and else if statements


// // let age = prompt("Enter your age");

// // if ( age >= 50) {

// //     console.log("You are a senior");

// // }else if ( age >= 18 ){

// //     console.log("Yaeh you are adult");

// // }else{

// //     console.log("Sorry bcz you are a minor");

// // }

// // CHAPTER 13 //  Testing sets of conditions

// // let level = prompt("Enter your id level ?");

// // if ( level >= 71 && level <= 100 ) {

// //     console.log("You are a legend");
    
// // } else if ( level >= 50 && level <= 70) {

// //     console.log("You are pro");

// // } else {

// //     console.log("Need practice");
    
// // }

// // CHAPTER 14 // if statements nested

// // let country = prompt("Enter your country name");
// // let city = prompt("Enter your city name");

// // if ( country === "Pakistan" || country === "pakistan") {
// //     console.log("Welcome To Pakistan")

// //     if ( city === "Karachi" || city === "karachi") {
// //         alert("Welcome To pakistan, karachi");

// //     }
// // }


// // CHAPTER 15 // Arrays

// // let cars = ["Honda", "Corolla", "Bmw", "Mehran", "Alto"];
// // console.log(cars);


// // CHAPTER 16 // Arrays Adding and removing elements

// let brands = ["Gucci", "Polo", "LV", "Adiddas", "Nike"];
// console.log(brands);

// // // ADDING METHOD // 

// brands.push("Puma");
// console.log(brands);

// brands.unshift("Calvin clein");
// console.log(brands);


// // EX //

// brands[2] = "Jordan";
// console.log(brands);

 
// // REMOVING METHOD // 

// brands.shift();
// console.log(brands);


// // EX //

// brands.pop();
// console.log(brands);

// CHAPTER NO 17 //Arrays: Removing, inserting, and extracting elements

// let animals = ["Dog", "Cat", "Lizard", "Fox", "Lion"];
// console.log(animals);

// // SPLICE // 

// animals.splice(1, 1, "Bear", "Polar Bear");
// console.log(animals);

// // SLICE // 

// let newAnimals = animals.slice(4, 6);
// console.log(newAnimals);


// CHAPTER NO 18 // FOR LOOPS

// for( let i = 1; i <=10; i++) {
//     console.log(i);
    
// };

// for( let i = 2; i <= 20; i +=2) {
//     console.log(i);
    
// };

// let fruits = ["Apple", "Mango", "Banana", "Orange", "Grapes"];

// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
    
// };

// let num = [10, 25, 30, 45, 50, 65, 70];

// for( i = 0; i < num.length; i++) {
//     if( num[i] > 40) {
//         console.log(num[i]);
        
//     }
// }

// let cars = ["Toyota", "Corolla", "Honda", "Bmw", "Supra", "Audi", "Mehran", "Alto"];

// for( let i = 0; i < cars.length; i++) {
//     console.log(cars[i]);
    
// };

// let num = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100];

// for( let i = 0; i < num.length; i++) {
//     if ( num[i] > 60) {
//         console.log(num[i]);
        
//     };
// };

// let fruits = ["Mango", "Pineapple", "Banana", "Litchi", "Kiwi", "Avacado", "Dragon Fruit"];

// for( let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
    
// };

// for ( let i = 1; i <= 100; i++) {
//     console.log(i);
    
// };


// CHAPTER NO 19 // FOR LOOPS FLAG, BOOLEANS, ARRAY.LENGHT AND LOOPUS AND INTERRUPTUS

// let country = ["Pakistan", "India", "China", "Russia", "America"];
// let userCountry = "Pakistan";


// for ( let i = 0; i < country.length; i++) {
//     console.log(country[i]);

//     if ( userCountry === "Pakistan") {
//         console.log(country[0]);
//         // break;
        
//     }};

// let marks = [44, 46, 48, 50];
// let result = false;

// for ( let i = 0; i < marks.length; i++) {
//      console.log(marks[i]);
//     //  break;

//     if ( marks[i] <= 50) {
//         console.log("Marks:",marks[0], "You Are Fail");
//         break;
//     }
//     // console.log(marks[i]);
// }

// CHAPTER NO 19 // NESTED FOR LOOPS 

// for (let i = 1; i <= 3; i++) {
//     for (let j = 0; j <= 3; j++) {
//         console.log(i  * j);
        
//     }
// };

// for( i = 0; i = 10; i++) {
//     console.log(i);
    
// }

//     for( let i = 1; i <= 3; i++) {
    
//     for( let j = 1; j <= 5; j++) {
//         console.log(i, j);
        
        
//     }
// }


// for(let i = 10; i >= 1; i--) {
//     console.log(i);
    
// }

// TABLE //

// let num = 8;

// for (let i = 0; i <= 10; i++) {
//     console.log(num +" "+ "x" +" "+ i +" "+ "=" +" "+ (num * i));
    
// }

// let num = [2, 3, 4];

// for (let i = 0; i < num.length; i++) {

//     for (let j = 1; j <= 10; j++) {

//         console.log(num[i] + " x " + j + " = " + (num[i] * j));
        
//     }
    
    
// }

// let numbers = [2, 3, 4, 5];

// for (let i = 0; i < numbers.length; i++) {

//     for (let j = 1; j <= 10; j++) {

//         console.log(numbers[i] + " x " + j + " = " + (numbers[i] * j));

//     }


// }


// let numbers = Math.random() * 100;

// console.log("Original:", numbers);
// console.log("Round:", Math.round(numbers));
// console.log("Floor:" , Math.floor(numbers));
// console.log("Ceil:", Math.ceil(numbers));

// let num = Math.random() * 10;

// console.log("Random:", Math.random());
// console.log("Floor:", Math.floor(num));
// console.log("1 to 10:", Math.floor(Math.random() * 10) + 1);
// console.log("Random numbers:", num);

// //MATH ROUND

// let num = 18.2;
// let updatednum = Math.round(num);

// console.log(updatednum);


// let nums = 18.8;
// let updatednums = Math.round(nums);

// console.log(updatednum);

// //MATH FLOOR

// let numss = 14.5;
// let updatednumss = Math.floor(numss);

// console.log(updatednumss);

// let number = 15.95;
// let updatednumber = Math.floor(number);

// console.log(updatednumber);

// //MATH CEIL

// let numbers = 16.05;
// let updatednumbers = Math.ceil(numbers);

// console.log(updatednumbers);

// let numberss = 10.2;
// let updatednumberss = Math.ceil(numberss);

// console.log(updatednumberss);

// // MATH RANDOM

// let NUMBER = Math.random();
// console.log(NUMBER);

// //MATH RANDOM KE ANDAR HI RANGE

// let NUMBERS = Math.random() * 10;
// console.log(NUMBERS);

// //MATH RANDOM KE ANDAR HI MATH FLOOR + RANGE

// let NUMBERSS = Math.floor(Math.random() * 10) + 1;
// console.log(NUMBERSS);


// CONVERT STRING TO NUMBER AND METHOD USE IS PARSEINT & MORE METHOD//

// PARSEINT //

// let age = prompt("Enter your age");
// let updatedAge = parseInt(age);

// console.log(updatedAge);

// // PARSEFLOOR //

// let marks = prompt("Enter your marks");
// let updatedMarks = parseFloat(marks);

// console.log(updatedMarks);

// // NUMBER //

// let num = prompt("Enter your random number just for fun");
// let updatedNum = Number(num);

// console.log(updatedNum);

// // CONVERT NUMBER TO STRING AND METHOD USE IS TOSTRING & STRING //

// // TO STRING METHOD //

// let gmail = prompt("Enter your GMAIL");
// let userGmail = gmail.toString();
// let lowerCase = gmail.toLowerCase();

// console.log(lowerCase);

// // STRING METHOD //

// let halChal = prompt("Kia hal he apke");
// let updatedHalChal = String(halChal);

// console.log(updatedHalChal);


// PARSEINT //

// let age = prompt("Enter your age");
// let numAge = parseInt(age);

// console.log(numAge);
// console.log(typeof numAge);


// // PARSEFLOAT //

// let marks = prompt("Enter you 9th marks");
// let userMarks = parseFloat(marks);

// console.log(userMarks);
// console.log(typeof userMarks);

// // STRING //

// let gmail = prompt("Enter your GMAIL");
// let userGmail = gmail.toLowerCase();

// console.log(userGmail);


// TO STRING //

// let msg = "OR KIA HAL HEN";
// let updatedMsg = msg.indexOf("A");

// console.log(updatedMsg);


// let pass = prompt("Enter Your Marks");


// if ( pass >= 90 && pass <= 100) {
//     alert("Grade: A")

// } else if ( pass >= 80 && pass <= 89) {
//     alert("Grade: B")

// } else if ( pass >= 60 && pass <= 79) {
//     alert("Garde: C")

// } else if ( pass >= 50 && pass <= 59) {
//     alert("Grade: D")

// } else if ( pass >= 0 && pass <= 49) {
//     alert("Grade: F")

// }


// for (let i = 1; i <= 10; i++) {
//     for (let j = 1; j <= 3; j++)
        
//         console.log(i, j);
    
// }



// let x = 10;

// for (let i = 1; i <= 4; i++) {

//     if ( x > 8) {
//          x = x + 2;
//     }
    
//     if ( x < 12) {
//          x = x * i;
//     }

//     console.log(x); 
    
// }

// QUESTION NO 1 //

// let cities = ["Karachi", "Peshawar", "Lahore", "Quetta"];

// for (let i = 0; i < cities.length; i++) {
//     console.log(cities[i]);
    
// }

// // QUESTION NO 1 //

// let temp = 35;

// if ( temp >= 30 ) {
//     console.log("It is hot");
    
// } else {
//     console.log("It is normal");
    
// }

// let rightNow = new Date();

// console.log(rightNow);


// let birth = new Date();
// let updatedYear = birth.setFullYear(2012);
// let printYear = birth.getFullYear();

// let month = birth.setMonth(3) + 1;
// let printMonth = birth.getMonth();

// let date = birth.setDate(26);
// let printDate = birth.getDate();

// console.log("BIRTH CERTIFICATE");


// console.log("YEAR:" +" "+ printYear +" "+ "MONTH:" +" "+ printMonth +" "+ "DATE:" +" "+ printDate);


// FUNCTION //

// function age(myAge) {
//     console.log(myAge);
    
// }
// age(18);

// function names(myName, myFatherName) {
//     console.log(myName, myFatherName);
    
// }

// names("Areeb", "Faizan");

// function number(numberOne, numberTwo) {
//     console.log(numberOne + numberTwo);
    
// }
// number(18, 23);

// function usingLoops() {
    
//     let cars = ["Toyota", "Corolla", "Honda", "Bmw", "Audi"];

//     for (let i = 0; i < cars.length; i++){

//         console.log(cars[i]);
        
//     }

// }

// usingLoops();

// function currentDate() {

//     let newDate = new Date();
//     let onlyYear = newDate.getFullYear();

//     let onlyMonths = newDate.getMonth() + 1;

//     let onlyDate = newDate.getDate();

//     console.log(onlyMonths +" "+ "/" +" "+  onlyDate +" "+ "/" +" "+ onlyYear);
    
// }

// currentDate();


// function name(myName, myFatherName) {
//     console.log(myName +" "+ myFatherName);
    
// }

// name("Areeb", "Faizan");

// function about() {
//     let userBirth = prompt("What year were you born?");
//     let userMonth = prompt("What month were you born?");
//     let userDate = prompt("What date were you born?");

//     console.log(parseInt(userBirth) +" "+ "/" +" "+ userMonth +" "+ "/" +" "+ parseInt(userDate));
    
// };

// about();

// let cars = ["Corolla", "Honda", "Civic", "Bmw", "Alto"];

// for (let i = 0; i < cars.length; i++) {

//     if (cars[i] === "Bmw") {
//         console.log("Car was found");
//         break;
        
//     } 
    
// };

// function num() {
//     let numOne = 9;
//     let numTwo = 15;

//     if (numOne < 15) {

//         numOne = numOne + 5 * 5;
        
//         if ( numTwo < 20) {
            
//             console.log(numTwo + numOne);
            

//         }
//     }

// }

// num(); // 49

// FUNCTION // 

// function myAge(age, name) {

//     age = prompt("Enter your age");
//     name = prompt("Enter your name");

//     console.log("Age:", parseInt(age));
//     console.log("Name:", name.toLowerCase());

// };
// myAge()

// FUNCTION //

// function numSquare(number) {
//     return number * number
    
// }

// console.log(numSquare(6));

// WHILE LOOP //

// let i = 1;

// // while (i <= 5) {
// //     console.log(i);

// //     i++;
// // }

// do {
//     console.log(i);
//     i++;

// } while(i <= 10);

// FUNCTION + WHILE LOOP



// function num(userNum) {
//     let i = 0;

//     while (i <= userNum) {
//         console.log(i);

//         i++;
        
//     }

// }
// num(5)

// function num(number) {

//     let i = 2

//     while (i <= number) {

//         if (i %2 === 0) {
            
//             console.log(i);
            
//         }

//         i++;
//     }
// };

// num(24)

// function sumNumbers(limit) {

//     let i = 1;
//     let sum = 0;

//     while (i <= limit) {
//         sum = sum + i;
//         i++;
//     }
//     return sum;
// }

// let result = sumNumbers(5);
// console.log(result);

// SWITCH //

// let arr = ["Corolla", "Honda", "Swift", "Mehran"];

// for(let car of arr) {

// switch (car) {

//     case "Corolla":
//         console.log("Yeah!");
//         break;
         
//     case "Alto":
//         console.log("Pakistan national car.");
//         break;

//     case "Civic":
//         console.log("Yeah yeah enjoy bro");
//         break;

//     // default :
//         // console.log("Keep it up bro! Inshallah one day.");
//         // break;
           
            
// }

// }

// function sumOfNum(limit) {

//     let i = 1;
//     let sum = 0;

//     while (i <= limit) {
//         sum = sum + i;
//         i++;
//     }
//     return sum;
// };

// let result = sumOfNum(5);
// console.log(result);


// DO WHILE REVISION //

// let arr = ["Areeb", "Umer", "Fazeel", "Hassan"];
// let i = 0;

// do{
//     console.log(arr[i]);
//     i++
    
// } while( i < arr.length );

// // DO WHILE  +  FUNCTION PRACTICE //

// function names(firstName, lastName) {

//     console.log(firstName +" "+ lastName);

//     let i = 1;

//     do{
//         console.log(i);
//         i++;
        
//     } while ( i <= 5 )

// }

// names("Areeb", "Ahmed")

// function num(limit) {

//     let i = 1;
//     let sum = 0;

//     do{

//         sum = sum + i
//         i++

//     } while ( i <= limit);

//     return sum
// } 
// num(5)

// let result = num(5)
// console.log(result);


// ODD NUMBER PRINT //

// function number(limit) {
//     let i = 0

//     do{

//         // console.log(i);
        
//         i++;

//            if ( i %2 !== 0 ) {

//         console.log(i);
        
//     }

//     } while (i <= limit);

 

// }
// number(20)

// WHILE + FUNCTION PRACTICE //


// function myFunction(arr) {
//     arr = ["Areeb", "Huzaifa", "Umer", "Fazeel", "Hassan"];
//     let i = 0

//     while( i < arr.length ) {

//         console.log(arr[i]);
//         i++
//     }

// }

// myFunction();

// function sumOfNum(numLimit) {

//     let i = 1;
//     let sum = 0;

//     while ( i <= numLimit ) {
//         sum = sum + i
//         i++

//     }
//     return sum
// }

// sumOfNum(5)

// let result = sumOfNum(5);
// console.log(result);


// ALERT //

// alert("Welcom to javascript");

// VARIABLE TO STRING //

// let favFood = "Biryani";

// alert(favFood);

// VARIABLE TO NUMBERS //

// let marks = 85;

// alert(marks);

// //

// DATE //

// let date = new Date("2027-8-15");

// console.log(date);

// let date = new Date("2027-08-15T10:30:00");

// console.log(date);

// QUESTION NO 1 //

// function userName(name) {

//     console.log("Hello" +" "+ name);
    
// }
// userName("Hassan")

// // QUESTION NO 2 //

// function addWords(one, two) {

//     console.log(one +" "+ two);
    
// }
// addWords("Hello", "World")

// // QUESTION NO 3 //

// function multiply(numOne, numTwo) {

//     return numOne * numTwo
// }

// multiply(3, 7)

// let result = multiply(3, 7);
// console.log(result);

// // QUESTION NO 4 //

// function calculateSquare(number) {

//     return number * number;

// }
// calculateSquare(6)

// let squareResult = calculateSquare(6);
// console.log(squareResult);

// // QUESTION NO 5 //

// function userAge(age) {

//     if ( age >= 18 ) {
        
//         return "You are eligible to vote";

//     } else {

//         return "You are not elibile to vote";

//     }

// }
// userAge(20)

// let ageResult = userAge(20);
// console.log(ageResult);

// // QUESTION NO 6 //

// function printNumbers(limit) {

//     for (let i = 1; i <= limit; i++) {

//         console.log(i);
        
//     }

// }
// printNumbers(5)

// // QUESTION NO 7 //

// let students = ["Areeb", "Umer", "Fazeel", "Hasnain"];

// function showStudents() {

//     for (let i = 0; i < students.length; i++) {

//         console.log(students[i]);
        
//     }

// }
// showStudents();


// ================================================== //



// QUESTION NO 1 //

// let cities = ["Karachi", "Islamabad", "Lahore", "Quetta", "Peshawar"];

// for (let i = 0; i < cities.length; i++) {

//     console.log(cities[i]);
    
// }

// // QUESTION NO 2 //

// let temperature = 35;

// if ( temperature >= 30 ) {
    
//     console.log("It is hot");

// } else {

//     console.log("It's normal");
    
// }

// // QUESTION NO 3 //

// let firstName = "Areeb";
// let lastName = "Ahmed";

// let fullName = firstName + " " + lastName;
// console.log(fullName);


// // QUESTION NO 4 //


// let price = 149.786;

// let limitedDec = price.toFixed(2);
// console.log(limitedDec);


// // QUESTION NO 5 //


// let numbers = [2 , 3 , 4 , 5 , 6];

// for (let i = 0; i < numbers.length; i++) {

//     if ( numbers[i] %2 === 0 ) {
        
//         console.log(numbers[i]);
        
//     }
// }


// // QUESTION NO 6 //


// let userAge = prompt("Enter your age");
// let ageConNum = parseInt(userAge);

// console.log(ageConNum);
// console.log(typeof ageConNum);


// // QUESTION NO 7 //


// let name = "areeb";
// let conIntoUpper = name.toUpperCase();

// console.log(conIntoUpper);


// // QUESTION NO 8 //


// for (let i = 1; i <= 3; i++) {

//     for (let j = 1; j <= 3; j++) {

//         console.log(i * j);
        
//     }

// };


// // QUESTION NO 9 //


// let nums = [5 , 10 , 7 , 39 , 9 , 20];

// for (let i = 0; i < nums.length; i++) {

//     if (nums[i] >= 10) {
        
//         console.log(nums[i]);
        
//     }

// };


// // QUESTION NO 10 //


// let sentence = "I love JAVASCRIPT";
// let senPosition = sentence.indexOf("JAVASCRIPT");

// console.log(senPosition);


// // QUESTION NO 11 //


// let number = 12.6;

// console.log(Math.round(number));
// console.log(Math.floor(number));
// console.log(Math.ceil(number));


// // QUESTION NO 12 //


// let ranNum = Math.floor(Math.random() * 20 ) + 1; 

// console.log(ranNum);


// // QUESTION NO 13 //


// let strNum = "45.75";
// let strConNum = parseFloat(strNum);

// console.log(strConNum);
// console.log(typeof strConNum);


// // QUESTION NO 14 //


// let students = ["Areeb", "Hassan", "Umer", "Fazeel"];
// let found = false;

// for (let i = 0; i < students.length; i++) {

//     if ( students[i] === "Hassan" ) {
        
//         found = true

//       if ( found === true ) {
        
//         console.log("Student Was Found");
        
//       }

//     }

// };


// // QUESTION NO 15 //


// let score = 90;


// if ( score >= 80 && score <= 100 ) {
    
//     console.log("Grade: A");
    
// } else if ( score >= 60 && score < 80 ) {

//     console.log("Grade: B");
    
// } else if ( score >= 40 && score < 60 ) {

//     console.log("Grade: C");
    
// } else {

//     console.log("Fail");
    
// };


// // QUESTION NO 16 //


// let myName = "Areeb";
// let namePos = myName.charAt(2);
// let lastPos = myName.charAt(4);


// console.log(namePos);
// console.log(lastPos);


// // QUESTION NO 17 //


// let friendsName = ["Areeb", "Hassan", "Fazeel", "Husnain", "Saad"];

// console.log(friendsName.push("Ashar"));
// console.log(friendsName.unshift("Abubakar"));

// console.log(friendsName);


// // QUESTION NO 18 //


// let ranNumbers = [10 , 20 , 30 , 40];

// let remLastEle = ranNumbers.pop();
// let remFirstEle = ranNumbers.shift();

// console.log(ranNumbers);


// // QUESTION NO 19 //


// let brands = ["Gucci", "Nike", "Polo", "Jordan", "Adidas", "Lenovo"];
// let remAndAdd = brands.splice(2, 2, "HP");

// console.log(brands);


// // QUESTION NO 20 //


// let myFullName = "Areeb Sheikh";
// let changeName = myFullName.replace("Sheikh" , "Ahmed");

// console.log(changeName);


// // QUESTION NO 21 //


// let isLoggedIn = true;

// if ( isLoggedIn === true ) {
    
//     console.log("Welcome");
//     console.log("Please Login");
    
    
// } else {

//     console.log("You are not eligible to login this website");
    

// }


// // QUESTION NO 22 //


// let myAge = 18;
// let hasPermission = true;

// if ( myAge >= 18 ) {
    
//     if ( hasPermission ) {
        
//         console.log("OH! you are eligile to this website");
        
//     }

// };


// // QUESTION NO 23 //


// let num = [10 , 20 , 30 , 40 , 50 , 60];

// for (let i = 0; i < num.length; i++) {

//     console.log(num[i]);
    
// };


// // QUESTION NO 24 //


// let mixUpperLower = "ArEeB ShEiKh";
// let lowerCase = mixUpperLower.toLowerCase();
// let repSen = mixUpperLower.replace("ArEeB ShEiKh" , "Areeb Ahmed")

// console.log(repSen);


// // QUESTION NO 25 //


// let ranNumberss = Number(prompt("Enter random number"));


// if ( ranNumberss >= 1 && ranNumberss <= 100) {
    
//     console.log("Positive:" +" "+ ranNumberss);
    
// } else if (ranNumberss >=  -100 && ranNumberss <= 0) {

//     console.log("Negative:" +" "+ ranNumberss);
    
// } else {

//     console.log("Zero");
    
// }


// // QUESTION NO 26 //


// let decimalNum = "15.56";
// let numConString = decimalNum.toString();

// console.log(numConString);
// console.log(typeof numConString);


// // QUESTION NO 27 //


// let names = ["Areeb", "Umer", "Fazeel", "Hassan"];
// let userFound = false

// for (let i = 0; i < names.length; i++) {

//     if ( names[i] === "Hassan" ) {
        
//         found = true
        
//         console.log("User Is Found");
        

//     }
// };


// // QUESTION NO 28 //


// for (let i = 1; i <= 3; i++) {

//     let row = "";

//     for (let j = 1; j <= 3; j++) {
//         row += "* ";
//     }

//     console.log(row);
// }


// // QUESTION NO 29 //


// let randomNum = Math.floor(Math.random() * 100) + 1;

// if ( randomNum > 50 ) {

//     console.log("Number is greater than 50");
    
// } else if ( randomNum <= 50 ) {

//     console.log("Number is less than or equal to 50");
    
// };


// // QUESTION NO 30 // // LAST QUESTION //


// let prices = prompt("Enter your price");
// let quantity = prompt("Enter your quantity");

// let multiply = prices * quantity;

// let limitedDecimal = multiply.toFixed(2);

// alert("Price:" +" "+ limitedDecimal);


// COMPLETED //


// function showName() {

//     let userName = prompt("Enter your name");

//     console.log("Hello" +" "+ userName);
    
// }


// function number() {

//     alert("2 + 2 =" + " "+ 4);
    
// }

// EVENT //

// function showName() {

//     let userName = prompt("Enter your name");

//     if ( userName === "Areeb" || userName === "areeb" ) {
        
//         alert("Kese ho" +" "+ userName);
        
//     } else if ( userName === "Faizan" || userName === "faizan" ) {

//         alert("Hi" +" "+ userName);
        
//     } else {

//         alert("Hello" +" "+ userName);
        
//     }

// };

// QUESTION NO 1 //

// function showMsg() {

//     alert("Welcome to this website");
    
// }

// QUESTION NO 2 //

// function showName() {
    
//     let userName = prompt("Enter your name");
//     let conIntoLower = userName.toLowerCase();

//     alert( "Hello" +" "+ conIntoLower )
    
// };

// function showName() {

//     let userName = document.getElementById("name").value
//     console.log(userName);
    

// }

// function num() {

//     let userPassword = document.getElementById("password").value
//     let conIntoNum = Number(userPassword);

//     console.log(conIntoNum);
    
// }

// function showName() {

//     let userName = document.getElementById("name").value;

//     console.log(userName);
    
// }

// function showPassword() {

//     let userPassword = document.getElementById("password").value;
//     let conIntoNum = Number(userPassword);

//     console.log(conIntoNum);
    
// }

// function showEmail() {

//     let userEmail = document.getElementById("email").value;
//     let conIntoLower = userEmail.toLowerCase();

//     console.log(conIntoLower);
    
// }


// function showName() {

//     let userName = document.getElementById("userName").value;
//     let conIntoLower = userName.toLowerCase();

//     console.log(conIntoLower);
    
// };

// function showPassword() {

//     let userPassword = document.getElementById("password").value;
//     let conIntoNum = Number(userPassword);

//     console.log(conIntoNum);
    
// };

// function showEmail() {

//     let userEmail = document.getElementById("email").value;
//     let conIntoLower = userEmail.toLowerCase();

//     console.log(conIntoLower);
    
// };

// function showCityName() {

//     let userCity = document.getElementById("city").value;

//     console.log(userCity);
    
// }

// function changeContent() {

//     let para = document.getElementById("title").innerHTML = "JavaScript DOM";
//     let img = document.getElementById("img").src = "image/images2.png"
// }

// function reChangeContent() {

//     let para = document.getElementById("title").innerHTML = "JavaScript";
//     let img = document.getElementById("img").src = "image/images.jpg"
// }

// SHOW NAME //

// function showName() {

//     let name = document.getElementById("userName").value;
//     document.getElementById("show-name").innerText = "Welcome" +" "+ name + "!";

// }

// FUNCTION BRO //

// function swipeImg(imgId, newImg) {

//     document.getElementById(imgId).src = newImg;

// } 

// function checkResult() {

//     let name = document.getElementById("students-name").value;

//     let english = Number(document.getElementById("eng-marks").value);
//     let urdu = Number(document.getElementById("urdu-marks").value);
//     let math = Number(document.getElementById("math-marks").value);
    

//     let total = english + urdu + math;

//     let percentage = ((total / 300) * 100).toFixed(2);

//     let grade;

//     if (percentage >= 96 && percentage <= 100) {
//         grade = "A++";

//     } else if (percentage >= 91) {
//         grade = "A+";

//     } else if (percentage >= 86) {
//         grade = "A";

//     } else if (percentage >= 81) {
//         grade = "B++";

//     } else if (percentage >= 76) {
//         grade = "B+";

//     } else if (percentage >= 71) {
//         grade = "B";

//     } else if (percentage >= 61) {
//         grade = "C+";

//     } else if (percentage >= 40) {
//         grade = "U";

//     } else {
//         grade = "F";
//     }

//     document.getElementById("result").innerText =
//         "Name: " +" "+ name +" "+
//         "Total: " +" "+ total +" "+ 
//         "Percentage: " +" "+ percentage +" "+ "%" +" "+
//         "Grade: " +" "+ grade;

//         let userName = document.getElementById("students-name").value;
//         document.getElementById("title").innerText = "Welcome" +" "+ userName + "!";
// };

// JAVASCRIPT //

// function checkResult() {

//     let name = document.getElementById("student-name").value;
//     document.getElementById("title").innerText = "Welcome" +" "+ name + "!";

//     let english = Number(document.getElementById("eng-marks").value);
//     let urdu = Number(document.getElementById("urdu-marks").value);
//     let math = Number(document.getElementById("math-marks").value);

//     let total = english + urdu + math;

//     let percentage = ((total / 300)* 100).toFixed(2);

//     let grade;

//         if (total > 300) {
//         grade = alert("Invalid Marks!")

    
//         }else if (percentage >= 96 && percentage <= 100) {
//         grade = "A++";

//         } else if (percentage >= 91) {
//         grade = "A+";

//         } else if (percentage >= 86) {
//         grade = "A";

//         } else if (percentage >= 81) {
//         grade = "B++";

//         } else if (percentage >= 76) {
//         grade = "B+";

//         } else if (percentage >= 71) {
//         grade = "B";

//         } else if (percentage >= 61) {
//         grade = "C+";

//         } else if (percentage >= 40) {
//         grade = "U";

//         } else {
//         grade = "F";

//         }

//            document.getElementById("result").innerText = 
//            "Name:" +" "+ name +" "+
//            "Total:" +" "+ total +" "+ "Percentage:" +" "+ percentage + "%" +" "+
//            "Grade:" +" "+ grade;


// };

// function resetResult() {

//     document.getElementById("student-name").value = "";
//     document.getElementById("eng-marks").value = "";
//     document.getElementById("urdu-marks").value = "";
//     document.getElementById("math-marks").value = "";

//     document.getElementById("result").innerText = "";
//     document.getElementById("title").innerText = "";

// };

// function changeImg() {
    
//     document.getElementById("headphone").src = "image/headphone1 - Copy.jpg";
//     document.getElementById("headphone").className = "newStyle";
// }

// document.getElementById("heading").style.color = "blue";

// let paragraph = document.getElementById("para");

// paragraph.style.backgroundColor = "black";
// paragraph.style.color = "white";
// paragraph.style.fontSize = "25px";


// let paragraph = document.getElementById("box");

// paragraph.style.width = "250px";
// paragraph.style.height = "150px";
// paragraph.style.backgroundColor = "blue";
// paragraph.style.color = "white";
// paragraph.style.padding = "20px";
// paragraph.style.border = "3px solid black";

// let card = document.getElementById("card");

// card.style.width = "300px";
// card.style.height = "200px";
// card.style.backgroundColor = "black";
// card.style.color = "white";
// card.style.fontSize = "25px";
// card.style.padding = "20px";
// card.style.margin = "30px";
// card.style.border = "2px solid white";

// let paragraphs = document.getElementsByTagName("p");

// for (let i = 0; i < paragraphs.length; i++) {

//     paragraphs[i].style.backgroundColor = "black";
//     paragraphs[i].style.color = "white";

// }

// function showBox() {

//     document.getElementById("title").innerHTML = "H'i Areeb";
//     document.getElementById("msg").innerHTML = "Hi My name is areeb i'am a beginner frontend developer!";
//     document.getElementById("box").className = "box";

// };

// function highNotice() {

//     let noticeBox = document.getElementById("important-notice");
//     let highNotice = noticeBox.getElementsByTagName("p");

//     for (let i = 0; i < highNotice.length; i++) {

//         highNotice[0].innerHTML = "School will remain closed on Friday.";
//         highNotice[1].innerHTML = "Submit your assignment before Monday.";
//         highNotice[2].innerHTML = "Annual sports day will be held next week.";

//         highNotice[i].style.backgroundColor = "black";
//         highNotice[i].style.color = "white";
//         highNotice[i].style.textAlign = "center";
//         highNotice[i].style.fontSize = "1.1rem";


//     }


// };

// let box = document.getElementById("box");

// for (let i = 0; i < box.children.length; i++) {

//     box.children[i]

// }

// let box = document.getElementById("box");

// for (let i = 0; i < box.children.length; i++) {

//     box.children[i].style.color = "white";
//     box.children[i].style.backgroundColor = "black";


// }

// function showPara() {

// let box = document.getElementById("box");

// for (let i = 0; i < box.children.length; i++) {

//     box.children[0].innerHTML = "HI AREEB";
//     box.children[1].innerHTML = "HI UMER";
//     box.children[2].innerHTML = "HI FAZEEL";
//     box.children[i].style.backgroundColor = "black";
//     box.children[i].style.color = "white";
//     box.children[0].style.color = "red";

// }

// };

// function showParagraph() {

//     let specificBox = document.getElementById("box-2");
//     let paraInsideBox = specificBox.getElementsByTagName("p");
    
//     for (let i = 0; i < paraInsideBox.length; i++) {

//         paraInsideBox[0].innerHTML = "HI AREEB";
//         paraInsideBox[1].innerHTML = "HI UMER";
//         paraInsideBox[2].innerHTML = "HI FAZEEL";
//         paraInsideBox[i].style.backgroundColor = "black";
//         paraInsideBox[i].style.color = "white";
//         paraInsideBox[1].style.color = "red";


// }

// };

// let heading = document.getElementById("title");

// function darkMode() {

//     if (document.body.style.backgroundColor === "black") {
        
//         document.body.style.backgroundColor = "white";
//         heading.style.color = "black";
//         document.getElementById("btn").innerText = "Dark Mode!";
        
//     } else {

//         document.body.style.backgroundColor = "black";
//         heading.style.color = "white";
//         document.getElementById("btn").innerText = "Light Mode!";

//     }

// };

// let heading = document.getElementById("title");

// function changeMode() {

//     if ( document.body.style.backgroundColor === "black" ) {
        
//         document.body.style.backgroundColor = "white";
//         heading.style.color = "black"
//         document.getElementById("btn").innerText = "Dark Mode!";
//         document.getElementById("btn").className = "button";

//     } else {

//         document.body.style.backgroundColor = "black";
//         heading.style.color = "white";
//         document.getElementById("btn").innerText = "Light Mode!";
//         document.getElementById("btn").className = "white-shadow";
//     }

// };


// function showResult() {

//     let name = document.getElementById("student-name").value;
//     document.getElementById("title").innerHTML = "Welcome" +" "+ name + "!"
//     let engMarks = Number(document.getElementById("eng-marks").value);
//     let mathMarks = Number(document.getElementById("math-marks").value);
//     let urduMarks = Number(document.getElementById("urdu-marks").value);

//     let total = engMarks + mathMarks + urduMarks;

//     let percentage = ((total / 300)* 100 ).toFixed(2);
//     let grade;

//     if (total > 300) {
//         grade = alert("Invalid Marks!")

    
//     }else if (percentage >= 96 && percentage <= 100) {
//         grade = "A++";

//     } else if (percentage >= 91) {
//         grade = "A+";

//     } else if (percentage >= 86) {
//         grade = "A";

//     } else if (percentage >= 81) {
//         grade = "B++";

//     } else if (percentage >= 76) {
//         grade = "B+";

//     } else if (percentage >= 71) {
//         grade = "B";

//     } else if (percentage >= 61) {
//         grade = "C+";

//     } else if (percentage >= 40) {
//         grade = "U";

//     } else {
//         grade = "F";

//     }

//     document.getElementById("Result").innerText = 
//     "Name:" +" "+ name +" "+
//     "Percentage:" +" "+ percentage + "%" +" "+
//     "Grade:" +" "+ grade +" "+
//     "Total:" +" "+ total;

// };

// let box = document.getElementById("box");


// console.log(box);

// let childNode = document.getElementById("box-2");
// let parentNode = childNode.parentNode;

// console.log(parentNode);

// let childNode = document.getElementById("child-box");
// let parentNode = childNode.parentNode;

// console.log(parentNode.childNodes);


// function checkNode() {

//     let mainBox = document.getElementById("box");
//     let boxNodes = mainBox.childNodes;

//     for (let i = 0; i < boxNodes.length; i++) {

//         if (boxNodes[i].nodeType === 1) {
            
//             console.log("Element Node:" +" "+ boxNodes[i].nodeName);
            
//         } else if (boxNodes[i].nodeType === 3) {

//             console.log("Text Node:" +" "+ boxNodes[i].nodeType);
            
//         } else if (boxNodes[i].nodeType === 8) {

//             console.log("Comment Node:" +" "+ boxNodes[i].nodeType);
            
//         }

//     }
// }

// checkNode();

// let button = document.getElementById("btn");
// let image = document.getElementById("photo");

// button.addEventListener("click", function () {

//     image.src = "image/headphone1 - Copy.jpg";
//     console.log("Image Change!");
    

// });

// let button = document.getElementById("btn-two");

// button.addEventListener("click", function () {

//     document.getElementById("heading").innerHTML = "H'i Areeb";
//     document.getElementById("msg").innerHTML = "H'i my name is areeb";
//     document.getElementById("box").className = "box";
//     let pic = document.getElementById("img");

//     pic.src = "image/headphone - Copy.jpg";
//     pic.style.display = "block";

// })


// let photo = document.getElementById("img");
// photo.setAttribute("alt", "My Photo!");
// photo.setAttribute("src", "image/headphone - Copy.jpg");

// JAVASCRIPT //

// let button = document.getElementById("btn");
// let image = document.getElementById("photo");
// let heading = document.getElementById("title");

// button.addEventListener("click", function () {

//     image.src = "image/headphone1 - Copy.jpg";
//     heading.innerHTML = "Image Changed!"
    
// });

// let box = document.getElementById("box");
// let button = document.getElementById("btn");
// let image = document.getElementById("photo");
// let message = document.getElementById("msg");
// let heading = document.getElementById("title");

// button.addEventListener("click" , function () {

//     heading.innerHTML = "Hi areeb";
//     message.innerHTML = "Hi I'am areeb and I'am frontened developer!";
//     image.src = "image/headphone1 - Copy.jpg";
//     box.className = "box";

//     image.style.display = "block";
// });

// let image = document.getElementById("img");
// image.setAttribute("src", "image/headphone1 - Copy.jpg");
// image.setAttribute("alt", "new Image!");

// let button = document.getElementById("btn");
// let showName = document.getElementById("title");

// button.addEventListener("click" , function () {

//     let userName = document.getElementById("user-name").value;
//     showName.innerHTML = "Welcome" +" "+ userName + "!";
    
// })

// let button = document.getElementById("calculate");
// let error = document.getElementById("error");
// let quantity = document.getElementById("quantity");

// button.addEventListener("click" , function () {

//     if (quantity.value === "" || Number(quantity.value <= 0)) {

//         error.innerHTML = "Plaese enter valid number!";
//         return;
        
//     }

//     error.innerHTML = "";

//     let price = 250;
//     let total = price * Number(quantity.value);

//     if (total >= 1000) {
        
//         let discount = total * 0.10;
//         let bill = total - discount;

//         console.log("Discount:" +" "+ discount);
//         console.log("Total Bill:" +" "+ bill);
        
//     } else {

//         console.log("Discount: Rs: 0");
//         console.log("Total Bill:" +" "+ total);
        
//     }

// });

// let button = document.getElementById("gen-ran-number");
// let showNumber = document.getElementById("show-number");

// button.addEventListener("click" , function () {

//     let randomNumber = Math.floor(Math.random()* 100 + 1);
    
//     if (randomNumber > 50) {
        
//         showNumber.innerHTML = "Number greater than 50:";

//     } else if (randomNumber <= 50) {

//         showNumber.innerHTML = "Number Less than 50:";

//     }
// });

// JAVASCRIPT //

// let heading = document.getElementById("title");
// let quantity = document.getElementById("quantity");
// let error = document.getElementById("error");
// let button = document.getElementById("calculate");

// button.addEventListener("click" , function() {

//     if (quantity.value === "" || Number(quantity.value <= 0)) {
        
//         error.innerHTML = "Invalid Number Please Try Again!";
//         return;

//     }

//     error.innerHTML = "";

//     let price = 250;
//     let total = price * Number(quantity.value);

//     if (total >= 1000) {
        
//         let discount = total * 0.10;
//         let totalBill = total - discount;

//         console.log("Discount:" +" "+ "Rs:"+ discount);
//         console.log("Total Bill:" +" "+ "Rs:"+  totalBill);
        
//     } else {

//         console.log("Discount Rs: 0");
//         console.log("Total Bill:" +" "+ "Rs:"+  total);
        
        
//     }


// });


// let paragraph = document.getElementById("paragraph");
// let anchor = document.getElementById("anchor");

// anchor.addEventListener("click" , function () {

//     let items = document.createElement("p");
//     items.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Et debitis molestias architecto velit natus officiis ad, error accusantium accusamus. Porro sapiente vel, soluta quasi fugit necessitatibus adipisci dignissimos officiis modiIste hic, necessitatibus natus pariatur ipsam esse quibusdam deleniti voluptatum voluptates magni commodi reiciendis assumenda cum quos, qui quas est. Laborum blanditiis accusamus eum aperiam placeat voluptatibus fugit fugiat saepe?Natus animi, ad ullam laborum ut dolores repellat optio libero voluptatibus nulla molestiae fuga voluptas porro ratione tempore fugit quam, dolorem delectus illum quis! Fuga aut minus a adipisci. Odit!";

//     paragraph.appendChild(items);
    
// });


// JAVASCRIPT //

// let input = document.getElementById("user-data");
// let userList = document.getElementById("cart");
// let button = document.getElementById("task-btn");

// button.addEventListener("click" , function () {

//     let items = document.createElement("li");
//     items.textContent = input.value;
//     userList.appendChild(items);

// });

// let button = document.getElementById("signup");
// let userName = document.getElementById("user-name");
// let userPassword = document.getElementById("user-password");
// let error = document.getElementById("error");

// button.addEventListener("click" , function () {

    

//     if (userName.value === "" || userPassword.value === "") {

//         alert("Please Enter Your Name & Password!");
//         return;

//     } else {

//         userName.value = "";
//         userPassword.value = "";

//         window.location.href = "home.html";

//     }


// })


// let firstInput = document.getElementById("input-one");
// let secondInput = document.getElementById("input-two");

// console.log( firstInput.hasAttribute("required"));
// console.log(secondInput.hasAttribute("required"));


// let input = document.getElementById("user-value");
// let ul = document.getElementById("user-data");
// let button = document.getElementById("tsk-btn");

// button.addEventListener("click" , function () {

//     let items = document.createElement("li");
//     items.textContent = input.value;
//     ul.appendChild(items);
//     input.value = " ";

//     let cross = document.createElement("i");
//         cross.className = "fa-solid fa-trash";
//         items.appendChild(cross);
//         cross.style.cursor = "pointer";
    
//     cross.addEventListener("click" , function () {

//         items.remove();

//     });

// });

// JAVASCRIPT // OBJECT //

// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web Development",
//     city: "Karachi",
//     friend: "Umer"

// };

// console.log(student["name"]);
// console.log(student["city"]);
// console.log(student["age"]);
// console.log(student["course"]);
// console.log(student["friend"]);

// console.log(typeof student);


// let student = {

//     name: "Areeb",
//     age: 17,
//     course: "Web development",
//     city: "New Karachi",
//     friend: "Umer"

// };

// console.log(student.name);
// console.log(student.age);
// console.log(student.course);
// console.log(student.city);
// console.log(student.friend);


// JAVASCRIPT //


//     let button = document.getElementById("btn");


// button.addEventListener("click" , function() {

//     let eng = Number(document.getElementById("eng-marks").value);
//     let urdu = Number(document.getElementById("urdu-marks").value);
//     let math = Number(document.getElementById("math-marks").value);
//     let error = document.getElementById("error");
//     let result = document.getElementById("result")


//     let total = eng + urdu + math;
//     let percentage = ((total / 300)* 100).toFixed(2);

//     if (total > 300 || total == "") {
        
//         error.innerHTML = "Invalid Number Please Try Again!";
//         return;

//     }

//     error.innerHTML = "";


//      let grade;

//      if (total > 300) {
//          grade = alert("Invalid Marks!")

  
//      }else if (percentage >= 96 && percentage <= 100) {
//          grade = "A++";

//      } else if (percentage >= 91) {
//          grade = "A+";

//      } else if (percentage >= 86) {
//          grade = "A";

//      } else if (percentage >= 81) {
//          grade = "B++";

//      } else if (percentage >= 76) {
//          grade = "B+";

//      } else if (percentage >= 71) {
//          grade = "B";

//      } else if (percentage >= 61) {
//         grade = "C+";

//      } else if (percentage >= 40) {
//          grade = "U";

//      } else {
//          grade = "F";

//      }

//     result.innerHTML = 
//     "Percentage:" +" "+ percentage + "%" +" "+
//     "Grade:" +" "+ grade +" "+
//     "Total:" +" "+ total;

//     let name = document.getElementById("name").value;
//     let title = document.getElementById("title");

//     title.innerHTML = "Welcome" +" "+ name;

    
// });


// let button = document.getElementById("calculate");

// button.addEventListener("click" , function() {

//     let quantity = document.getElementById("quantity");
//     let error = document.getElementById("error");

//     if ( quantity.value == " " || Number(quantity.value <= 0)) {
        
//         error.innerHTML = "Invalid Number Please Try Again!";
//         return;

//     }

//     error.innerHTML = " ";

//     let price = 250;
//     let total = price * Number(quantity.value);

//     if (total >= 1000) {
        
//         let discount = total * 0.10;
//         let totalBill = total - discount;

//         console.log("Discount:" +" "+ discount);
//         console.log("Total Bill:" +" "+ totalBill);
        
//     } else {

//         console.log("Discount Rs: 0");
//         console.log("Total Bill:" +" "+ total);
        
//     };

//     quantity.value = " ";
// });


// let student = {

//     name: prompt("Enter Your Name:"),
//     age: 14,

//     showName: function () {

//         console.log("Student Name:" +" "+ this.name);
//         console.log("Student Age:" +" "+ this.age);
        
//     },
// };

// student.showName();
// console.log(student.name);
// console.log(student.age);


// let student = {

//     name: "Areeb",
//     age: 14

// };

// delete student.name;
// delete student.age;

// student.city = "Karachi";
// student.friend = "Umer";

// let propertyExist = "friend" in student;

// console.log(student.friend);
// console.log(propertyExist);

// console.log(student);


// let student = {

//     name: "Areeb",
//     age: 14,
//     city: "Karachi",
//     friend: "Umer",

// };

// delete student.age;

// student.course = "Web Development"

// console.log("friend" in student);
// console.log("age" in student);
// console.log(student);

// JAVASCRIPT //

// let student = {

//     name: prompt("Enter Your Name:"),
//     age: 14,

//     showProfile: function() {

//         console.log("Your Name:" +" "+ this.name);
//         console.log("Your Age:" +" "+ this.age);
        
//     }
// };

// student.showProfile();



// let country = {

//     country1: "Pakistan",
//     country2: "India",
//     country3: "Phalestine"

// };

// delete country.country2;

// country.country4 = "Saudi Arabia";

// console.log(country);


// JAVASCRIPT //

// let productInfo = {

//     name: "Cappucinu",
//     price: 750,
//     brand: "Starbucks",
//     catogary: "coffee"

// };

// console.log(productInfo.name);

// productInfo.discount = 75;
// delete productInfo.brand;

// console.log("brand" in productInfo);

// console.log(productInfo);


// let student = {

//     name: "Areeb",
//     age: 14,
//     city: "Karachi",

//      changeCity: function() {

//         this.city = "Lahore";
//     },

//     changeAge: function() {

//         this.age = 15

//     },

//     changeName: function() {

//         this.name = "Ahmed";

//     },

//     resetProfile: function() {

//         this.name = "Areeb";
//         this.age = 14;
//         this.city = "Karachi";

//     },

//     deleteCity: function() {

//         delete this.city;

//     },

//     addCity: function() {

//         this.city = "Karachi";

//     },

//     checkCity: function() {

//         let exist = "city" in student;
        
//         console.log(exist);

//     },

//     showProfile: function() {

//         console.log("Your Name:" +" "+ this.name);
//         console.log("Your Age:" +" "+ this.age);
//         console.log("Your City:" +" "+ this.city);
        
//     },


// };

// student.changeName();
// student.changeAge();
// student.changeCity();
// student.resetProfile();
// student.deleteCity();
// student.addCity();
// student.showProfile();

// console.log("city" in student);
// student.checkCity();


// JAVASCRPIT //    

// let title = document.getElementById("title");
// let message = document.getElementById("msg");
// let city = document.getElementById("city");
// let button = document.getElementById("btn");

// let student = {

//     name: prompt("Enter Your Name:"),
//     age: 14,
//     city: "New Karachi",

//     showProfile: function() {

//         title.textContent = "Welcome" +" "+ this.name + "!";
//         message.textContent = this.age;
//         city.textContent = this.city;

//     },

//     changeCity: function() {

//         if ( this.city === "New Karachi" ) {
            
//             this.city = "Lahore";
//             city.textContent = this.city;

//         } else if ( this.city === "Lahore" ) {

//             this.city = "New Karachi";
//             city.textContent = this.city;

//         };

//     },

// };

// student.showProfile();

// button.addEventListener("click" , function () {

//     student.changeCity();

// });


// let button = document.getElementById("btn");


// button.addEventListener("click" , function() {

//     if ( document.body.style.backgroundColor === "black" ) {
        
//         document.body.style.backgroundColor = "white";
//         button.innerText = "Dark Mode!";

//     } else{

//         document.body.style.backgroundColor = "black";
//         button.innerText = "Light Mode!";

//     };

// });



// let mobileInfo = {

//     brand: "Samsung",
//     quantity: 2,

//     moreInfo: function(model , price) {

//         return{
//             model: model,
//             price: price
//         }

//     },

// };

// let result = mobileInfo.moreInfo("Smasung Galaxy S25" , 120000)

// console.log(result.model);
// console.log(result.price)


// let mobileInfo = {

//     brand: "Samsung",
//     quantity: 2,

//     moreInfo: function(model , price) {

//         return{
//             model: model,
//             price: price
//         }
//     },

// };

// let result = mobileInfo.moreInfo("Samsung Galaxy S25 ultra" , 120000);

// console.log("Mobile Model:" +" "+ result.model);
// console.log("Mobile Priice:" +" "+ result.price);


// let foodBill = {

//     item: "pizza",
//     price: 1200,

//     deliveryCharges: function(deliveryPrice) {

//         console.log("Delivery Charges:" +" "+ Number(deliveryPrice) );
//         console.log("Total Bill:" +" "+ Number(this.price + deliveryPrice));
        
//     },

// };

// foodBill.deliveryCharges(120);


// let button = document.getElementById("btn");

// button.addEventListener("click" , function() {

//     if (document.body.style.backgroundColor === "black") {
        
//         document.body.style.backgroundColor = "white";
//         button.innerText = "Dark Mode!"

//     } else {

//         document.body.style.backgroundColor = "black";
//         button.innerText = "Light Mode!";

// //     };

// // });

// // let faltu = {

// //     name: "Areeb"

// // };

// // faltu.brother = "Huzaifa";

// // console.log(faltu);


// // GPT BHAI ZINDABAD //

// let studentInfo = {

//     name: "Areeb",
//     age: 14,

//     showDetail: function(course , city) {

//         return{
//             course: course,
//             city: city
//         }
//     }
// };

// let result = studentInfo.showDetail("Web Development" , "Karachi");

// console.log("Student Course:" +" "+ result.course);
// console.log("Student City:" +" "+ result.city);

// // QUESTION NO 2 //


// let shoppingCart = {

//     item: "Laptop",
//     quantity: 2,
//     price: 85000,

//     calulateBill: function(discount) {

//         return{

//         total: this.quantity * this.price,

//         discountPrice: discount,

//         finalBill: (this.quantity * this.price) - discount
    
//         }

//     }
// };


// let calculateBill = shoppingCart.calulateBill(4999);

// console.log("Total Bill:" +" "+ calculateBill.finalBill);

// console.log("Discount:" +" "+ calculateBill.discountPrice);

// // QUESTION NO 3 // TRICKY QUESTION BABY //

// let shoppingStore = {

//     product: "Headphone",
//     quantity: 3,
//     price: 5000,

//     purchase: function(deliveryCharges , discount) {

//         return{

//             total: this.price * this.quantity,
//             discount: discount,
//             totalBill: (this.price * this.quantity) + deliveryCharges - discount,

//         }
//     },

// };

// let purchased = shoppingStore.purchase(200 , 500);

// console.log("Discount:" +" "+ purchased.discount);
// console.log("Total bill + Delivery Charges:" +" "+ purchased.totalBill);


// let shoppingStore = {

//     item: "Headphone",
//     price: 5999,
//     qunatity: 3,

//     purchase: function(deliveryCharges , discount) {

//         return{
            
//             total: (this.price * this.qunatity),
//             discount: discount,
//             DeliveryCharges: deliveryCharges,
//             totalBill: (this.price * this.qunatity) + deliveryCharges - discount
            
//         }
//     },

// };


// let result = shoppingStore.purchase(200 , 500);

// console.log("Discount:" +" "+ result.discount);
// console.log("Delivery Charges:" +" "+ result.DeliveryCharges);
// console.log("Total Bill + Delivery Charges:" +" "+ result.totalBill );


// let button = document.getElementById("btn");

// button.addEventListener("click" , function () {

//     let title = document.getElementById("title");
//     let input = document.getElementById("data");

//     title.innerText =  "Welcome" +" "+ input.value +" "+ "Beta!";

//     input.value = " ";
// });


// JAVASCRIPT //

// function Student(name , age , course) {

//     this.name = name;
//     this.age = age;
//     this.course = course;

//     this.introduce = function() {

//         console.log("Student Name:" +" "+ this.name);
//         console.log("Student Age:" +" "+ this.age);
        
//     };

// }; 

// let courseOne = new Student("Areeb" , 14 , "Web Developmnet");
// let courseTwo = new Student("Umer" , 15 , "JavaScript");

// console.log(courseOne);
// console.log(courseTwo);
// courseOne.introduce();


// function Car(brand , model , year) {

//     this.brand = brand;
//     this.model = model;
//     this.year = year;

//     this.showDetail = function () {

//         console.log(this.brand + "," +" "+  this.model +" "+ this.year);
        
//     };

//     this.changeYear = function(newYear) {
        
//         this.year = newYear;
//         this.brand = brand;
//         this.model = model;

//         console.log(this.brand + "," +" "+  this.model +" "+ this.year);
        
//     }

// };

// let carDetails = new Car("Toyota" , "Corolla" , 2024);
// let carDetailsTwo = new Car("Honda" , "Civic" , 2022);

// carDetails.changeYear(2020);

// carDetailsTwo.showDetail();

// let input = document.getElementById("user-value");
// let ul = document.getElementById("user-data");
// let button = document.getElementById("task-btn");

// button.addEventListener("click" , function() {

//     let items = document.createElement("li");
//     items.textContent = input.value;
//     ul.appendChild(items);

//     input.value = "";

//     let cross = document.createElement("i");
//     cross.className = "fa-solid fa-trash";
//     items.appendChild(cross);
//     cross.style.cursor = "pointer"

//     cross.addEventListener("click" , function() {

//         items.remove();

//     });

// });


// let button = document.getElementById("calculate--btn");


// button.addEventListener("click" , function() {

// let input = document.getElementById("quantity");
// let error = document.getElementById("error");

//     if (input.value === "" || Number(input.value <= 0)) {
        
//         error.innerText = "Error Please Valid Number Enter!";
//         return error;

//     };

//     error.innerText = "";

//     let price = 250;
//     let total = price * Number(input.value);

//     if ( total >= 1000 ) {
        
//         let discount = total * 0.10;
//         let totalBill = total - discount;

//         console.log("Discount:" +" "+ discount);
//         console.log("Total Bill:" +" "+ totalBill);
        
//     } else {

//         console.log("Dscount: 0 RS");
//         console.log("Total Bill:" +" "+ total);
        
//     };
    
// });


// function Car(brand , model , year) {

//     this.brand = brand;
//     this.model = model;
//     this.year = year;

//     this.showDetails =  function(){

//         console.log(this.brand +" "+ this.model +" "+ this.year);
        
//     };

//     this.changeYear = function(newYear) {

//         this.year = newYear;

//         console.log(this.brand +" "+ this.model +" "+ this.year);
        
//     };

// };

// let deatailOne = new Car("Toyota," , "Corolla" , 2025);
// let deatailTwo = new Car("Honda," , "Civic" , 2018);

// deatailOne.changeYear(2025);
// deatailTwo.changeYear(2022);


// function Car(brand , model , year) {

//     this.brand = brand;
//     this.model = model;
//     this.year = year;

//     this.showDetail = function() {

//         console.log(this.model +" "+ this.model +" "+ this.year);
        
//     };

//     this.changeYear = function(newYear) {

//         this.year = newYear;

//         console.log(this.brand +" "+ this.model +" "+ this.year);
        
//     };

// };

// let result = new Car("Toyota," , "Supra" , 2024);
// let resultTwo = new Car("Honda," , "Civic" , 2018);

// result.changeYear(2026);
// resultTwo.changeYear(2024);


// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web Development",

//     introduce: function() {

//         console.log("Student Name:" +" "+ this.name);
//         console.log("Student Age:" +" "+ this.age);
//         console.log("Student Course:" +" "+ this.course);
        
//     },

// };

// student.introduce();



// let shoppingStore = {

//     item: "Headphone",
//     quantity: 2,
//     price: 4599,

//     purchase: function(deliveryCharges , discount) {

//         return{

//             discount: discount,
//             deliveryCharges: deliveryCharges,
//             totalBill: (this.quantity * this.price) + deliveryCharges - discount

//         }
//     },

// };

// let result = shoppingStore.purchase(200 , 350);

// console.log("Discount:" +" "+ result.discount);
// console.log("Delivery Charges:" +" "+ result.deliveryCharges);
// console.log("Total Bill:" +" "+ result.totalBill);


// let button = document.getElementById("btn");
// let heading = document.getElementById("title");

// button.addEventListener("click" , function() {

//     if (document.body.style.backgroundColor === "black") {
        
//         document.body.style.backgroundColor = "white";
//         button.innerText = "Dark Mode!";
//         heading.style.color = "black"

//     } else {

//         document.body.style.backgroundColor = "black";
//         button.innerText = "Light Mode!";
//         heading.style.color = "white";

//     };

// });


// function Car(brand , model) {

//     this.brand = brand;
//     this.model = model;

// };

// Car.prototype.showDetail = function() {

//     console.log(this.brand +" "+ this.model);
    
// };



// let car1 = new Car("Toyota," , "Supra");
// let car2 = new Car("Honda," , "Civic");

// Car.prototype.changeBrand = function(newBrand) {

//     this.brand = newBrand;
//     this.showDetail();
    
// };

// car1.changeBrand("BMW");

// car1.showDetail();
// car2.showDetail();


// let person = {

//     name: "Areeb",
//     city: "Karachi"

// };

// let student = Object.create(person);
// student.course = "Web Development"

// console.log(person.isPrototypeOf(student));
// console.log(student.hasOwnProperty("name"));


// let animal = {

//     type: "Animal"

// };

// let dog = Object.create(animal);

// dog.breed = "German Sheperd";
// dog.type = "Dog";

// console.log(animal.hasOwnProperty("type"));
// console.log(dog.hasOwnProperty("type"));

// console.log(dog.type);
// console.log(animal.type);
// console.log(dog.breed);


// function Player(name , price) {

//     this.name = name;
//     this.price = price;
    
// };

// let players = [new Player("Basic" , 1000) , new Player("Premium" , 3000) , new Player("Gold" , 5000)];

// players.push(new Player("Diamond" , 10000))

// console.log(players);


// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web Development"

// };

// let objectData = `My Name Is ${student.name}
// My Age Is ${student.age}
// I Am Learning ${student.course}`;

// console.log(objectData);


// let userInfo = ["Areeb" , 14 , "Web Development"];

// let arrData = `My Name Is ${userInfo[0]}
// My Age Is ${userInfo[1]}
// I Am Learning ${userInfo[2]}`;

// console.log(arrData);


// function Player(name , price) {

//     this.name = name;
//     this.price = price;

// }

// Player.prototype.showDetail = function() {

//     console.log(`Player Name: ${this.name}`);
//     console.log(`Player Price: ${this.price}`);
    
// };

// let player1 = new Player("Basic" , 1000);
// let player2 = new Player("Premium" , 2000);
// let player3 = new Player("Gold" , 5000);

// player1.showDetail();
// player2.showDetail();
// player3.showDetail();


// 1. Why do we need Prototype? //

// Hum Prototype ka use isliye karte hain taake multiple objects ek hi property ya method share kar saken. Isse har object ke liye same method ki separate copy banane ki zaroorat nahi hoti aur memory save hoti hai. //


// 2. Constructor mein Prototype kaise use karte hain? //

// Jab hum Constructor Function banate hain, toh uske prototype ke saath dot notation use karke method add kar sakte hain. //

// EXAMPLE //

// Player.prototype.showDetail = function() {

//     console.log(this.name);
    
// };


// function Player(name , price) {

//     this.name = name;
//     this.price = price;

// };

// Player.prototype.showDetail = function() {

//     console.log(`Player name: ${this.name}`);
//     console.log(`Player Price: ${this.price}`);
    
// };

// let playerOne = new Player("Basic" , 1000);
// let playerTwo = new Player("Premium" , 2000);
// let playerThree = new Player("Gold" , 5000);

// playerOne.showDetail();
// playerTwo.showDetail();
// playerThree.showDetail();


// let number = 13.3;

// console.log(Math.floor(number)); // 13
// console.log(Math.round(number)); // 13
// console.log(Math.ceil(number)); // 14

// let number = (Math.random() * 100).toFixed(2);

// console.log(Number(number));
// console.log(Number(Math.round(number).toFixed(2)));
// console.log(Number(Math.floor(number).toFixed(2)));
// console.log(Number(Math.ceil(number).toFixed(2)));



// function Player(name , price) {

//     this.name = name;
//     this.price = price;

// };

// let players = [new Player("Basic" , 1000) , new Player("Premium" , 2000) , new Player("Gold" , 5000)];

// players.push(new Player("Diamond" , 8000));

// console.log(players);

// // ==================================== //


// let student = {

//     name: "Areeb",
//     course: "Web Development"

// };

// let objectData = `My name is ${student.name}
// I am learning ${student.course}`;

// console.log(objectData);


// let arr = ["Areeb" , 14 , "Web Development"];

// let arrData = `My name is ${arr[0]}
// My age is ${arr[1]}
// I am learning ${arr[2]}`;

// console.log(arrData);

// // ==================================== //

// // EXAMPLE //


// function Student(name) {

//     this.name = name;

// };

// Student.prototype.showDetail = function() {

//     console.log(`My name is ${this.name}`);
    
// };

// let studentOne = new Student("Areeb");
// let studentTwo = new Student("Umer");
// let studentThree = new Student("Fazeel");

// studentOne.showDetail();
// studentTwo.showDetail();
// studentThree.showDetail();


// function Player(name , price) {

//     this.name = name;
//     this.price = price;

// };

// let players = [new Player("Basic" , 1000) , new Player("Premium" , 2000) , new Player("Gold" , 5000)];

// players.push(new Player("Diamond" , 10000));

// console.log(players);



// // ================================ //


// let student = {

//     name: "Areeb",
//     course: "Web Development",
//     age: 14

// };

// let objData = `My name is ${student.name}
// My age is ${student.age}
// I am learning ${student.course}`;

// console.log(objData);


// let arr = ["Umer" , 14 , "Web Development"];

// let arrData = `My name is ${arr[0]}
// My age is ${arr[1]}
// I am learning ${arr[2]}`;

// console.log(arrData);


// // EXAMPLE //


// function Student(name , age) {

//     this.name = name;
//     this.age = age;

// };

// Student.prototype.showDetail = function() {

//     console.log(`My name is ${this.name}`);
//     console.log(`My age is ${this.age}`);
    
// };

// let studentOne = new Student("Areeb" , 14);
// let studentTwo = new Student("Umer" , 15);
// let studentThree = new Student("Fazeel" , 15);

// studentOne.showDetail();
// studentTwo.showDetail();
// studentThree.showDetail();


// JAVASCRIPT //


// function Player(name , price) {

//     this.name = name;
//     this.price = price;

// };

// let players = [new Player("Basic" , 1000) , new Player("Premium" , 2000) , new Player("Gold" , 5000)];

// players.push(new Player("Diamond" , 10000));

// console.log(players);

// console.log(players[0]);


// // ================================== //


// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web Development"

// };

// let objData = `My name is ${student.name}
// My age is ${student.age}
// I am learning ${student.course}`;

// console.log(objData);


// // ARRAY //

// let userInfo = ["Areeb" , 14 , "Web Development"];

// let arrData = `My name is ${userInfo[0]}
// My age is ${userInfo[1]}
// I am learning ${userInfo[2]}`;

// console.log(arrData);


// // ================================== //


// function Student(name , course) {

//     this.name = name;
//     this.course = course;

// };

// Student.prototype.ShowDetail = function() {

//     console.log(`My name is ${this.name}`);
//     console.log(`I am learning ${this.course}`);
    
// };


// let studentOne = new Student("Areeb" , "Web Development");
// let studentTwo = new Student("Umer" , "Web Development");
// let studentThree = new Student("Fazeel" , "sir ka dimag khana");

// studentOne.ShowDetail();
// studentTwo.ShowDetail();
// studentThree.ShowDetail();


// let anchor = document.getElementById("anchor");

// anchor.addEventListener("click" , function() {

//     location.href = "https://www.google.com/";

// });


// let animal = {

//     type: "Dog"

// };

// let dog = Object.create(animal);

// dog.breed = "German Shephard";

// console.log("type" in dog);

// console.log(dog.hasOwnProperty("type"));

// console.log(typeof dog.breed);


// let button = document.getElementById("btn");

// button.addEventListener("click" , function() {

//     location.href = "https://www.google.com/";

// });


// function Student(name , course) {

//     this.name = name;
//     this.course = course;

// };

// Student.prototype.showDeatail = function() {

//     console.log(`My name is ${this.name}
// I am learning ${this.course}`);
    
// };

// let studentOne = new Student("Areeb" , "Web Development");
// let studentTwo = new Student("Umer" , "Web Development");
// let studentThree = new Student("Fazeel" , "Editing");

// studentOne.showDeatail();
// studentTwo.showDeatail();
// studentThree.showDeatail();


// JAVASCRIPT //


// function Player(name , price) {

//     this.name = name;
//     this.price = price;

//     this.showDetail = function() {

//         console.log(`My name is ${this.name}
// This price ${this.price}`);
        
//     }
// };

// let playerOne = new Player("Basic" , 1000);
// let playerTwo = new Player("Premium" , 2000);
// let playerThree = new Player("Gold" , 5000);

// playerOne.showDetail();
// playerTwo.showDetail();
// playerThree.showDetail();


// // =========================== //


// function Student(name , age) {

//     this.name = name;
//     this.age = age;

// };

// Student.prototype.showDetail = function(){

//     console.log(`My name is ${this.name}
// My age is ${this.age}`);
    
// };

// let studentOne = new Student("Areeb" , 14);
// let studentTwo = new Student("Umer" , 15);
// let studentThree = new Student("Fazeel" , 15);

// studentOne.showDetail();
// studentTwo.showDetail();
// studentThree.showDetail();

// console.log(typeof studentOne.showDetail);


// let button = document.getElementById("btn");

// button.addEventListener("click" , function() {

//     location.href = "https://www.google.com/";

// });

// let anchor = document.getElementById("anchor");

// anchor.addEventListener("click" , function() {

//     location.href = "https://www.google.com/";

// });


// function Player(name , price) {

//     this.name = name;
//     this.price = price;

//     this.showDetail = function() {

//         console.log(`Quality: ${this.name}`);
//         console.log(`Price: ${this.price}`);
        
//     };

// };


// let players = [new Player("Basic" , 1000) , new Player("Premium" , 2000) , new Player("Gold" , 5000)];
// players.push(new Player("Diamond" , 10000));

// console.log(players);


// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web Development"

// };

// let objData = `My name is ${student.name}
// My age is ${student.age}
// I am learning ${student.course}`;

// console.log(objData);


// let arr = ["Umer" , 15 , "Web Development"];

// let arrData = `My name is ${arr[0]}
// My age is ${arr[1]}
// I am learning ${arr[2]}`;

// console.log(arrData);


// function Student(name , age) {

//     this.name = name;
//     this.age = age;

// };

// Student.prototype.showDetail = function() {

//     console.log(`My name is ${this.name}
// My age is ${this.age}`);
    
// };

// let studentOne = new Student("Areeb" , 14);
// let studentTwo = new Student("Umer" , 16);
// let studentThree = new Student("Fazeel" , 15);

// studentOne.showDetail();
// studentTwo.showDetail();
// studentThree.showDetail();


// let player = {

//     name: "Areeb",

// };


// let age = Object.create(player);

// age.age = 14;

// console.log("age" in player);
// console.log("age" in age);


// let button = document.getElementById("impress");

// button.addEventListener("click" , function() {

//     window.location.assign("https://www.google.com/");

// });


// let button = document.getElementById("impress");

// button.addEventListener("click" , function() {

//     window.location.replace("https://www.google.com/");

// });


// let userName = "  Areeb  ";

// console.log(userName.trim());
// console.log(userName);


// function checkName() {

// let userName = document.getElementById("name").value;

// let name;

// if (userName.trim() === "") {
    
//     alert("Please enter your valid name!");

// } else {

//     alert(`Welcome ${userName.trim()}`);

// }


// };

// let button = document.getElementById("btn");

// button.addEventListener("click" , function() {

//     let userName = document.getElementById("name");

//     if (userName.value.trim() === "" || !isNaN(userName.value.trim())) {
        
//         alert("Enter your valid name!");
        
//         userName.value = "";

//     } else {

//         alert(`Welcome ${userName.value.trim()}`);
        
//         userName.value = "";
//     };

// });

// function checkCourse() {

// let course = document.getElementById("course").value;

// if (course === "") {
    
//     alert("Choose your valid course!");

// } else {

//     alert(`You Choose: ${course}`)
// }

// };


// let button = document.getElementById("submit");

// button.addEventListener("click" , function() {

//     let course = document.getElementById("course").value;

//     if (course === "") {
        
//         alert("Choose your valid course!");

//     } else {

//         alert(`You choose: ${course}`);

//     };

// });


// let emailCheck = document.getElementById("emailForm");

// emailCheck.addEventListener("submit" , function(e) {

//     e.preventDefault();

//     let userEmail = document.getElementById("email").value.trim();

//     if (userEmail.includes("@") && userEmail.includes(".")) {
        
//         alert("Your email is valid");

//     } else {

//         alert("Your email is not valid!");

//     };

// });



// let userName = "     Hassan     ";

// console.log(userName.trim());
// console.log(userName);


// let button = document.getElementById("btn");

// button.addEventListener("click" , function() {

//     let input = document.getElementById("name");

//     if (input.value.trim() === "" || !isNaN(input.value.trim())) {
        
//         alert("Enter your valid name!");

//         input.value = "";

//     } else {

//         alert(`Welcome ${input.value.trim()}`);

//         input.value = "";

//     };

// });


// let courseBtn = document.getElementById("button");

// courseBtn.addEventListener("click" , function() {

//     let course = document.getElementById("course").value;

//     if (course.trim() === "") {
        
//         alert("Please choose your course!");

//     } else {

//         alert(`You choose: ${course}`);

//     };

// });


// let emailBtn = document.getElementById("submit");


// emailBtn.addEventListener("submit" , function(e) {

//     e.preventDefault();

//     let userEmail = document.getElementById("email");

//     if (userEmail.includes("@") && userEmail.includes(".")) {
        
//         alert("Your email is valid");

//         userEmail.value = "";

//     } else {

//         alert("Your email is not valid");

//         userEmail.value = "";

//     }

// });































// ARROW FUNCTION //

// const showName = (name , age) => {

//     console.log(`My name is ${name}
// My age is ${age}`);

// };

// showName("Areeb" , 14);



// const priceDiscount = (discount) => {

//     let price = prompt("Enter your price!");

//     if ( price >= 5000) {
        
//         return price - discount - 300;

//     } else if ( price <= 1000){

//         console.log(price)

//     } else {

//         return price - discount;

//     };

// };

// let result = priceDiscount(250);

// console.log(result);



// const squareOfNum = (a) => {

//     return a * a;

// };

// let calculate = squareOfNum(6);

// console.log(calculate);



// const sumOfThreeNum = (a , b , c) => {

//     return a + b + c;

// };

// let sumOfNum = sumOfThreeNum(40 , 21 , 75);

// console.log(sumOfNum);


// function myFunction(name = "Guest") {

//     console.log(`Welcome ${name}`);
    
// };

// myFunction("Areeb");
// myFunction();


// const showName = (name = "Guest") => {

//     console.log(`Welcome ${name}`);

// };

// showName("Areeb");
// showName();


// let students = ["Areeb" , "Umer" , "Bilal" , "Hassan" , "Ahmed"];

// for (let student of students) {

//     console.log(student);
    
// };


// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web Development",
//     city: "Karachi"

// };

// for (let key in student) {

//     console.log(key , student[key]);
    
// };


// let numbers = [10 , 20 , 30 , 40 , 50];

// let total = 0;

// for (let number of numbers) {

//     console.log(number);

//     total += number;
    
// };

// console.log(`Total ${total}`);

// let prices = [500, 1000, 1500, 2000];

// let total = 0;

// for (let price of prices) {

//     console.log(price);

//     total += price;
    
// };

// console.log(`Total Price: ${total}`);


// let product = {

//     name: "Laptop",
//     price: 85000,
//     brand: "HP",
//     category: "Electronics"

// };

// for (let p in product) {

//     // console.log(p , product[p]);
    
//     if (p == "price") {
        
//         console.log(p, "Rs" , product[p]);
        
//     } else {

//         console.log(p , product[p]);
        
//     }

// };


// let students = ["Areeb" , "Umer" , "Fazeel" , "Hasnain" , "Hassan"];


// for (let student of students) {

//     console.log(student);
    
// };



// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web development",
//     city: "Karachi"
// }


// let arr = ["Areeb" , "Umer" , "Hassan"];

// console.log(arr.includes("Fazeel"));
// console.log(arr.includes("Areeb"));


// let numbers = [10 , 40 , 50 , 23 , 47];

// console.log(numbers.sort((a , b) => b - a));


// let numbers = [30 , 10 , 20 , 40 , 15];

// let result = numbers.every(function (mark) {

//     return mark >= 10;

// });

// console.log(result);


// let price = [100 , 200 , 300 , 400];

// let result = price.reduce(function (sum , price) {

//     return sum + price;

// }, 0);


// console.log(result);


// let userName = localStorage.setItem("Username" , "Areeb");
// let userAge = localStorage.setItem("age" , 14);
// let userCity = localStorage.setItem("City" , "Karachi");

// let ageDelete = localStorage.removeItem("age");


// let student = {

//     name: "Areeb",
//     age: 14,
//     city: "Karachi",
//     course: "Web development"

// };

// let result = JSON.stringify(student);

// console.log(result);
// console.log(result.name);
// console.log(typeof result);


// let arr = '["Areeb" , 14 , "Web development" , "Karachi"]';

// let result = JSON.parse(arr);

// console.log(result[1]);
// console.log(typeof result);


// let userName = prompt("Enter your name:");
// let userAge = prompt("Enter your age:");


// let userNameValue = localStorage.setItem("Username" , userName);
// let userAgeValue = localStorage.setItem("User Age" , userAge);


// console.log(userNameValue);
// console.log(userAgeValue);


// let width = window.innerWidth;
// let height = window.innerHeight;

// console.log(width);
// console.log(height);

// window.resizeTo(1200 , 700);

// window.moveTo(50 , 50);


// let popup = window.open("https://www.google.com");

// if (popup === null) {
    
//     alert("Popup Blocked!");

// } else {

//     alert("Popup Succesfull");

// };


// let button = document.getElementById("submit");

// button.addEventListener("click" , function () {

//     let name = document.getElementById("username").value.trim();

//     if (name === "" && name < 4) {
        
//         alert("Bkl sahi name daal!");

//     } else {

//         alert("Your name is valid!");

//     };

// });


// let button = document.getElementById("submit");

// button.addEventListener("click"  ,function () {

//     let courses = document.getElementById("select").value;

//     if (courses === "") {
        
//         alert("Course select kon karega tera baap!");

//     } else {

//         alert(`Your Course: ${courses}`);

//     };

// });


// let radio = document.getElementsByName("course");

// // let selected = false;

// for (let option of radio) {

//     if (option.checked) {
        
//         console.log(option.value);

//         // selected = true;

//     };

// };

// if (radio === false) {
    
//     alert("Radio select kr bharwe!");

// } else {

//     alert("Course Selected!");

// };

// let options = document.getElementsByName("course");

// let selected = false;

// for (let option of options) {

//     if (option.checked) {

//         selected = true;

//     }

// }

// if (selected === false) {

//     alert("Please select a course!");

// } else {

//     alert("Course selected!");

// }


// let button = document.getElementById("submit");

// button.addEventListener("click" , function () {

//     let zip = document.getElementById("zipCode").value.trim();

//     if (/^\d{5}$/.test(zip)) {
        
//         alert("Valid zip code!");

//     } else {

//         alert("Invalid zip code!");

//     };

// });


// let button = document.getElementById("submit");

// button.addEventListener("click" , function () {

//     let email = document.getElementById("email").value.trim();

//     if (email.includes("@") && email.includes(".")) {
        
//         alert("Email Succesfull!");

//     } else {

//         alert("Invalid Email!");

//     };

// });


// try{

//     console.log(userName);
    
// } catch(error) {

//     console.log("Something went wrong!");
    
// };


// try{

//     let age = 13;

//     if (age < 18) {
        
//         throw new Error("You are not eligible!");
        
//     } else {

//         console.log("You are eligible!");
        
//     };

// } catch(error) {

//     console.log(error.message);
    
// };


// let numbers = [10 , 20 , 30 , 40 , 60];

// let everyNumFun = numbers.forEach(function (number) {

//     console.log(number);

// });


// let doubuledNumbers = numbers.map(function (number) {

//     return number * 2;

// });

// console.log(doubuledNumbers);


// let greaterNumbers = numbers.filter(function (number) {

//     return number > 30;

// });

// console.log(greaterNumbers);



// let data = sessionStorage;

// data.setItem("Username" , "Areeb");
// data.setItem("Age" , 14);
// data.setItem("Course" , "Web development");

// let savedData = data.getItem("Username");

// console.log(savedData);


// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web development"

// };

// let studentData = {name , age , course} = student;

// console.log(studentData);


// let arr = ["Areeb" , 14 , "Web development"];

// let arrData = [username = "Areeb", , course = "Web development"] = arr;

// console.log(arrData);
// console.log(arrData);


// let ShowUser = function({name , age , course}) {

//     console.log(`Name: ${name}`);
//     console.log(`Age: ${age}`);
//     console.log(`Course: ${course}`);
    
// };

// let user = {

//     name: "Areeb",
//     age: 14,
//     course: "Web development"

// };

// ShowUser(user);


// let ShowUser = function([name , age , course]) {

//     console.log(`Name: ${name}`);
//     console.log(`Age: ${age}`);
//     console.log(`Course: ${course}`);
    
// };

// let user = ["Areeb" , 14 , "Web development"]

// ShowUser(user);



// let coaching = function (teacher , ...student) {

//     console.log(`Teacher: ${teacher}`);
//     console.log(`Students: ${student}`);
    
// };


// coaching("Hassan" , "Areeb" , "Umer" , "Fazeel" , "Saif" , "Hasnain" , "Bilal" , "Yousuf" , "Qousan");



// let student = {

//     name: "Areeb",
//     age: 14,
//     course: "Web development"

// };

// let studentData = {name , ...showDetail} = student;

// console.log(studentData);


// let student = {

//     name: "Areeb",
//     age: 14,
//     city: "Karachi",
//     country: "Pakistan",
//     skill: ["HTML" , "CSS" , "JavaScript"]

// };


// let {name , age , city} = student;

// console.log( name , age , city );


// let { name: studentName , ...otherDetails} = student;

// console.log(studentName);
// console.log(otherDetails);


// let updatedStudent = {

//     ...otherDetails,
//     course: "MERN stack"

// };


// console.log("UpdatedStudent ==>" , updatedStudent);


// let [firstSkills , ...remainingSkills] = student.skill;

// console.log(firstSkills);
// console.log(remainingSkills);


// let newSkills = [...student.skill , "Node.js" , "MangoDB"];

// console.log(newSkills);


// function calculateMarks(...marks){

//     return marks.reduce(function(total , mark) {
//         return total + mark;

//     }, 0);

// };

// let result = calculateMarks(10 , 20 , 30 , 40);

// console.log(result);



let student = {

    name: "Areeb",
    age: 14,
    course: "MERN stack",
    city: "Karachi",
    skills: ["HTML" , "CSS" , "JavaScript"]

};


let = {name , age , course} = student;


console.log(name , age , course);


let = {name: studentName , ...otherDetails} = student;

console.log(studentName , otherDetails);


let updatedObj = {

    ...otherDetails,
    country: "Pakistan",
    isActive: true

};

console.log("UpdatedObj ==>" , updatedObj);



let = [firstSkill , ...remainingSkills] = student.skills;

console.log(firstSkill , remainingSkills);


let updatedArr = [student.skills , "React" , "Node.js"];


console.log(updatedArr);



function calculatedMarks(...marks) {

    return marks.reduce(function(total , mark) {

        return total + mark;

    } , 0);

};


let result = calculatedMarks(10 , 20 , 30 , 50);

console.log(result);


let frontend = ["HTML" , "CSS" , "JavaScript"];
let backened = ["Node.js" , "Express.js" , "MangoDB"];
let frontendAndBackend = [...frontend , ...backened];

console.log(frontendAndBackend);


let button = document.getElementById("submit");
let input = document.getElementById("user-value");
let ul = document.getElementById("user-data");

button.addEventListener("click" , function() {

    let items = document.createElement("li");
    items.innerText = input.value;

    let savedStorage = localStorage.setItem("User Value:" , input.value);

    let cross = document.createElement("i");
    cross.classList.add("fa-solid", "fa-trash");

    cross.style.cursor = "pointer";

    input.value = "";

    cross.addEventListener("click" , function() {

        items.remove();
        localStorage.removeItem("User Value:")

    });

    items.appendChild(cross);
    ul.appendChild(items);

});