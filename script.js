// Objects

let users = [
{
    email: "example@gmail.com", 
    password: "test1234",
    name: "John Doe",
    discord: "examplediscord",
    subscription: "VIP++",
    lessonsCompleted: [1, 2, 3]
},
{
    email: "imanmusa@gmail.com", 
    password: "test1234",
    name: "Iman Musa",
    discord: "imancodes",
    subscription: "VIP+",
    lessonsCompleted: [1, 2, 3]
}
]
console.log(users[0].lessonsCompleted.map(element => element * 3))