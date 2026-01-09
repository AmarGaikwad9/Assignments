/*data types are two type primitive and 
non primitive data types */

//primitive data types

//1. number

let num = 123;
let floatNum=123.45;
var rollnum=111;

console.log(num);
console.log(floatNum);
console.log(typeof num);
console.log(typeof floatNum);
console.log(rollnum);
console.log(typeof rollnum);

//2 String : it represents the sequence of character in single or double quote

let empName='amar';
let surName="gaykwad"

console.log(empName);
console.log(surName)
console.log(typeof empName);
console.log(typeof surName);

//boolean : it represents the true and false 

let isJavaScriptfun= true;
let isSkyGreen = false;

console.log(isJavaScriptfun);
console.log(isSkyGreen);
console.log(typeof isJavaScriptfun);

//undefined  : it means declared the variable but not defined the value

let undefinedVar;
let a;
console.log(typeof undefinedVar);
console.log(typeof a);

//null : it represent an intentional absence of any object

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
let fruitsAndPrices = ["apple",100,"orange",200,"mango",300,"banana",400]

console.log(typeof fruits);
console.log(fruits[2]);
console.log(fruitsAndPrices[5]);
