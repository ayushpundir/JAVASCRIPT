// let key = "email";
// const person = {
//     name: "Ayush",
//     age: 25,
//     city: "New York",
//     hobbies: ["reading", "gaming", "hiking"]
// };
// console.log(person);
// console.log(`Name: ${person.name}`);
// person.gender = "Male";
// console.log(person.hobbies.length);
// person[key] = "ayush@example.com"; // here we have to use bracket notation
// const arr = Object.keys(person);
// console.log(arr);

// computed properties 
// const key1 = "name";
// const key2 = "age";
// const val1 = "val1";
// const val2 = "val2";

// const obj = {
//     [key1]: val1,
//     [key2]: val2
// };
// const array3 = [..."ayush"];
// console.log(array3);
//object destructuring
// person = {
//     name: "Ayush",
//     age: 25,
//     city: "New York",
//     hobbies: ["reading", "gaming", "hiking"]
// };
// const { city:town, age:var2 } = person;
// console.log(town, var2);

// const [ var3, var4 ]= Object.values(person); // we can't directly use [] as object is not iterable
// console.log(var3, var4);
//

// nested destructuring
// const users = [
//     {
//         name: "Ayush",
//         age: 25
//     },
//     {
//         name: "John",
//         age: 30
//     }
// ];
// const [ obj1, obj2] = users;
// console.log(obj1);
// const[ {name}, {age}] = users;
// console.log(age);
// const [ { name: user1Name, age: user1Age }, { name: user2Name, age: user2Age } ] = users;

// //function declaration 
// function sayHello(){
//     console.log("Hello! hello!");
// }
// //function expression 
// const helloBol = function(){
//     console.log("Hello! fine");
// }
// // arrow function
// const helloArrow = () => {
//     console.log("Hello! arrow");
// }
// const password = prompt("Enter your password:");
// console.log(password);
// //default parameter
// function greet(name = "Guest") {
//     console.log(`Hello, ${name}!`);
// }
// // rest parameter
// function displayInfo(...info) { // ...info is the rest parameter and allows us to pass any number of arguments
//     console.log("User Information:");
//     info.forEach((item) => console.log(item));
// }
// //parameter destructuring
// const user = {
//     name: "Ayush",
//     age: 25,
//     city: "New York"
// };
// // instead of function displayInfo(user)

// function displayInfo({ name, age, city }) {
//     console.log("User Information:");
//     console.log(`Name: ${name}`);
//     console.log(`Age: ${age}`);
//     console.log(`City: ${city}`);
// }

//callback function is simply taking a function as an argument and calling it
// function myfunc(callback) {
//     console.log("Before callback");
//     callback(21);
//     console.log("After callback");
// }
// function myCallback(age) {
//     console.log("Inside callback");
//     console.log(age);
// }
// myfunc(myCallback);

// //function returning a function
// function outerFunction() {
//     return function innerFunction() {
//         console.log("Hello from inner function!");
//     };
// }
// const ans = outerFunction();
// ans();

// //forEach method ***********************************************************************************
// const Numbers = [1,2,3,4,5, 100]; // we can aslo store objects in array instead on numbers
// Numbers.forEach((num, index)=>{ // passing index as a parameter is optional 
//     console.log(num*3);
// })

// //map method ***********************************************************************************
// // returns an new array, if nothing is returned from the callback function, undefined will be added to the new array
// const newArray = Numbers.map((num) => { // or newArray = Numbers.map(func_name); in parameter we can also add index
//     return num * 2;
// });
// console.log(newArray);

// //filter method *********************************************************************************
// // returns a new array with all elements that pass the test implemented by the provided function
// // callback function must return a boolean value
// const filteredArrayEven = Numbers.filter((num) => {
//     return num % 2===0;
// });
// console.log(filteredArrayEven);

// //reduce method ***********************************************************************************
// const sum = Numbers.reduce((accumulator, currentValue) => { // accumulator is totalValue
//     return accumulator + currentValue;
// }, 0); // 0 is the initial value of accumulator and now the currentValue will be the first element of the array
// // if initial value is not passed
// // accumulator will be the first element of the array and currentValue will be the second element
// console.log(sum);

// // accumulator, currentValue, returnValue 
// //      1             2           3
// //      3             3           6
// //      6             4           10
// //      10            5           15

// //Sort method ************************************************************************************

// // Numbers.sort(); // this modify the original array and it first converts the elements to strings
// // // and sort according to ascii values like sorting in dictionary

// // // capitals letter get first preference as the ascii values of capital letters are smaller than small letters
// // // a-> 97 and A-> 65

// // console.log(Numbers);

// // Now let's see how to sort numbers
// // if a-b is positive, then b is placed before a
// // if a-b is negative, then a is placed before b

// // to sort numbers in ascending order
// Numbers.sort((a, b) => a - b);

// //to sort numbers in descending order
// Numbers.sort((a, b) => b - a);

// //example
// const products = [
//     { id: 1, name: "Laptop", price: 1000 },
//     { id: 2, name: "Phone", price: 500 },
//     { id: 3, name: "Tablet", price: 750 }
// ];

// // Sort products by price in ascending order
// const priceLowToHigh = products.slice(0).sort((a, b) => a.price - b.price);
// console.log("Products sorted by price (ascending):");
// console.log(priceLowToHigh);

// // Sort products by price in descending order
// const priceHighToLow = products.slice(0).sort((a, b) => b.price - a.price);
// console.log("Products sorted by price (descending):");
// console.log(priceHighToLow);

// //find method ***********************************************************************************
// const foundProduct = products.find((product) => product.id === 2); // returns the first matching element
// console.log("Found product:");
// console.log(foundProduct);

// //every method ***********************************************************************************
// //callback function must return a boolean value
// //every method returns true if all elements pass the test
// //if any single is false it will return fasle and will not go further
// const ans = Numbers.every((num) => num > 0); // checks if all elements pass the test
// console.log(`All numbers are positive: ${ans}`);
// // used to check if all items in cart are available

// // some method ***********************************************************************************
// // some method returns true if at least one element passes the test
// // if all elements fail the test, it will return false
// const someAns = Numbers.some((num) => num > 0); // checks if at least one element passes the test
// console.log(`At least one number is positive: ${someAns}`);

// //fill method ***********************************************************************************
// // fill method changes all elements in an array to a static value
// // it returns the modified array
// let filledArray = new Array(10).fill(0);
// console.log(`Filled array: ${filledArray}`);

// filledArray = filledArray.fill(99, 2, 5); // fill values from index 2 to 5 (exclusive) with 99

// //splice method ***********************************************************************************
// // splice method changes the contents of an array by removing or replacing existing elements and/or adding new elements
// // it returns the removed elements
// // start, delete, insert
// const removedElements = Numbers.splice(2, 3, 99, 100, 101); // removes 3 elements from index 2 and adds 99, 100, 101
// console.log(`Removed elements: ${removedElements}`);
// console.log(`Modified array: ${Numbers}`);

// //sets
// // it is a data structure that allows you to store unique values of any type
// // it is similar to arrays, but with some key differences, no indexing in sets
// // sets are iterable, meaning you can loop through their elements
// // sets are also mutable, meaning you can add and remove elements
// // however, sets do not allow duplicate values
// //common set methods add(), has()
// const mySet = new Set();
// mySet.add(1);
// mySet.add(2);
// mySet.add(3);
// console.log(mySet.size); // to do this manually use for of loop


// //in objects, keys are usually strings or symbols*******************************************************
// //maps order collection of key-value pairs
// //store key value pairs, similar to objects but keys can be of any type and maps are iterable
// //common methods map.size, map.get(), map.set(), map.keys() return an iterable
// const myMap = new Map();
// myMap.set("name", "Alice");
// myMap.set(1, "one"); // here key is a number
// myMap.set("city", "New York");
// // to get value by key
// console.log(myMap.get("name")); 
// console.log(myMap.size);
// console.log(myMap); // Map(3) { 'name' => 'Alice', 1 => 'one', 'city' => 'New York' }

// for (const key of myMap) {
//     console.log(key); // each key is is an array of [key, value] pair so we can destructure it
// }
// for(const [key, value] of myMap) {
//     console.log(key, value); // destructuring the key-value pair now key and value are separate variables
//     // do something with key and value
// }

// //example usecase
// const person1 = {
//     id : 1,
//     name : "Alice"
// };
// const person2 = {
//     id : 2,
//     name : "Bob"
// };
// // we have created 2 objects now we will create a map to store some extra info about these objects
// const extraInfo = new Map();
// extraInfo.set(person1, { age: 30, city: "New York" });
// extraInfo.set(person2, { age: 25, city: "Los Angeles" });

// // to get the extra info about person1
// console.log(`Person 1: ${person1.name}, Age: ${extraInfo.get(person1).age}, City: ${extraInfo.get(person1).city}`);

// //****************************************************************************************************
// // for object cloning we can use spread operator like const clone = { ...original };
// //but there is also one another way Object.assign() 
// const user = {
//     id: 1,
//     name: "Alice",
//     address: {
//         city: "New York",
//         zip: "10001"
//     }
// };
// const clone = Object.assign({}, user);

// // optional chaining *********************************************************
// console.log(user.address?.city);
// console.log(user.address?.zip);
// // in above example if address doesn't exist, it will not throw an error ? checks if address is not null or undefined

// // OOP and prototypal inheritance ****************************************************8
// // methods are functions that are properties of an object (function inside object)

// function myfunc(){
//     console.log(this);
// }
// myfunc(); // or window.myfunc();
// // "this" will give window object but if we "use strict" mode it will give undefined

// // call(), apply() and bind() method ***************************************************************

// /*in js functions are treated as func + object so we can use properties on functions such as call, apply, bind
// about.name, about.myOwnProperty = "very unique value*/

// // It allows you to explicitly set what this should be inside that function.
// //“Hey about, run yourself, but pretend you are inside user1.”
// function about(hobby, artist) {
//     console.log(` My name is ${this.name},I enjoy ${hobby} and my favorite artist is ${artist}.`);
// }
// const user1 = {
//     name: "Alice",
//     privateFunc : about
// };

// const user2 = {
//     name: "Bob",
// };


// about.call(user1, "painting", "Van Gogh"); // In this case, "this" refers to user1
// // if we directly call it this will refer to the global object and if we are in strict mode it will be undefined

// user1.privateFunc.call(user2, "drawing", "Picasso"); 
// //Think of .call() as borrowing a function and running it in the context of some object.

// //apply is similar to call() the only difference is that apply() takes an array of arguments
// //about.apply(user1, ["painting", "Van Gogh"]); 

// //bind just returns a new function
// const boundAbout = user1.privateFunc.bind(user1);
// boundAbout("reading", "J.K. Rowling");
// // bind() creates a new function that, when called, has its this keyword set to the provided value
// const boundFunc = user1.privateFunc.bind(user2, "drawing", "Picasso");

// //call method doesn't work with arrow function
// //for arrow function "this" is one level up the scope chain if we do user1.func here "this" will be window not user1

// //*************************************************************************************************
// /*now lets talk about a problem what if we want to store name, email, age, city of 10 users we have to manually
// store each user’s data in separate variables or objects. This is not only tedious but also error-prone.
// Instead, we can use a function to automate this process.*/

// //way1 in this for each user we create new methods are stored in the memory which takes lot of space
// function createUser(name, email, age, city) {
//     const user = {};
//     user.name = name;
//     user.email = email;
//     user.age = age;
//     user.city = city;
//     user.introduce = function() {
//         return `Hi, I'm ${this.name}, ${this.age} years old from ${this.city}.`;
//     };
//     user.is18 = function() {
//         return this.age >= 18;
//     };
//     return user;
// }   
// const myUser1 = createUser("Alice", "alice@example.com", 30, "New York");
// console.log(myUser1.is18());

// //so we have to try another way
// const userMethods = {
//     is18 : function is18(age){
//     return this.age >= 18;
//     },
//     introduce : function introduce() {
//     return `Hi, I'm ${this.name}, ${this.age} years old from ${this.city}.`;
// }
// }
// function createUser2(name, email, age, city) {
//     const user = {};
//     user.name = name;
//     user.email = email;
//     user.age = age;
//     user.city = city;
//     user.introduce = userMethods.introduce;
//     user.is18 = userMethods.is18;
//     return user;
// }
// const myUser2 = createUser2("Bob", "bob@example.com", 25, "Los Angeles");
// console.log(`Is ${myUser2.name} 18 or older? ${myUser2.is18()}`);
// console.log(myUser2.introduce());

// // this way is better because we are not creating new functions for each user 
// /*but still there is a problem what if we have to add 100 more function in userMethods we also have to
// add their references in createUser2 function*/ 

// /* so instead we can use a prototype-based approach i.e. __proto__ or [[prototype]] 
// remember prototype is a different than [[prototype]] */

// /* in this case, userMethods would be the prototype object for all user instances, 
// in our user creating function we can create a object which has userMethods object as its prototype 
// which means if any method is not found on the user instance, JavaScript will look for it on the userMethods prototype */

// // way3

// function createUser3(name, email, age, city) {
//     const user = Object.create(userMethods); // Create a new empty object {} with userMethods as its [[prototype]]
//     //this is __proto__ which creates a chain
//     user.name = name;
//     user.email = email;
//     user.age = age;
//     user.city = city;
//     return user;
// }
// const proUser = createUser3("Charlie", "charlie@example.com", 28, "Chicago");
// console.log(proUser.introduce());
/*******************************************************************************************************/

//prototype property only function provides prototype property which gives use an empty object 
// func_name.prototype -> {} in this we can store key-value pairs func_name.prototype.key = value value can also be function

// so the actual picture begins 
/*the function which we are creating to create user for eg. createUser3 also give a prototype so 
instead of creating a new object userMethods we can add methods directly to the prototype of createUser3 */

//  function createUser(name, email, age, city) {
//     const user = Object.create(createUser.prototype); // Create a new empty object with createUser's prototype
//     // this is setting __proto__ of this object equal to the prototype
//     user.name = name;
//     user.email = email;
//     user.age = age;
//     user.city = city;
//     return user;
// }
// createUser.prototype.introduce = function() {
//     return `Hi, I'm ${this.name}, ${this.age} years old from ${this.city}.`;
// };
// createUser.prototype.is18 = function() {
//     return this.age >= 18;
// };
// const ultraUser = createUser("David", "david@example.com", 35, "Miami");
// console.log(ultraUser.introduce());

// //in simple terms, prototype is a object and __proto__ is a reference to chain that we create

// //new keyword******************************************************************************************
// //create a new object {}
// //set the prototype of the new object to the constructor's prototype, no need to do Object.create();
// //no need to manually return, the new object is returned automatically
// //##################################################################
// function CreateUser(name, email, age, city) { // here obj will be created using new so use capital for constructor
//     this.name = name;
//     this.email = email;
//     this.age = age;
//     this.city = city;
// }
// CreateUser.prototype.introduce = function() {
//     return `Hi, I'm ${this.name}, ${this.age} years old from ${this.city}.`;
// };

// const user = new CreateUser("Alice", "alice@example.com", 30, "New York");
// //#####################################################################################
// //the above code written inside # is done by "class"
// for(let key in user) {
//     if(user.hasOwnProperty(key)) { // if we won't use hasOwnProperty, it will also iterate over prototype properties
//         console.log(`${key}: ${user[key]}`);
//     }
// }

// class Animal {
//     constructor(name, age){
//         this.name = name
//         this.age = age;
//     }
//     eat(){
//         return `${this.name} is eating`;
//     }
//     isCute(){
//         return this.age<=3;
//     }
// }
// class Dog extends Animal{
//     constructor(name, age, speed){
//         super(name, age);
//         this.speed = speed;
//     }
//     eat(){
//         return "I don't want to eat I want my friend jack";
//     }
//     run(){
//         return `running at ${this.speed}kmph`;
//     }
// }
// const obj = new Animal("zebra", 4);
// console.log(obj.eat());
// console.log(obj.isCute());

// const child =  new Dog("tommy", 2, 45);
// console.log(child.isCute());
// console.log(child.run());

// console.log(child.eat());

// class Person{
//     constructor(firstname, lastname, age){
//         this.firstname = firstname;
//         this.lastname = lastname;
//         this.age = age;
//     }
//     get fullname(){ // now this function become a property using getter it could be used as obj.fullname if it was not an getter we have to do obj.fullname()
//         return `${this.firstname} ${this.lastname}`;
//     }
//     set setname(fullname){ // setter
//         const[firstname, lastname] = fullname.split(" ");// split where spaces are present and create a array
//         this.firstname = firstname;
//         this.lastname = lastname;
//     }
// }
// const person1 = new Person("Ayush", "pundir", 21);
// console.log(person1.fullname);
// person1.setname = "vasudev krishan";
// console.log(person1.fullname);

// //static methods are called with class name without needing to create a object
// //similarly there are static properties, if we call static properties with object name it will return undefined

//console.log(typeof firstname);
// let firstname = "ayush"

// const mainHeading = document.getElementById("main-heading");
// console.log(mainHeading.textContent);

// const items = document.getElementsByTagName("a");
// // const li = document.getElementsByClassName("nav-item");
// // the above 2 method returns HTMLCollection which is array-like we can use length and it is have index
// // we can use for loop but not array methods
// for(let item of items){
//     item.style.backgroundColor = "green";
//     item.style.color = "white";
//     item.style.fontWeight = 400;
// }

// //Adding elements using javaScript with the help of .createElement()
// // we have to add new list items in our todo list

// const newElement = document.createElement("li");
// newElement.textContent = "New Item added successfully";
// const todoList = document.querySelector(".todo-list");
// todoList.append(newElement); // there is also another method prepend used to add elements at the beginning

// // to remove an element
// //todoList.removeChild(newElement);

// //another way to remove an element
// const todo1 = document.querySelector(".todo-list li");
// todo1.remove();
// // difference between both way is that the first method requires a reference to the parent element
// // while the second method can be called directly on the child element

// // by the above methods we are adding and removing new elements in our todo list (element)
// // what if we want to add an element before or after the todo list 

// const myNewElement = document.createElement("li");
// myNewElement.textContent = "New Item added successfully";
// todoList.after(myNewElement); // similarly we can add elements before the todo list element
// // css won't apply to this element as it is not a child of the todo list it's a new element


// /*using insertAdjacentElement() it is used to insert an element at a specific position relative to another element*/
// const todoList = document.querySelector(".todo-list");
// const myNewElement = document.createElement("li");
// myNewElement.textContent = "New Item added successfully";
// todoList.insertAdjacentElement("afterend", myNewElement);
// // or directly todoList.insertAdjacentElement("beforebegin", "<li>New Item added successfully</li>");

// //there is also a way to clone node
// const todoList = document.querySelector(".todo-list");
// const myNewElement = document.createElement("li");
// myNewElement.textContent = "New Item added successfully";
// todoList.append(myNewElement.cloneNode(true)); 
// // cloning the node, use deep clone if you want to clone child elements as well by passing true

//*********************************************************************************************************
// static list vs live list
// static list is a snapshot of the DOM at a specific point in time
// live list is automatically updated when the DOM changes

//querySelectorAll() returns a static NodeList
// while getElementsByClassName() returns a live HTMLCollection

//const ul = document.querySelector(".todo-list");
//const listItem = ul.getElementsByTagName("li");
//we have done ul. instead of document. as ul.something will return all li in the <ul> not the document

// //getting dimension of an element
// const firstListItem = document.querySelector(".todo-list li");
// const itemDimensions = firstListItem.getBoundingClientRect();
// console.log(itemDimensions);
// // this return an object with all dimension 
// // to get only height use const itemDimensions = firstListItem.getBoundingClientRect().height

// different way of adding event listner to elements
/*method 1 directly write it in the html tag using the attribut onclick = "console.log('clicked')"*/
//method 2 select element in js and then
// const button = document.querySelector(".btn-headline");
// button.onclick = () => {
//   console.log("clicked");
// };
//method 3 using an method addEventListener
// button.addEventListener("click", () => {
//   console.log("clicked");
// });

// // the advantage of using method 3 is that 
// // you can add multiple event listeners of the same type to the same element
// button.addEventListener("click", () => {
//   console.log("clicked again");
// });

// //Using this keyword with event listeners
// button.addEventListener("click", function() {
//   console.log("clicked");
//   console.log(this); // this refers to the button element i.e. the element that was clicked
// });

 /* suppose we have div which contains 3 buttons and we want to add event listner to all of them
 way is select every button one by one with their id */
// const button1 = document.querySelector("#button1");
// const button2 = document.querySelector("#button2");
// const button3 = document.querySelector("#button3");

// adding event listener to each button
// button1.addEventListener("click", () => {
//   console.log("button 1 clicked");
// });
// and so on

// way 2
// const buttons = document.querySelectorAll(".btn");
// buttons.forEach((button, index) => {
//   button.addEventListener("click", () => {
//     console.log(`button ${index + 1} clicked the value of this is ${this.textContent}`);
//     // value of this is window object because we are using it with an arrow function
//     // to fix this we can use regular function instead of arrow function
//     // then it will refer to the button element
//   });
// });

//Event object 
// const button1 = document.querySelector("#button1");
// button1.addEventListener("click", function(event) {
//   console.log(event.currentTarget); // kon se button per event listner attached tha
// });

/*we have a js engine which executes the code line by line
the browser have js engine + some extra features (webAPI)


Jab browser ko pata chalta h ki koi event hua hai to wo kya karta h?
vo event jo hum listen kar rahe h
jab browser 2 chize karega
1. js engine ko callback function dega
2. callback function ke sath jo event hua h uski information hume obj ke form m milegi.
event object ko create karega aur usse callback function ko pass karega*/

// const buttons = document.querySelectorAll(".btn");
// buttons.forEach((button) => {
//     button.addEventListener("click", (e)=>{
//         e.currentTarget.style.backgroundColor = "green";
//         e.currentTarget.style.color = "grey";
//     });
// });

// const body = document.body;
// body.addEventListener("keypress", (e)=>{
//     console.log(e.key);
// });
// const button = document.querySelector(".btn-headline");
// button.addEventListener("mouseover", (e)=>{
//     console.log("Mouseover event triggered");
// });
// button.addEventListener("mouseout", (e)=>{
//     console.log("Mouseout event triggered");
// });

//Async functionality of javaScript with set time out

////******************************************************** */
// const id = setTimeout(() => {
//     console.log("This message is delayed by 2 seconds");
// }, 2000); // This is an asynchronous operation
// /* ye code kam se kam 2 second baad chalega, ye non-blocking hai 
// jab tak ye timeout complete nahi hota, tab tak dusra code execute hota rahega

// 2 second baad browser iss function ko event loop ke dega aur event loop check karega 
// ki kya koi aur code execute ho raha hai. Agar nahi ho raha hai to 
// ye function ko call karega aur message ko console me print karega.*/

// clearTimeout(id); // to cancel the timeout before it executes
// // jis function per timeout lagaya gaya tha, ab wo execute nahi karna;
////*************************88 */

// const heading1 = document.querySelector(".heading1");
// const heading2 = document.querySelector(".heading2");
// const heading3 = document.querySelector(".heading3");
// const heading4 = document.querySelector(".heading4");
// const heading5 = document.querySelector(".heading5");
// const heading6 = document.querySelector(".heading6");
// const heading7 = document.querySelector(".heading7");

//a callback simply means a function that is passed as an argument to another function

//using callback function in asynchronoous js

// callback hell (difficult to read and maintain) so use promise to remove this hell (nesting)

/*what i have done below is called callback hell, where we have multiple nested callbacks.
This can make the code difficult to read and maintain. To avoid this, we can use Promises.*/

// setTimeout(()=>{
//     heading1.textContent = "one";
//     heading1.style.color = "violet";
//     setTimeout(()=>{
//         heading2.textContent = "two";
//         heading2.style.color = "purple";
//         setTimeout(() => {
//             heading3.textContent = "three";
//             heading3.style.color = "red";
//             setTimeout(() => {
//                 heading4.textContent = "four";
//                 heading4.style.color = "pink";
//                 setTimeout(() => {
//                     heading5.textContent = "five";
//                     heading5.style.color = "green"
//                     setTimeout(() => {
//                         heading6.textContent= "six";
//                         heading6.style.color = "blue";
//                         setTimeout(() => {
//                             heading7.textContent = "seven";
//                             heading7.style.color = "brown";
//                         }, 1000);
//                     }, 3000);
//                 }, 2000);
//             }, 1000);
//         }, 2000);
//     }, 2000);
// }, 1000);

// function changeText(element, text, color, time, onSuccess, onFailure) {
//     setTimeout(() => {
//         if (element) {
//             element.textContent = text;
//             element.style.color = color;
//             if (onSuccess) onSuccess();
//         } else {
//             if (onFailure) onFailure();
//         }
//     }, time);
// }

// // pyramid of doom
// changeText(heading1, "one", "violet", 1000, () => {
//     changeText(heading2, "two", "purple", 2000, () => {
//         changeText(heading3, "three", "red", 1000, () => {
//             changeText(heading4, "four", "pink", 2000, () => {
//                 changeText(heading5, "five", "green", 3000, () => {
//                     changeText(heading6, "six", "blue", 1000, () => {
//                         changeText(heading7, "seven", "brown", 1000);
//                     }, () => {console.log("Heading 7 not found");});
//                 }, () => {console.log("Heading 6 not found");});
//             }, () => {console.log("Heading 5 not found");});
//         }, () => {console.log("Heading 4 not found");});
//     }, () => {console.log("Heading 3 not found");});
// }, () => {console.log("Heading 1 not found");}
// );// pyramid of doom

// const heading1 = document.querySelector(".heading1");
// const heading2 = document.querySelector(".heading2");
// const heading3 = document.querySelector(".heading3");
// const heading4 = document.querySelector(".heading4");
// const heading5 = document.querySelector(".heading5");
// const heading6 = document.querySelector(".heading6");
// const heading7 = document.querySelector(".heading7");

// // easy to understand example of promise
// console.log('script start');
// const items = ["vegetables", "salt", "rice"];

// // promise creation 
// const makedinnerPromise = new Promise((resolve, reject) => { 
//     if (items.includes("vegetables") && items.includes("salt") && items.includes("rice")) {
//         resolve({value : "friedRice"});
//     } else {
//         reject("No items found");
//     }
// });
// // makedinner returns a promise object
// // resolve and reject are callback functions 
// // if promise is fulfilled the resolve function is called with the result
// // if promise is rejected the reject function is called with the error

// // promise consumption it is handled by the browser, it is non blocking
// makedinnerPromise
//     .then((data) => { //if resolved
//         console.log("Items found:", data);
//     })
//     .catch((error) => { //if rejected
//         console.log("Error:", error);
//     });

// // what is microtask queue
// // microtask queue is a queue that holds microtasks
// // microtasks are tasks that need to be executed after the currently executing script
// // but before the next rendering phase
// // promises are a common use case for microtasks
// // when a promise is resolved or rejected, its .then() or .catch() callbacks are added to the microtask queue
// // the microtask queue is processed after the current script has finished executing
// // and before the browser performs any rendering
// // microtask queue gets higher priority than callback queue

// console.log('script end');

// task reject or resolve promise after 2 seconds

// function myPromise(){
//     const items = ["vegetables", "salt", "rice"];
//     return new Promise((resolve, reject) => { // promise takes s callback func with 2 parameters
//         setTimeout(()=>{ // takes a callback and timer as argument
//             if(items.includes("vegetables") && items.includes("salt") && items.includes("rice")){
//             resolve({value:"done"});
//             }
//             else{
//             reject("coudn't resolve sorry!");
//             }
//         }, 2000);
//     });
// }
// myPromise() // function calling 
//     .then((data)=>{console.log(data);})
//     .catch((data)=>{console.log(data);})

// console.log("script end");

//Promise resolve and Optional chaining
// const myPromise = Promise.resolve(5); 
// // Promise.resolve(val) returns a promise with value = val
// console.log(myPromise);

// //then() function returns an Promise always if we don't return anything it will return null
// function createPromise(){
//     return new Promise((resolve, reject) => {
//         resolve("foo");
//     })
// }
// createPromise()
//     .then( val => { // val is passed by resolve its value is foo
//     return val + "baar"; // it return a promise
//     //internal working of above line return Promise.resolve(val+"baar");
//     })
//     .then( val => { // using then handler on promise returned by above above then
//         console.log(val + "yoo");
//         // since we are not returning anything it will return undefined
//     })

//     //the above code is a example of optional chaining

// const heading1 = document.querySelector(".heading1");
// const heading2 = document.querySelector(".heading2");
// const heading3 = document.querySelector(".heading3");
// const heading4 = document.querySelector(".heading4");
// const heading5 = document.querySelector(".heading5");
// const heading6 = document.querySelector(".heading6");
// const heading7 = document.querySelector(".heading7");

// //eliminating our callback hell using promise
// function edit(element, text, color, time){
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             element.textContent = text;
//             element.style.color = color;
//             if(element){
//                 resolve(); // resolve is not passing any argument for then
//             }
//             else{
//                 reject();
//             }
//         }, time);
//     })
// }
// const myPromise = edit(heading1, "one", "violet", 1000);
// myPromise
//     .then(()=>{ return edit(heading2, "two", "purple", 2000)}) 
//     // if we won't return here although it will modify heading2 
//     // but it will not return any promise and then we can't go furter (by default undefined is returned)
//     .then(()=>{ return edit(heading3, "three", "red", 1000 )})
//     .then(()=>{ return edit(heading4, "four", "pink", 2000)})
//     .then(()=> {return edit(heading5, "five", "green", 3000)})
//     .then(()=> { return edit(heading6, "six", "blue", 1000)})
//     .then(()=> { edit(heading7, "seven", "brown", 1000)}); // it will return undefined 

// const xhr = new XMLHttpRequest();
// // xhr is an object that allows us to make HTTP requests in the background

// // routes http methods (GET, POST, PUT, DELETE, PATCH)
// // we want to make call to an api https://jsonplaceholder.typicode.com/posts

// const URL = "https://jsonplaceholder.typicode.com/posts";
// //right now readystate is 0
// //step 1 use open method
// xhr.open("GET", URL); // after open ready state become 1
// // now we have to send our request xhr.send(); but wait request goes through some states let's see

// // xhr.onreadystatechange = function() { this method is called whenever the readyState changes of our request
// //     console.log(xhr.readyState);
// // };
// // jab tak ready state 4 nhi hoti jab tak response nahi aata

// xhr.onreadystatechange = () =>{
//     if(xhr.readyState === 4){
//         console.log(xhr.response);
//         // type of our response in string but in reality it is a JSON
//         //now we have to conver in to an object json
//         const response = xhr.response;
//         const data = JSON.parse(response); // JSON is a library of JavaScript
//         console.log(typeof data); // now type becomes object
//     }
// }


// xhr.send();

// const xhr = new XMLHttpRequest();
// const URL = "https://jsonplaceholder.typicode.com/posts";
// xhr.open("GET", URL);

// xhr.onload = () => {
//     if (xhr.status === 200) {
//         const data = JSON.parse(xhr.response);
//         console.log(typeof data);
        
//         const xhr2 = new XMLHttpRequest();
//         xhr2.open("GET", `${URL}/1`);
//         xhr2.onload = () => {
//             if (xhr2.status === 200) {
//                 const data = JSON.parse(xhr2.response);
//                 console.log(data);
//             }
//             else{
//                 console.log("Error:", xhr2.status);
//             }
//         };
//         xhr2.send();
//     }
//     else{
//         console.log("Error:", xhr.status);
//     }
// };
// //for network related errors
// xhr.onerror = () => {
//     console.log("Network Error");
// };
// xhr.send();

// // this above example demonstrates how to make multiple sequential AJAX requests using XMLHttpRequest.
// // but this can lead to callback hell, making the code harder to read and maintain.
// // so now we can use Promises to handle asynchronous requests more gracefully.

// //promisify above code
// function makeRequest(method, url) {
//     return new Promise((resolve, reject) => {
//         const xhr = new XMLHttpRequest();
//         xhr.open(method, url);
//         xhr.onload = () => {
//             if (xhr.status === 200) {
//                 const data = JSON.parse(xhr.response);
//                 resolve(data);
//             }
//             else{
//                 reject("Error:", xhr.status);
//             }
//         };
//         xhr.onerror = () => {
//             reject("Network Error");
//         };
//         xhr.send();
//     });
// }
// makeRequest("GET", "https://jsonplaceholder.typicode.com/posts")
//     .then((data) => {
//         return makeRequest("GET", `${URL}/1`);
//     })
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((error) => {
//         console.error(error);
//     });


// using fetch 
// fetch("https://jsonplaceholder.typicode.com/posts") // this returns a promise and it returns a response object
//     .then((response) => {
//         if (!response.ok) {
//             throw new Error("Network response was not ok"); // catch will only work when we throw an error
//         }
//         return response.json();
//     })
//     .then((data) => {
//         console.log(typeof data);
//         return fetch(`https://jsonplaceholder.typicode.com/posts/1`);
//     })
//     .then((response) => {
//         if (!response.ok) {
//             throw new Error("Network response was not ok");
//         }
//         return response.json();
//     })
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((error) => {
//         console.error("Fetch error:", error);
//     });

// using async/await
// const url = "https://jsonplaceholder.typicode.com/posts";

// async function fetchData() { // this returns a promise
//     const response = await fetch(url); // waits for the fetch to complete
//     if (!response.ok) { // iske bina catch wala block nhi chalega
//         throw new Error("Network response was not ok");
//     }
//     const data = await response.json(); // waits for the json parsing to complete
//     return data; // returns the data
// }

// fetchData()
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((error) => {
//         console.error("Fetch error:", error);
//     });