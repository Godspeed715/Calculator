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
function clear(){
    firstVar = undefined
    secondVar = undefined
    currentOperator = undefined
    currentVar = 1
    textBox.textContent = 0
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
            clear()
            return "Zero Error"
        }
        else{
            output = divide(var1,var2)
        }
    }

    output = Math.round(output*1000000)/1000000
    firstVar = output
    secondVar = undefined
    justEvaluated = true
    return output
}
function input(num){
    if (justEvaluated && currentOperator==="="){
        textBox.textContent=firstVar
        currentVar = 1
        currentOperator = undefined
    } 
    if(currentVar==1){
        firstVar = !(firstVar===undefined) ? 0 : undefined
        firstVar = firstVar===undefined ? num : firstVar*10 + num 
    }   
    else if (currentVar==2)
        secondVar = secondVar===undefined ? num : secondVar*10 + num
        

}
// declares variables
let firstVar 
let secondVar 
let currentOperator
let currentVar=1
let justEvaluated = false

// declares DOM variables
const textBox = document.querySelector(".text-box")
let numbers = document.querySelectorAll(".number")
numbers = [...numbers]
let operators = document.querySelectorAll(".operator")
operators = [...operators]
let clearBtn = document.querySelector(".clear")

numbers.forEach(number => {
    number.addEventListener("click", (num) => {
        input(parseInt(number.textContent))
        textBox.textContent = currentVar == 1 ? firstVar : secondVar
    })
    
});
// add event listeners to all button with logic i dont understand
operators.forEach(operator => {
    operator.addEventListener("click", (sign) => {
        console.log(currentOperator);
        if (firstVar === undefined)
            return
        else if(currentOperator===undefined){
            textBox.textContent = currentVar == 1 ? firstVar : secondVar
            currentVar = currentVar == 1 ? 2 :1 
            currentOperator = operator.textContent  
        }
        else if(secondVar===undefined){
            currentOperator = operator.textContent
        }
        else if(operator.textContent === "="){
            textBox.textContent = operate(firstVar, secondVar, currentOperator)
            currentOperator = operator.textContent
        }
        else if (!(firstVar===undefined && secondVar===undefined && currentOperator===undefined)) {   
            textBox.textContent = operate(firstVar, secondVar, currentOperator)
            currentOperator = operator.textContent
        }
    })
    
});
// resets values to defaults

clearBtn.addEventListener("click", clear)





