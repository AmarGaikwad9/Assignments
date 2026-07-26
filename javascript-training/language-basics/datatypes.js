/*data types are two type primitive and 
non primitive data types */

//primitive data types

//1. number

let num = 123;
let value=999;
let floatNum=123.45;
var rollnum=111;

console.log(num);
console.log(floatNum);
console.log(typeof num);
console.log(typeof floatNum);
console.log(rollnum);
console.log(typeof rollnum);
console.log(typeof value);

//2 String : it represents the sequence of character in single or double quote

let empName='amar';
let surName="gaykwad"

console.log(empName);
console.log(surName);
console.log(typeof empName);
console.log(typeof surName);

//boolean : it represents the true and false 

let isJavaScriptfun= true;
let isSkyGreen = false;

console.log(isJavaScriptfun);
console.log(isSkyGreen);
console.log(typeof isJavaScriptfun);

//undefined  : it means declared the variable but not defined the value
console.log("Datatype:Undefined");
let undefinedVar;
let a;
console.log(typeof undefinedVar);
console.log(typeof a);

//null : it represent an intentional absence of any object
console.log("Datatype: null")
let numVar = null;
let valueIndex="";
console.log(numVar);
console.log(typeof numVar);
console.log(typeof valueIndex);

//Non Primitive data types

//1.Object: It represent the collection of key:value pair

let empDetails = {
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


console.log(typeof empDetails);
console.log(empDetails.empName);
console.log(empDetails.address.country);
console.log(empDetails)

//2.Array : it represent the ordered collection of item

let fruits=['apple','orange','mango','banana']
fruits.push("Grapes");
let fruitsAndPrices = ["apple",100,"orange",200,"mango",300,"banana",400]

console.log(typeof fruits);
console.log(fruits[2]);
console.log(fruitsAndPrices[5]);

//3.function: it represent block of code

function loginIntoApplication(browserName, url){
  console.log("Launch the bowser:" + browserName);
  console.log("Open the URL:" + url);
  console.log("Application login Successfully")
}

loginIntoApplication("chrome", "www.nice.com");

//Date 
let currentDate= new Date();

console.log(currentDate.getFullYear());
console.log(currentDate.getMonth() + 1);
console.log(currentDate.getDate());
console.log(currentDate.getHours());
console.log(currentDate.getMinutes());
console.log(currentDate.getSeconds());

//Map
let empMap= new Map();
empMap.set("empName", "Amar");
empMap.set("empId", 909);
empMap.set("havingVisa", true);
empMap.set("empName", "dhanshari");

console.log(empMap.get("empName"));
console.log(empMap.get("empId"));
console.log(empMap.get("havingVisa"));
console.log(empMap.size);
console.log(empMap);

//Set   
let unqNumbers = new Set();
unqNumbers.add(10);
unqNumbers.add("amar");
unqNumbers.add(20);
unqNumbers.add(30);
unqNumbers.add(40);
unqNumbers.add(10);
console.log(unqNumbers);
console.log(unqNumbers.size);
unqNumbers.delete(40);
console.log(unqNumbers);

//symbol
let counryOfOrigin= Symbol();
let productInfo={
    productName:"iphone",
    productPrice: 100000,
    [counryOfOrigin]: "chiana"
}
console.log(productInfo);