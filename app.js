/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');
const displayArea = document.querySelector('.display');
/*-------------------------------- Variables --------------------------------*/
let number1 = null;
let operator = null;
let operations = []; // Array storing numbers and operators to be operated on
let operators = ["+", "-", "*","/"]

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/


calculator.addEventListener('click', (event) =>{
    
    // Store the values ​​of the clicked numbers in number1.
    if(event.target.classList.contains('number') ){
        // When the result of an operation has been displayed and then a number is selected instead of an operator, 
        // the display is cleared to show only the value of the last selected button. 
        // And the operation array is cleared.
        if (operations.length == 1){
            displayArea.textContent = ""; 
            operations = [];
        }
        if(number1 === null ){
            number1 = event.target.innerText;
            displayArea.textContent += event.target.innerText; // Displays the value of the selected numbers or operators.
            // console.log(`number1: ${number1}`);
        }else if( number1 !== null && operator === null){ 
            number1+= event.target.innerText; // Build numbers of more than one digit
            displayArea.textContent += event.target.innerText; // Displays the value of the selected numbers or operators on the screen.
            // console.log(`number1: ${number1}`);
        }
    }

    // If the value clicked is an operator, it is stored in the `operator` variable 
    // and the number and its respective operator are added to the `operations` array.
    if(event.target.classList.contains('operator')){

        if(event.target.innerText === "C"){
            operations = [];
            number1 = null;
            operator = null;
            displayArea.textContent = ""; 
            // console.log(operations);
        }else{

            if(event.target.innerText === '+' ){
                operator = '+';
                // console.log(operator);
            }
            if(event.target.innerText === '*' ){
                operator = '*';
                // console.log(operator);
            }
            if(event.target.innerText === '-'){
                operator = '-';
                // console.log(operator);
            }

            if(event.target.innerText === '/'){
                operator = '/';
                // console.log(operator);
            }
            if(number1 !== null){
                operations.push(number1); 
            }
            
            if (!operators.includes(operations[operations.length - 1])){
                displayArea.textContent += operator;
                operations.push(operator);
            }
            // console.log(operations);
            number1 = null;
            operator = null;
        }
    }

    if(event.target.innerText === '='){
        operations.push(number1);
        number1 = null;
        
        // Verify that there are at least 2 numbers and an operator to perform the 
        // operation and that the last element of the array is not an operator.
        if( operations.length > 2 && !operators.includes(operations[length-1]) ){
            let numberA;
            let numberB;
            let result;

            while(operations.length>1){
                // The first 3 elements of the array are selected to make the operations
                numberA = parseInt(operations[0]);
                operator = operations[1];
                numberB = parseInt(operations[2]);   
                
                if (operator === "+"){
                    result = addsNumbers(numberA,numberB);
                }

                if (operator === "*"){
                    result = multiplyNumbers(numberA,numberB);
                }

                if (operator === "-"){
                    result = subtractNumbers(numberA,numberB);
                }

                if (operator === "/"){
                    result = divideNumbers(numberA,numberB);
                }

                // The first 3 elements of the array are
                // removed and replaced by the result of the operation.
                operations.splice(0,3,result.toString());
                displayArea.textContent = operations[0]; // Displays the final result of the operations
                // console.log(operations);
            }
            number1 = null;
            operator = null;
        }

    }

})

/*-------------------------------- Functions --------------------------------*/

const addsNumbers = (num1,num2) => {
    return((num1) + (num2));
}

const multiplyNumbers = (num1,num2) => {
    return((num1) * (num2));
}

const subtractNumbers = (num1,num2) => {
    return((num1) - (num2));
}

const divideNumbers = (num1,num2) => {
    if(num2 === 0){
        return("Undefined");
    }else{
        return((num1) / (num2));
    }
}
