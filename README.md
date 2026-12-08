# Ex.06 Design of a Standard Calculator
## Date: 6/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html
<html>
<head>
    <title>Calculator</title>
    <link rel="stylesheet" href="calc.css">
    <script src="calc.js"></script>
</head>
<body>

    <div class="calculator">
        <input type="text" id="display">

        <div class="buttons">
            <button onclick="press('7')">7</button>
            <button onclick="press('8')">8</button>
            <button onclick="press('9')">9</button>
            <button onclick="press('+')">+</button>

            <button onclick="press('4')">4</button>
            <button onclick="press('5')">5</button>
            <button onclick="press('6')">6</button>
            <button onclick="press('-')">-</button>

            <button onclick="press('1')">1</button>
            <button onclick="press('2')">2</button>
            <button onclick="press('3')">3</button>
            <button onclick="press('*')">*</button>

            <button onclick="clearDisplay()">C</button>
            <button onclick="press('0')">0</button>
            <button onclick="calculate()">=</button>
            <button onclick="press('/')">/</button>
        </div>
    </div>

    <footer>
         VIJAYAN M - (26018999) &copy;
    </footer>

</body>
</html>
calc.css
body {
    text-align: center;
    background-color: gray;
    display: flex;
    justify-content: center;
    align-items: center;
}

.calculator {
    width: 260px;
    border: 10px solid black;
    padding: 10px;
    border-radius : 5px;
}

input {
    width: 200px;
    height: 35px;
    font-size: 20px;
    margin-bottom: 10px;
}

button {
    width: 45px;
    height: 45px;
    font-size: 18px;
    margin: 2px;
    border-radius:20px;
}

footer {
    position: fixed;
    bottom: 0px;
    left: 0px;
    width: 100%;
    background-color: green;
    color: white;
    padding: 5px;
}
calc.js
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
```

## OUTPUT:
![alt text](image.png)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
