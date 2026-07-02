
let userName = prompt("Enter your username");

let  password = prompt("Enter your password");

let userNameDb = "admin";
let  passwordDb = "12345";

if (userName === userNameDb && password === passwordDb)
    {alert("login successful")
}else{
    alert("invalid username or password")
}