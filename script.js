function add(a, b){
    return a+b
}
function subtract(a, b){
    return a-b
}
function multiply(a, b){
    return a*b
}
function divide(a, b){
    return a/b
}
function operate(var1, var2, sign){
    let output
    if (sign=="+")
        output = add(var1,var2)
    else if (sign=="-")
        output = subtract(var1,var2)
    else if (sign=="×")
        output = multiply(var1,var2)
    else if (sign=="÷")
        output = divide(var1,var2)

    firstVar = output
    secondVar = 0
    
    return output
}
function input(num){
    if(currentVar==1)
        firstVar = firstVar==undefined ? num : firstVar*10 + num 
    else if (currentVar==2)
        secondVar = secondVar==undefined ? num : secondVar*10 + num

}

function clear(){
    firstVar = 0
    secondVar = 0
    currentOperator = undefined
    textBox.textContent = firstVar
}
// function diplay(){
//     if (currentVar==1)

// }

let firstVar = 0
let secondVar = 0
let currentOperator
let currentVar=1
const textBox = document.querySelector(".text-box")

let numbers = document.querySelectorAll(".number")
numbers = [...numbers]

numbers.forEach(number => {
    number.addEventListener("click", (num) => {
        input(parseInt(number.textContent))
        textBox.textContent = currentVar == 1 ? firstVar : secondVar
    })
    
});

let operators = document.querySelectorAll(".operator")
operators = [...operators]

operators.forEach(operator => {
    operator.addEventListener("click", (sign) => {
        currentOperator = sign.target.textContent
        console.log(sign.target.textContent);
        if(currentOperator===undefined){
            textBox.textContent = currentVar == 1 ? firstVar : secondVar
            currentVar = currentVar == 1 ? 2 :1   
        }
        else if (currentOperator==="="){
            currentVar=1
            currentOperator = undefined
            operate(firstVar,secondVar,currentOperator)
            textBox.textContent = firstVar
            
        }
        else {
            operate(firstVar, secondVar, currentOperator)
            textBox.textContent = firstVar
        }
         currentOperator = operator.textContent
    })
    
});

let clearBtn = document.querySelector(".clear")
clearBtn.addEventListener("click", clear)





