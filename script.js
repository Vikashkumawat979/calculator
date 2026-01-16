const inputVal = document.getElementById('inputVal');
const subVal = document.getElementById('subVal');
const historyDiv = document.getElementById('historyDiv');

function getValue(val){
    //console.log(val);
    if(inputVal.value == '0'){
        inputVal.value =val;
    }
        else if (val == '+' || val == '-' || val == '*' || val == '/' ) {
		if (inputVal.value.split('-').length == 2) {
			solve();
			inputVal.value += val;
		}
		else if (inputVal.value.split('+').length == 2) {
			solve();
			inputVal.value += val;
		}
		else if (inputVal.value.split('*').length == 2) {
			solve();
			inputVal.value += val;
		}
		else if (inputVal.value.split('/').length == 2) {
			solve();
			inputVal.value += val;
		}
		else {
			inputVal.value += val;
		}
	}
    else
        inputVal.value += val;
}

function solve() {
    var equation = inputVal.value;
    var ans;

    if (equation.includes('%')) {
        let op = "";
        if (equation.includes('+')) op = '+';
        else if (equation.includes('-')) op = '-';
        else if (equation.includes('*')) op = '*';
        else if (equation.includes('/')) op = '/';

        if (op !== "") {
            let parts = equation.split(op);
            let num1 = parseFloat(parts[0]);
            let num2 = parseFloat(parts[1]);
            let percentVal = (num1 * num2) / 100;

            if (op === '+') ans = num1 + percentVal;
            else if (op === '-') ans = num1 - percentVal;
            else if (op === '*') ans = num1 * (num2 / 100);
            else if (op === '/') ans = num1 / (num2 / 100);
        } else {
            ans = eval(equation.replace('%', '/100'));
        }
    } else {
        ans = eval(equation);
    }
    subVal.value = equation + "=";
    inputVal.value = ans;
    shoveHistory(equation, ans);
}

function clearAll(){
    subVal.value = "";
    inputVal.value = "0";
}
function shoveHistoryButton() {
    if (historyDiv.style.display === 'none') {
        historyDiv.style.display = 'block'; 
    } else {
        historyDiv.style.display = 'none'; 
    }
}

function shoveHistory(equation,ans){
    // string or template literals
	historyDiv.innerHTML += `<div class="his">
								<p>${equation} = </p>
								<p>${ans}</p>
							</div>`;

	// historyDiv.innerHTML += `<div class="his">
	// 							<p>${subVal.value}</p>
	// 							<p>${inputVal.value}</p>
	// 						</div>`;

}

function removeLastdigit(){
    if(inputVal.value.length > 1)
        inputVal.value = inputVal.value.slice(0,-1);
    else{
        inputVal.value = inputVal.value.slice(0,-1);
        inputVal.value = "0";
    }
}

function clearHistory() {
	var choice = confirm("Are you sure you want to delete history ?");

	if (choice) {
		historyDiv.innerHTML = "";
	}
}


