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
    if (sign=="+")
        return add(var1,var2)
    else if (sign=="-")
        return subtract(var1,var2)
    else if (sign=="*")
        return multiply(var1,var2)
    else if (sign=="/")
        return divide(var1,var2)
}

let firstVar 
let secondVar
let operator
