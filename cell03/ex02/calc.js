setInterval(function() {
    alert("Please, use me...");
}, 30000);

document.getElementById("calcForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const leftVal = document.getElementById("leftNum").value.trim();
    const rightVal = document.getElementById("rightNum").value.trim();
    const operator = document.getElementById("operator").value;

    const isPositiveInt = (str) => /^\d+$/.test(str);

    if (!isPositiveInt(leftVal) || !isPositiveInt(rightVal)) {
        alert("Error :(");
        return;
    }

    const left = parseInt(leftVal, 10);
    const right = parseInt(rightVal, 10);

    if ((operator === "/" || operator === "%") && right === 0) {
        console.log("It's over 9000!");
        alert("It's over 9000!");
        return;
    }

    let result;
    switch (operator) {
        case "+":
            result = left + right;
            break;
        case "-":
            result = left - right;
            break;
        case "*":
            result = left * right;
            break;
        case "/":
            result = left / right;
            break;
        case "%":
            result = left % right;
            break;
    }

    console.log(result);
    alert(result);
});
