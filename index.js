import dotenv from "dotenv";


dotenv.config({
    path: "./.env"
});

let myusername = process.env.username;
console.log("Start of an Awesome projectts");
console.log("My username is " + myusername);