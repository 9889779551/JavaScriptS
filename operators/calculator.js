// calculator

function add(a,b){
    return a+b;
}
function substract(a,b){
    return a-b;
}
function multiply(a,b){
    return a**b;
}
function devide(a,b){
    if (b===0){
        return "Cannot divide by zero";
    }
    return a/b;

}

function calculator(a,b,operator){

switch(operator){
    case "+":
    return add(a,b);

    case "-":
    return substract(a,b);
    
    case "*":
    return multiply(a,b);

    case "/":
        return devide(a,b);
}
}
 

console.log("addition=",calculator(10,20,"+"));
console.log("substract=",calculator(10487594552,287898514,"-"));
console.log("multiply=",calculator(10487594552,287898514,"*"));
console.log("devide=",calculator(10487594552,287898514,"/"));

