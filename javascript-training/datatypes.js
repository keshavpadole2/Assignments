/* Data Types in Java Script: 
The primitive data types in JavaScript are:
number
string
boolean
null
undefined
symbol
bigint 
*/

let num = 45;
console.log(num)

console.log(num+20)

let absent = null;

console.log(absent)

let val;
console.log(val)

let id1 = Symbol("id")
let id2 = Symbol("id")

console.log(id1 ==id2)

let bignum =  8329080070_68018501082;
console.log(bignum)


let num1 = 12345678901234567890;
console.log(num1);


// Non-primitive type 
// 1. Object:

let personDetails =  {
name : "Raju",
age:  30,
isVisaAvailable:true,
address : [
{
    city : "Pune",
    state: "MH",
    country: "India"
},
{
    city : "Hyd",
    state: "TS",
    country: "India"
},
{
    city : "NY",
    state: "NY",
    country: "USA"
}
]
}
console.log(personDetails.age);

console.log(personDetails.address[0]);


//2. Array : 

let data = ["JS", "PW", 100, 'kp', true];

console.log(data[2])

// 3. Date:
let today = new Date();
console.log(today)


let now = new Date()
console.log(now.toLocaleTimeString());

// 4. Map
let empDetails = new Map();
empDetails.set("empName", "Bharath")
empDetails.set("empID", 1234);
empDetails.set("empName", "Raj")

console.log(empDetails);
empDetails.set("empName", "Rama")

console.log("--------");
console.log(empDetails.size);//
console.log(empDetails);

//empDetails.delete("empNmae");
console.log(empDetails);

console.log(empDetails.size);
console.log(empDetails);

for(let keys of empDetails.values())
{
    console.log(keys)
}

console.log("================")

let myset = new Set();
console.log(myset);

let myset2 = new Set([1,2,3,4,5]);

console.log(myset2);

let myset3 = new Set()
myset3.add(1234)
myset3.add(5678)
myset3.add(1234)

console.log(myset3)

console.log(myset3.size)

myset3.delete(1234)
console.log(myset3)

console.log(myset3.size)

