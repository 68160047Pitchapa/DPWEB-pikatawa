$(document).ready(function() {
    setInterval(function() {
        alert("Please, use me...");
    }, 30000);

    $("#calcForm").submit(function(event) {
        event.preventDefault();

        const leftVal = $.trim($("#leftNum").val());
        const rightVal = $.trim($("#rightNum").val());
        const operator = $("#operator").val();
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
            case "+": result = left + right; break;
            case "-": result = left - right; break;
            case "*": result = left * right; break;
            case "/": result = left / right; break;
            case "%": result = left % right; break;
        }

        console.log(result);
        alert(result);
    });
});
