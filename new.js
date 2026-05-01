const myName = require("./start")

const {modulus, subtract} = require("./middle")

myName()
console.log(modulus(20, 6))
console.log(subtract(10, 5))