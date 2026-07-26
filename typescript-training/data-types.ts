/*data types are two type primitive and 
non primitive data types */

//primitive data types

//1. number

let num:number = 123;
let value:number=999;
let floatNum:number=123.45;
var rollnum:number=111;

console.log(num);
console.log(floatNum);

//String
let empName:string='amar';
let surName:string="gaykwad"

console.log(empName);
console.log(surName)

//boolean : it represents the true and false 

let isJavaScriptfun:boolean= true;
let isSkyGreen:boolean = false;

console.log(isJavaScriptfun);
console.log(isSkyGreen);

//union: it represents the collection of multiple data types

let empAddress:string | number | boolean
empAddress = 'zurich';
empAddress= 442009;
console.log("Employee Address:" + empAddress);

//Undefined :

let empName1 :undefined | String

empName1 = "Amar Gaykwad";
console.log("Employee Name:" +empName1);

//null

let empRole:null | string
empRole='Azure Devops'
console.log("My Role:" +empRole);

//Non Primitive data types

//1.Array : it represent the ordered collection of item

let fruits:string[]=['apple','orange','mango','banana']

fruits.push("Grapes");
//fruits.push(999); not allowed due to dat atype string and number
let fruitsAndPrices:(string | number)[] = ["apple",100,"orange",200,"mango",300,"banana",400]

//2.Object: It represent the collection of key:value pair

interface empDetails{
    emiId:number
    empName:string,
    havingVisa:boolean,
    address:{
        city:string,
        pincode:number,
        state:string,
        country:string
    }
}

let empInfo:empDetails = {
    emiId:101,
    empName:'Amar',
    havingVisa:true,
    address:{
        city:'zurich',
        pincode:701,
        state:'zh',
        country:'Switzerland'
    }
}
console.log(empInfo.emiId);
console.log(empInfo);

//tuple (same as array data types), it is collection of different data type with specific order
let empInfoo:[string, string, number]=['amar','gaykwad',279000]
console.log(empInfoo);

//4. function ==> function represents a block of code that performs a specific task.
//void represents a function that does not return any value.
//if function returns any value, then same data type should be mentioned in the function definition.
function launchTheApplication(browserName: string , url:string):void {
    console.log("Launch the browser: " + browserName);
    console.log("Navigate to URL: " + url);
    console.log("Application launched successfully!");    
}

function sumOfNumbers(num1: number, num2: number): number {
    let num3:number = num1 + num2;
    return num3;
}

function waterTanakerCount(oct:number, nov:number):number{
    let month:number=oct+nov;
    return month;
    

}
console.log(waterTanakerCount(100,200));

function getFullName(firstName: string, lastName: string): string {
    let fullname:string = firstName +" "+ lastName;
    return fullname;
}

launchTheApplication("Chrome", "www.example.com");
console.log("Sum of Numbers: ", sumOfNumbers(10, 20));
console.log("Full Name: ", getFullName("Bharath", "Reddy"));

//5. Map ==> Map represents a collection of key-value pairs where keys can be of any data type.
let empMap:Map <string,string>= new Map();
empMap.set("empName", "Amar");
empMap.set("empId", "909");
empMap.set("havingVisa", "true");
empMap.set("empName", "dhanshari");

//6. Set ==> Set represents a collection of unique values of any data type.
let uniqueNumbers :Set<number> = new Set();
uniqueNumbers.add(10);
uniqueNumbers.add(20);
uniqueNumbers.add(30);
uniqueNumbers.add(20); //duplicate value, will not be added
uniqueNumbers.delete(10); //deleting value 10
console.log(uniqueNumbers.size)//getting size of the set
console.log(uniqueNumbers);

//7. any ==> any represents a variable that can hold any type of data. (not recommended to use)
//it will remove all the type-checking benefits provided by TypeScript.
let randomValue: any;
let empname:any;
empname="amar1"
console.log(empname);
empname=999;
console.log(empname);
randomValue = 100;;
console.log("Random Value (number): ", randomValue);
randomValue = "Hello World";
console.log("Random Value (string): ", randomValue);
randomValue = true;
console.log("Random Value (boolean): ", randomValue);
