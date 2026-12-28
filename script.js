// Looping through an array using the for loop

// let people = [18, 20, 16, 15, 21]
// for (let i = 0; i < people.length; ++i) {
//   console.log(i)
// }

// Filter out the people who are not 18+ years old
// ...without using the filter method

// [18, 20, 16, 15, 21]

let people = [18, 20, 16, 15, 21];
let adults = [];
for (let i = 0; i < people.length; ++i) {
  if (people[i] >= 18) {
    adults.push(people[i])
  }
}
console.log(adults)
