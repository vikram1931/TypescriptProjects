let randomName: string = "vik";
randomName = randomName.toUpperCase();

//number
let age: number = 26;

age = age + 20;

//console.log(age);

//boolean

//let isLoggedIn: boolean = true;
let isAdult: boolean = age >= 18;
//console.log(isAdult);

// ........................union type
let tax: number | string = 10;

tax = 100;
//console.log(tax);

let requestStatus: "pending" | "success" | "error" = "pending";

requestStatus = "success";

// .............................type any

let notSure: any = 4;
notSure = "any value is fine";
notSure = false;

//undefined and optional chaining

const books = ["1984", "Brave New World", "Fahrenheit 451"];

let foundBook: string | undefined;

for (let book of books) {
  if (book === "1983") {
    foundBook = book;
    foundBook = foundBook.toUpperCase();
    break;
  }
}
//console.log(foundBook?.length);

//..............challenge

let orderStatus: "processing" | "shipped" | "delivered" = "processing";

orderStatus = "shipped";
orderStatus = "delivered";

//orderStatus='cancelled'

let discount: number | string;
discount = 20;
discount = "20%";

//.................................array of numbers and array of strings

let prices: number[] = [100, 75, 50];

//prices.push('hello')

let fruit: string[] = ["apple", "orange"];

fruit.push("kiwi");

//   random array values

let randomValues: [] = ["hello", 25];
let emptyValues = ["string", 24]; // hover over the variable

let array: (string | boolean)[] = ["apple", true];

//......................objects

//let car:{brand:string;year:number} = {brand:'toyota',year:2020,color:'blue'}
let car: { brand: string; year: number } = { brand: "toyota", year: 2020 };

car.brand = "ford";
car.color = "blue";

let book = { title: "book", cost: 20 };
let pen = { title: "pen", cost: 10 };
let notebook = { title: "notebook" };

//let items:{title:string;cost:number}[] =[book,pen,notebook]

let items: { title: string; cost?: number }[] = [book, pen, notebook];

//objects continues

let bike: { brand: string; year: number } = { brand: "yamaha", year: 2010 };

let laptop: { brand: string; year: number } = { brand: "dell", year: 2020 };

let product1 = { title: "shirt", price: 20 };
let product2 = { title: "pants" };

let products: { title: string; price?: number }[] = [product1, product2];
products.push({ title: "shoes", price: 20 });

//...............................functions

function sayHi(name: string) {
  // console.log(`Hello there ${name}`);
}

sayHi("vik");
//sayHi(25);

// function return

function calculateDiscount(price: number) {
  const hasDiscount = true;
  if (hasDiscount) {
    return "Discount Applied";
  }
  return price * 0.9;
}

const finalPrice = calculateDiscount(200);

///......................challenge

let arr: string[] = ["vik", "kiv", "ramvi"];
function checkName(name: string): boolean | undefined {
  let newArr = new Set(arr);
  if (newArr.has(name)) {
    return true;
  } else {
    return false;
  }
}

console.log(checkName("vi"));

function checkAllNames(
  array: string[],
  namesToFind: string[],
): boolean | undefined {
  if (namesToFind.length === 0) {
    // if the nameToFind is empty every method returns true,
    //it is called as vacuous truth, because there are no counter examples to verify
    return false;
  }
  return namesToFind.every((name) => array.includes(name));
}

console.log(checkAllNames(arr, ["vik"]));

//...........Functions -Optional and Default Parameters

function calculatePrice(price: number, discount?: number): number {
  return price - (discount || 0);
}

let priceAfterDiscount = calculatePrice(100, 20);
console.log(priceAfterDiscount);

function calculateScore(
  initialscore: number,
  penalityPoints: number = 0,
): number {
  return initialscore - penalityPoints;
}

let scoreAfterPenality = calculateScore(100, 20);
let scoreWithoutPenality = calculateScore(300);

// .................................Function - rest parameter

function sum(message: string, ...numbers: number[]): string {
  const doubled = numbers.map((num) => num * 2);
  console.log(doubled);

  let total = numbers.reduce((acc, curr) => acc + curr, 0);

  return `${message} ${total}`;
}

let result = sum("The total is:", 1, 2, 3, 4, 5);

//   ...............function 'void' return type

function logMessage(message: string): void {
  console.log(message);
  return "this value is ignored";
}
logMessage("Hello,Typescript");

//...Functions - using union types as function parameters

function processInput(input: string | number) {
  if (typeof input === "number") {
    console.log(input * 2);
  } else {
    console.log(input.toUpperCase());
  }
}

processInput(10);
processInput("hello");

//..........Functions -Using Objects as Function Parameters
function createEmployee({ id }: { id: number }): {
  id: number;
  isActive: boolean;
} {
  return { id, isActive: id % 2 === 0 };
}

const first = createEmployee({ id: 1 });
const second = createEmployee({ id: 2 });

//alternative

function createStudent(student: { id: number; name: string }): void {
  console.log(`welcome to the course ${student.name.toUpperCase()}`);
}

const newStudent = { id: 5, name: "anna" };
createStudent(newStudent);

//............... challenge

function processData(
  input: string | number,
  config: { reverse: boolean } = { reverse: false },
): number | string {
  if (typeof input === "number") {
    return input * input;
  } else {
    return config.reverse
      ? input.toUpperCase().split("").reverse().join("")
      : input.toUpperCase();
  }
}

processData(10);

processData("hello");
processData("hello", { reverse: true });

// .............Type ALias

function createUser(user: { id: number; name: string; isActive: boolean }): {
  id: number;
  name: string;
  isActive: boolean;
} {
  console.log(`Hello there ${user.name.toUpperCase()}`);
  return user;
}
//////////

type User = { id: number; name: string; isActive: boolean };

const john: User = { id: 1, name: "john", isActive: true };

const susan: User = { id: 1, name: "susan", isActive: false };

function createUser1(user: User): User {
  console.log(`Hello there ${user.name.toUpperCase()}`);
  return user;
}
//.......................................
type stringornumber = string | number;

let value: stringornumber;

value = "hello";
value = 20;

type Theme = "dark" | "light";

let theme: Theme;
theme = "dark";

//function that accepts the theme

function setTheme(t: Theme) {
  theme = t;
}

setTheme("dark");

//..............challenge

type Employee = { id: number; name: string; department: string };

type Manager = { id: number; name: string; employees: Employee[] };

type Staff = Employee | Manager;

function printStaffDetails(staff: Staff) {
  if ("employees" in staff) {
    console.log(
      `${staff.name} is a manager of ${staff.employees.length}employees`,
    );
  } else {
    console.log(
      `${staff.name} is an employee in the ${staff.department} department`,
    );
  }
}

const alice: Employee = { id: 1, name: "Alice", department: "Sales" };
const steve: Employee = { id: 2, name: "steve", department: "HR" };
const bob: Manager = { id: 3, name: "bob", employees: [alice, steve] };
printStaffDetails(alice);
printStaffDetails(bob);


//..............Intersection Types

type Book={id:number;name:string:price:number}
 type DiscountedBook = Book & {discount:number }
const book1:Book ={id:1,name:'how to cook a dragon', price:15}

const book2:Book={id:2,name:'The secret life of unicorns',price:18}

const discountedBook:DiscountedBook = {id:4,name:'ultimate guide',price:25,discount:0.15}

//......................Type Alias - computed properties

const propName = 'age'

type Animal = {

  [propName] : number
}

let tiger:Animal = {[propName]: 5}


//............Interface -Fundamentals

interface Book1{

 readonly isbn:number;
  title:string;
  author:string;
  genre?:string
}



const deepWork:Book1 = {

  isbn:123,
  title:'deep work',
  author:'cal newport',
 // genre:'self-help',  still works because it is set to optional
  //price:100

}
//deepWork.isbn = 4


//.............Interface -Methods

interface Book2{

  readonly isbn:number;
  title:string;
  author:string;
  genre?:string;
   printAuthor():void;
   printTitle(message:string):string
  
}


const deepWork1:Book2 = {

  isbn:779998098,
  title:'Deep work',
  author:'cal newport',
  genre:'self-help',
  printAuthor(){

    console.log(this.author)
  },

  printTitle(message){

    return `${this.title} ${message}`
  }
}

deepWork1.printAuthor()

const result1 = deepWork1.printTitle('this is an awesome book')


//..........Interface-Methods (More options)

interface Book3{

  readonly isbn:number;
  title:string;
  author:string;
  genre?:string;

  //method
  printAuthor():void;
  printTitle(message:string):string;
  printSomething1:(someValue:number)=>number
}


const deepworking:Book3={

isbn:123,
title:'deep work',
author:'cal newport',
genre:'self-help',
printAuthor(){

  console.log(this.author)
},
printTitle(message){
return `${this.title} ${message}`
},
// first option
/*
printSomething1:function(someValue){
  return someValue;
}*/
//second option
/*
printSomething1:(someValue)=>{

  console.log(deepworking.author)
return someValue

}*/
//third option

printSomething1(someValue){
  return someValue
}

}
console.log(deepworking.printSomething1(34))


//..................................challenge

interface Computer{

readonly id:number;
brand:string;
ram:number;
storage?:number;

upgradeRam:(increase:number)=>number;

}

const laptop1:Computer ={

id:1,
brand:'hp',
ram:8,
upgradeRam(amount){

  this.ram +=amount;
  return this.ram
}
}
laptop1.storage = 256; // assigning value to optional
console.log(laptop1.upgradeRam(8)) // upgrades RAM by 4gb
console.log(laptop1)


//.................Interface -Merging,Extend,TypeGuard

interface Person{
name:string;
getDetails():string;

}

interface DogOwner{

  dogName:string;
  getDogDetails():string;
}


//merging interface

interface Person{

  age:number;
}

//usage

const person:Person={

  name:'John',
  age:30,
  getDetails(){

    return `Name:${this.name}, Age:${this.age}`
  }

}

//..............Extending the interface


interface Employee1 extends Person{

  employeeId:number;
}

const employee:Employee1={

  name:'jane',
  age:28,
  employeeId:123,
  getDetails(){

    return `Name:${this.name},Age: ${this.age},EmployeeID:${this.employeeId}`
  }
}


// ................interface multiple inheritance

interface Manager1 extends  Person, DogOwner{

  managePeople():void;


}

const manager1:Manager1={

name:'bob',
age:35,
dogName:'rex',
getDetails(){

  return `Name:${this.name}, Age: ${this.age}`
},

getDogDetails(){

  return `Dog name:${this.dogName}`
},
managePeople(){

  console.log('managing people')
}

}


//......................challenge

 interface Person3{

  name3:string
 }
interface DogOwner3 extends Person3{

dogName:string
}

interface Manager3 extends Person3{

  managePeople():void,
  delegateTasks():void,

}

function getEmployee1():Person3 | DogOwner3 | Manager3 {

    const random = Math.random();

    if(random < 0.33){

      return name3:'john'
    }
    else if( random < 0.66){

      return {
        name3:'sarah',
        dogName:'rex'
      }
    }
    else {

      return {

        name3:'bob',
        managePeople:()=> console.log('managing people...'),
        delegateTasks:()=> console.log('Delegating tasks..')
      }
    }
}
const employee3 :Person3 | DogOwner3 | Manager3 = getEmployee1()

console.log(employee3)
//....................challenge part2

function isManager(obj: Person3 | DogOwner3 | Manager3):obj is Manager3{

return 'managePeople' in obj
}

if(isManager(employee3)){

  employee3.delegateTasks();
}

//......................Tuples


let person3:[string,number]= ['john',25]

let date: readonly[number,number,number]=[12,17,2001];

//here if we try to push values in to date variable, it adds as many as
//possible, that shouldnt be the case. so we mention readonly to avoid adding
// we can use the optional parameters as well
date.push(34)

function getPerson():[string,number]{

  return ['john',25]
}


let randomPerson = getPerson()

console.log(randomPerson[0])
console.log(randomPerson[1])


let susant:[string,number?] =['susan']

//// ENUMS..............................

// ENUM is a fixed list of choices
//E-Every-Name-Unlocks-Meaning
//eg:low,high medium   2) north,east, west, south
//3) red,green,yellow

enum ServerResponseStatus{

  Success,
  Error 
}
//modern typescript is moving toward union types and as const objects
//instead of this we can use type alias or const objects


const ServerResponseStatus1 ={

  Success:'success',
  Error:'error'
} as const;

type status = 'success' |'error'


type fiendly;