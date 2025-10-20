//User Input 
let input1 = document.querySelector('#Number1')
let input2 = document.querySelector('#Number2')
//Result
let result = document.querySelector('#result')
//Buttons
let addBtn = document.querySelector('#Add')
let subBtn = document.querySelector('#Sub')
let mulBtn = document.querySelector('#Mul')
let divBtn = document.querySelector('#Div')
let clearBtn = document.querySelector('#Clear')
// Calculation Functions
function add(Number1, Number2) {
    return Number1 + Number2
}
function sub(Number1, Number2) {
    return Number1 - Number2
}
function mul(Number1, Number2) {
    return Number1 * Number2
}
function div(Number1, Number2) {
    return Number1 / Number2
}
function clear() {
    input1.value = ''
    input2.value = ''
    result.innerText = ''
}
// Call back  Function
addBtn.addEventListener('click', () => {
    let value1 = Number(input1.value)
    let value2 = Number(input2.value)
    let sum = add(value1, value2)
    result.innerText = sum
})
subBtn.addEventListener('click', () => {
    let value1 = Number(input1.value)
    let value2 = Number(input2.value)
    let sub1 = sub(value1, value2)
    result.innerText = sub1
})
mulBtn.addEventListener('click', () => {
    let value1 = Number(input1.value)
    let value2 = Number(input2.value)
    let mul1 = mul(value1, value2)
    result.innerText = mul1
})
divBtn.addEventListener('click', () => {
    let value1 = Number(input1.value)
    let value2 = Number(input2.value)
    let div1 = div(value1, value2)
    result.innerText = div1
})
clearBtn.addEventListener('click', clear)


