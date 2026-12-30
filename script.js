// Sign up user challange
// Create a function that accepts the parameters
// Email
// Password
// Name
// Discord
// Subscription
// Lessons Complete

// Inside the Sign Up function,:
// -Use those parameters to crate a user Object
// -Push that object in the users Array
let users = [
    {
        email: "example@gmail.com",
        password: "test1234",
        name: "John Doe",
        discord: "examplediscord",
        subscription: "VIP+",
        lessonsCompleted: [1, 2, 3, 4]
    },
    {
        email: "imanmusa@gmail.com",
        password: "test1234",
        name: "Iman Musa",
        discord: "imandiscord",
        subscription: "VIP++",
        lessonsCompleted: [1, 2, 3, 4, 5]
    }
]
function signUp(user) {
users.push(user)
}
signUp(
    {
    email: "jamie@gmail.com",
    password:"jamie1234",
    name: "Jamie",
    discord: "jamiediscord", 
    subscription: "VVIP", 
    lessonsCompleted: [1, 2, 3,]
    });
console.log(users)
