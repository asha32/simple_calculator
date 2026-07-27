function find(operator) {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let result;


switch (operator) {
    case "add":
        result = num1 + num2;
        break;

    case "subtract":
        result = num1 - num2;
        break;

    case "multiply":
        result = num1 * num2;
        break;

    case "subtract":
        if (num2 === 0){
            result = "cant divide by zero";
        }
        else{
        result = num1 / num2;
        }
        break;

}
document.getElementById("result").innerHTML = "Result " +result;

}

function square(){

    let num = Number(document.getElementById("num1").value);
    
    let result = num * num;

    document.getElementById("result").innerHTML = "Square is: " + result;
}

function cube(){

    let num = Number(document.getElementById("num1").value);

    let result = num * num * num;

    document.getElementById("result").innerHTML = "Cube is: "+ result;

}