
// Initiliazation of varibles

//1 Initilization

const a:number =10;  //must be initilized
    // a="amar"; Cannot assign to 'a' as String  because it is a number data type.
let c=11; // can be initilized 
let d;  // can be initilized later
var e;
var f=20;
d=30;

//2 reassigment
//a=40; Error Assignment to constant variable.
c=12;
f=13;

//3. Re-dclaration
//const a =123; Error as variable already declared
//let c=1234;  Error as variable already declared
var f=111;  // valid

//4.Scope
{
const x=1;
let y=2;
var z=3;
console.log(x);
console.log(y);
console.log(z);
}

//console.log(x); Error x is not defined
//console.log(y);  Error y is not defined
console.log(z);  // valid