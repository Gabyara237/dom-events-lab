/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');
/*-------------------------------- Variables --------------------------------*/
let number1 = null;
let number2 = null; 
let operator = null;

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/


calculator.addEventListener('click', (event) =>{
    // Store the values ​​of the clicked numbers in number1 and number2 .
    if(event.target.classList.contains('number') ){
        if(number1 === null){
            number1 = event.target.innerText;
            console.log(`number1: ${number1}`);
        }else if( number1 !== null && operator === null){
            number1+= event.target.innerText;
            console.log(`number1: ${number1}`);
        }else if (operator !== null && number2 === null){
            number2 = event.target.innerText;
            console.log(`number2: ${number2}`);
        }else{
            number2 += event.target.innerText;
            console.log(`number2: ${number2}`);
        }
    }

    // The clicked operator is stored in the `operator` variable.
    if(event.target.classList.contains('operator')){

        if(event.target.innerText === '+' ){
        operator = '+';
        console.log(operator);
        }
        if(event.target.innerText === '*' ){
            operator = '*';
            console.log(operator);
        }
        if(event.target.innerText === '-'){
            operator = '-';
            console.log(operator);
        }

        if(event.target.innerText === '/'){
            operator = '/';
            console.log(operator);
        }
    }

    // Verify that both numbers and an operator are available before calling the functions that perform the operations
    if(event.target.innerText === '=' && number1 !== null && number2 != null && operator !== null){
       let numberA = parseInt(number1)
       let numberB = parseInt(number2)
       
        if (operator === "+"){
            addsNumbers(numberA,numberB);
        }

        if (operator === "*"){
            multiplyNumbers(numberA,numberB);
        }

        if (operator === "-"){
            subtractNumbers(numberA,numberB);
        }

        if (operator === "/"){
            divideNumbers(numberA,numberB);
        }

        number1 = null;
        number2 = null; 
        operator = null;
    }

})

/*-------------------------------- Functions --------------------------------*/

const addsNumbers = (num1,num2) => {
    console.log((num1) + (num2));
}

const multiplyNumbers = (num1,num2) => {
    console.log((num1) * (num2));
}

const subtractNumbers = (num1,num2) => {
    console.log((num1) - (num2));
}

const divideNumbers = (num1,num2) => {
    if(num2 === 0){
        console.log("Undefined");
    }else{
        console.log((num1) / (num2));
    }
}
