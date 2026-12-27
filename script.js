// DRY - Dont Repeat Yourself
// While loop
// let counter = 1
// while(counter <= 20) {
//     console.log(counter)
//     counter = counter + 1
// }

// for lop
for (let i = 1 ; i <= 15; ++i) {
    if (i % 5 === 0) {
        console.log(`${i} - ASAP Frontend`)
    }
    else if (i % 2 === 0) {
        console.log(`${i} - Frontend`)
    }
    else {
        console.log(`${i} - ASAP`)
    }
}
