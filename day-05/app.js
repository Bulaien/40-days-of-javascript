let out = ''
for (let i = 1; i < 5; i++) {
    for (let a = 1; a < i; a++) {
        out += '*'
    }
    out += '\n'

}

console.log(out)


//Craete Multiplication Table (Using for loop)
for (let i = 1; i <= 10; i++) {
    console.log(`3x${i} = `, 3 * i)
}

//Find the summation of all odd numbers between 1 to 500 and print them on the console log.

let summation = 0
for (let i = 1; i <= 500; i++) {
    if (i % 2 != 0) {
        summation += i
    }
}
console.log(summation)

//Reverse Digits of a Number (Using while loop)

let output = 0
let input = 6789
while (input !== 0) {
    let digit = input % 10;
    output = output * 10 + digit
    input = Math.floor(input / 10)

}

console.log(output)

//6. Write your understanding on the difefrences between for, while, and do-while loop. Create their flow charts.

//for-loop: iterate for an exact amount of times
//while-loop: loop as long as a condition is met
//do-while: same as while BUT at least one time