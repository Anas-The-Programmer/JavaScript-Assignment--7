// SAYLANI JavaScript Assignment #7 – User Data Collection & Local Storage

//  Task 1 – Collect User Information

// let user_name = prompt("Enter your name")
// let user_age = prompt("Enter your age")
// let user_city = prompt("Enter your city")
// let user_profession = prompt("Enter your profession")
// let user_email = prompt("Enter your email")
// let user_phoneNo = prompt("Enter your phone number")


// console.log(`The name of user is ${user_name}`);
// console.log(`The age of user is ${user_age}`);
// console.log(`The city of user is ${user_city}`);
// console.log(`The profession of user is ${user_profession}`);
// console.log(`The email of user is ${user_email}`);
// console.log(`The phone number of user is ${user_phoneNo}`);

// Task 2 – Store Data
let user_name = prompt("Enter your name")
let user_age = prompt("Enter your age")
let user_city = prompt("Enter your city")
let user_profession = prompt("Enter your profession")
let user_email = prompt("Enter your email")
let user_phoneNo = prompt("Enter your phone number")

let user = {
    fullName : user_name,
    age : user_age,
    city : user_city,
    profession : user_profession,
    email : user_email ,
    phoneNo : user_phoneNo
}

let users = [];

users.push(user);

localStorage.setItem("users", JSON.stringify(users));

//Task 3 – Display Data on the Web Page
let div = document.getElementById('div')

let savedUsers = JSON.parse(localStorage.getItem("users"));

savedUsers.forEach(function(user){
    div.innerHTML+=`
    <p></p>
        <p>Name : ${user.fullName}</p>
        <p>Age : ${user.age}</p>
        <p>City : ${user.city}</p>
        <p>Profession :${user.profession}</p>
        <p>Email :${user.email}</p>
        <p>Phone Number : ${user.phoneNo}</p>`
}

)

