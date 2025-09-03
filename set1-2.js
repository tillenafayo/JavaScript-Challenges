//A JS program to determine if a user is a minor, youth or elder
let yearOfBirth = prompt("Enter your year of birth:");
let str = `${yearOfBirth}`;
let currentYear = 2025;
let age = currentYear - yearOfBirth;

if (str.length !== 4) 
{console.log("Invalid year of birth");}
else if (age < 18) {
    console.log("You are a minor");
} else if (age >= 18 && age <= 36) {
    console.log("You are a youth");
} else {
    console.log("You are an elder");
}