const log = console.log.bind(console)

// let monthlySalary = 12300
// let bonus = 20

// let yearlySalary = monthlySalary * 12

// let includedSalary = yearlySalary + (yearlySalary / 100 * bonus)

// log(`your monthly salary is: ${monthlySalary}, your yearly salary is: ${yearlySalary} and your bonusincluded salary is ${includedSalary}`)
// let color = 'red'

// switch (color) {
//     case 'green': {
//         log('GO')
//     }
//         break;
//     case 'red': {
//         log('STOP')
//     }
//         break;
// }


// let numbers = 0
// for (let i = 1; i <= 20; i++) {
//     if (i % 3 == 0) {

//         console.log(`aktuelle nummer:${i} ${numbers}`)
//     }
// }

// let out = ''
// for (let i = 1; i < 50; i++) {
//     for (let a = 1; a < i; a++) {
//         out += '*'
//     }
//     out += '\n'

// }

// log(out)


// function toFahrenheit(celsius) {
//     return (celsius * 5 / 2) + 32
// }

// log(toFahrenheit(20))

// function toCelsius(fahrenheit) {
//     return Math.round((fahrenheit - 32) * 5 / 9)
// }
// log(toCelsius(98))

function facturial(n) {
    let number = 1
    for (let i = 1; i <= n; i++) {
        number *= i
    }
    return number

}

log(facturial(6))


function recursive(n) {
    if (n === 0 || n === 1) {
        return 1
    }
    return n * recursive(n - 1)

}
log(recursive(10))
