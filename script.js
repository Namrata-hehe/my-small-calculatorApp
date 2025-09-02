function calculate(operator){
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    let result;

    if(isNaN(num1) || isNaN(num2)){
        document.getElementById('result').textContent = "Result : Please enter valid numbers.";
        return;
    }

    switch(operator){
        case '+':
            result = num1+num2;
            break;
        case '-':
            result = num1-num2;
            break;
        case '*':
            result = num1*num2;
            break;
        case '/':
            if(num2===0) {
                document.getElementById('result').textContent="Result : Cannot be divided by zero";
                return;

            }
            result = num1/num2;
            break;
        default:
            result = "Invalid operator";
        
    }

    document.getElementById('result').textContent = "Result : " + result;
}