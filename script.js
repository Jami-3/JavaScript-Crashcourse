// The .map Method

// let array = [1, 2, 3, 4, 5]

// let newArray = array.map((element) =>  "Hello, world!")

// console.log(newArray)

// Turn each element in an array from USD to AUD
// Formula: 
// AUD = USD * 1.5
// [10, 20, 30, 40]

// let AUD = [10, 20, 30, 40]
// let newAud = AUD.map((dollars) => dollars * 1.5)
// console.log(newAud)

// Convert without using the .map method 

let USD = [10, 20, 30, 40]
let AUD = []
for (let i = 0; i < USD.length; ++i) {
  if (USD[i]) {
    AUD.push(USD[i] * 1.5)
  }
}
console.log(AUD)