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

//JavaScript Object এবং JSON-এর পার্থক্য

//javascript object
let user ={
    name:"shishir",
    age:23,
    gender:"male"
};
//json
let user ='{
    "name":"shishir",
    "age":23,
    "gender":"male"
}'

// একটি ফ্রি অনলাইন API থেকে ডেটা আনা হচ্ছে
fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then(response => response.json()) // JSON রেসপন্সকে প্রসেস করা
  .then(data => {
      console.log("প্রাপ্ত ডেটা:", data);
      console.log("টাইটেল:", data.title);
  });
let students = [
  { name: "Shishir", mark: 85 },
  { name: "Apon", mark: 45 },
  { name: "Rahim", mark: 70 }
];

console.log(students[1].mark);

students.forEach(shishir=>console.log(shishir.name));

//
let students = [
  { id: 1, name: "Shishir", mark: 85 },
  { id: 2, name: "Apon", mark: 45 },
  { id: 3, name: "Rahim", mark: 70 }
];

console.log(students[0].mark);

students[1].mark=65;
console.log(students[1].mark);

delete students[0].name;
console.log(students);
//delete in array of object

let students = [
  { id: 1, name: "Shishir", mark: 85 },
  { id: 2, name: "Apon", mark: 45 },
  { id: 3, name: "Rahim", mark: 70 }
];

let shishir = students.filter(st=> st.id !==2);
console.log(shishir); 

output:
//[
  { id: 1, name: 'Shishir', mark: 85 },
  { id: 3, name: 'Rahim', mark: 70 }
]//




