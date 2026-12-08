function press(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function calculate() {
    var z = document.getElementById('display').value;
    var result = eval(z);

    document.getElementById('display').value = result;
}