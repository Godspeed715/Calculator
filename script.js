// Description: A simple calculator script that performs basic arithmetic operations

// Function declarations 
"use strict";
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
    else if (sign=="÷"){
        if (var2===0){
            textBox.textContent = "undefined"
            firstVar = 0
            secondVar = 0   
            return output // Return early to avoid further calculations
        }
        else{
            output = divide(var1,var2)
        }
    }
    ans = output
    firstVar = 0
    secondVar = 0
    return output
}
function input(num){
    if (justEvaluated) {
        firstVar = num;
        secondVar = 0;
        currentVar = 2;
        justEvaluated = false;
        textBox.textContent = firstVar;
        return;
    }
    if(currentVar==1)
        firstVar = firstVar==undefined ? num : firstVar*10 + num 
    else if (currentVar==2)
        secondVar = secondVar==undefined ? num : secondVar*10 + num
}
function clear(){
    firstVar = undefined
    secondVar = undefined
    currentOperator = undefined
}

// Declaration of variables
let firstVar 
let secondVar
let ans  
let currentOperator
let currentVar=1

// Declaration of DOM elements
const textBox = document.querySelector(".text-box")
let numbers = document.querySelectorAll(".number")
numbers = [...numbers]
let operators = document.querySelectorAll(".operator")
operators = [...operators]
let clearBtn = document.querySelector(".clear")
let justEvaluated = false; // Add this flag

textBox.textContent = 0 // Initialize the text box to display 0

// Event listeners for numbers and operators and clear button
numbers.forEach(number => {
    number.addEventListener("click", (num) => {
        input(parseInt(number.textContent))
        textBox.textContent = currentVar == 1 ? firstVar : secondVar
    })
    
});
operators.forEach(operator => {
    operator.addEventListener("click", (sign) => {
        if (!(firstVar===undefined && secondVar===undefined)){
            operate(firstVar, secondVar, currentOperator)
        }
    })
});
clearBtn.addEventListener("click", clear)





