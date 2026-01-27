// Primitive data type:

let name1: string = "Bharath"
let name2: string = 'India'
let name3:string = `Hindustan`

console.log("Name1 is: ", name1)
console.log("Name2 is: ", name2)cld

console.log("Name3 is: ", name3)

console.log("All Names are: ", `${name1} ${name2} ${name3}`)


let array: string[] = ["demo","admin", "samba", "dinga"]
 console.log(array);


 let product: {readonly id:number, name: string} = 
 {id: 1001, name:"laptop"}

 console.log(product);

// product.id = 2002; //  id is the READONLY value


let emplyeDetails : {name: string, address : 
                                          { city : string,
                                            pin : number
                                          }
} = {name : "Raju", address: 
                       { city: "Pune", 
                         pin: 12358}
                       }
 console.log(emplyeDetails);                      


 console.log("=================---------==============")

 interface data {
    name : string;
    id : number;
    city: string,
    visastatus: boolean
 },


 let empdata: data = {name:"Raju", id:2323, city: "mumbai", visastatus: true} 

 console.log(empdata)

