//json string thake javascript object 
let jsonString = '{"name": "Rahim", "age": 25}';

let shishir = JSON.parse(jsonString);
console.log(shishir.name);
console.log(shishir.age);

//javascript object thake json string

let user ={
    name:"shishir",
    age:23,
    gender:"male"
};
let apon = JSON.stringify(user);
console.log(apon); //{"name":"shishir","age":23,"gender":"male"}

