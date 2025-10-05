        // Tab functionality
        document.addEventListener('DOMContentLoaded', function() {
            const tabButtons = document.querySelectorAll('.tab-button');
            const tabContents = document.querySelectorAll('.tab-content');

            tabButtons.forEach(button => {
                button.addEventListener('click', () => {
                    const tabId = button.getAttribute('data-tab');
                    
                    // Remove active classes
                    tabButtons.forEach(btn => btn.classList.remove('active'));
                    tabContents.forEach(content => content.classList.remove('active'));
                    
                    // Add active classes
                    button.classList.add('active');
                    document.getElementById(tabId + '-tab').classList.add('active');
                });
            });
        });

        // Calculator functionality
        let currentInput = '0';
        let previousInput = null;
        let operator = null;
        let waitingForNewValue = false;

        function updateDisplay() {
            document.getElementById('calc-current').textContent = currentInput;
            if (operator && previousInput !== null) {
                document.getElementById('calc-previous').textContent = `${previousInput} ${operator}`;
            } else {
                document.getElementById('calc-previous').textContent = '';
            }
        }

        function inputNumber(num) {
            if (waitingForNewValue) {
                currentInput = num;
                waitingForNewValue = false;
            } else {
                currentInput = currentInput === '0' ? num : currentInput + num;
            }
            updateDisplay();
        }

        function inputDecimal() {
            if (waitingForNewValue) {
                currentInput = '0.';
                waitingForNewValue = false;
            } else if (currentInput.indexOf('.') === -1) {
                currentInput += '.';
            }
            updateDisplay();
        }

        function inputOperator(nextOperator) {
            const inputValue = parseFloat(currentInput);

            if (previousInput === null) {
                previousInput = inputValue;
            } else if (operator) {
                const currentValue = previousInput || 0;
                const newValue = performCalculation(currentValue, inputValue, operator);
                
                currentInput = String(newValue);
                previousInput = newValue;
            }

            waitingForNewValue = true;
            operator = nextOperator;
            updateDisplay();
        }

        function calculate() {
            if (operator && previousInput !== null) {
                const inputValue = parseFloat(currentInput);
                const newValue = performCalculation(previousInput, inputValue, operator);
                currentInput = String(newValue);
                previousInput = null;
                operator = null;
                waitingForNewValue = true;
                updateDisplay();
            }
        }

        function performCalculation(firstValue, secondValue, operator) {
            switch (operator) {
                case '+': return firstValue + secondValue;
                case '-': return firstValue - secondValue;
                case '×': return firstValue * secondValue;
                case '÷': return secondValue !== 0 ? firstValue / secondValue : 0;
                case '%': return firstValue % secondValue;
                default: return secondValue;
            }
        }

        function clearCalculator() {
            currentInput = '0';
            previousInput = null;
            operator = null;
            waitingForNewValue = false;
            updateDisplay();
        }

        // Length converter
        const lengthUnits = {
            meters: 1,
            kilometers: 1000,
            centimeters: 0.01,
            millimeters: 0.001,
            miles: 1609.344,
            yards: 0.9144,
            feet: 0.3048,
            inches: 0.0254
        };

        function convertLength() {
            const fromValue = parseFloat(document.getElementById('from-value').value);
            const fromUnit = document.getElementById('from-unit').value;
            const toUnit = document.getElementById('to-unit').value;
            const toValueElement = document.getElementById('to-value');

            if (isNaN(fromValue) || fromValue === '') {
                toValueElement.textContent = '0';
                return;
            }

            const meters = fromValue * lengthUnits[fromUnit];
            const result = meters / lengthUnits[toUnit];
            
            toValueElement.textContent = result.toFixed(6).replace(/\.?0+$/, '');
        }

        function swapUnits() {
            const fromUnit = document.getElementById('from-unit');
            const toUnit = document.getElementById('to-unit');
            const fromValue = document.getElementById('from-value');
            const toValue = document.getElementById('to-value');

            // Swap units
            const tempUnit = fromUnit.value;
            fromUnit.value = toUnit.value;
            toUnit.value = tempUnit;

            // Swap values
            fromValue.value = toValue.textContent || '0';
            
            convertLength();
        }

        // Add event listeners for length converter
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('from-unit').addEventListener('change', convertLength);
            document.getElementById('to-unit').addEventListener('change', convertLength);
        });

        // Age calculator
        function calculateAge() {
            const birthDateInput = document.getElementById('birth-date').value;
            const errorElement = document.getElementById('age-error');
            const resultElement = document.getElementById('age-result');

            if (!birthDateInput) {
                errorElement.textContent = 'Please enter your birth date';
                resultElement.innerHTML = '';
                return;
            }

            const birthDate = new Date(birthDateInput);
            const today = new Date();

            if (birthDate > today) {
                errorElement.textContent = 'Birth date cannot be in the future';
                resultElement.innerHTML = '';
                return;
            }

            if (birthDate.getFullYear() < 1900) {
                errorElement.textContent = 'Please enter a valid birth year';
                resultElement.innerHTML = '';
                return;
            }

            errorElement.textContent = '';

            // Calculate age
            let years = today.getFullYear() - birthDate.getFullYear();
            let months = today.getMonth() - birthDate.getMonth();
            let days = today.getDate() - birthDate.getDate();

            if (days < 0) {
                months--;
                const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
                days += lastMonth.getDate();
            }

            if (months < 0) {
                years--;
                months += 12;
            }

            // Calculate total days
            const totalDays = Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24));

            // Calculate days until next birthday
            const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
            if (nextBirthday < today) {
                nextBirthday.setFullYear(today.getFullYear() + 1);
            }
            const nextBirthdayDays = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

            resultElement.innerHTML = `
                <div class="result-card">
                    <h3 class="result-title">Your Age</h3>
                    <div class="result-grid">
                        <div class="result-item">
                            <div class="result-value">${years}</div>
                            <div class="result-label">Years</div>
                        </div>
                        <div class="result-item">
                            <div class="result-value">${months}</div>
                            <div class="result-label">Months</div>
                        </div>
                        <div class="result-item">
                            <div class="result-value">${days}</div>
                            <div class="result-label">Days</div>
                        </div>
                    </div>
                    <div class="result-info">
                        <div class="result-row">
                            <span class="result-row-label">Total Days Lived</span>
                            <span class="result-row-value">${totalDays.toLocaleString()}</span>
                        </div>
                        <div class="result-row">
                            <span class="result-row-label">Next Birthday</span>
                            <span class="result-row-value">${nextBirthdayDays === 0 ? 'Today!' : nextBirthdayDays + ' days'}</span>
                        </div>
                    </div>
                </div>
            `;
        }

        // BMI Calculator
        let bmiUnit = 'metric';

        function toggleBMIUnit(unit) {
            bmiUnit = unit;
            const buttons = document.querySelectorAll('.unit-option');
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            if (unit === 'metric') {
                document.getElementById('weight-label').textContent = 'Weight (kg)';
                document.getElementById('height-label').textContent = 'Height (cm)';
                document.getElementById('weight').placeholder = 'Enter weight in kg';
                document.getElementById('height').placeholder = 'Enter height in cm';
            } else {
                document.getElementById('weight-label').textContent = 'Weight (lbs)';
                document.getElementById('height-label').textContent = 'Height (inches)';
                document.getElementById('weight').placeholder = 'Enter weight in lbs';
                document.getElementById('height').placeholder = 'Enter height in inches';
            }

            // Clear previous results and errors
            document.getElementById('bmi-result').innerHTML = '';
            document.getElementById('bmi-error').textContent = '';
        }

        function calculateBMI() {
            const weightInput = parseFloat(document.getElementById('weight').value);
            const heightInput = parseFloat(document.getElementById('height').value);
            const errorElement = document.getElementById('bmi-error');
            const resultElement = document.getElementById('bmi-result');

            if (!weightInput || !heightInput || weightInput <= 0 || heightInput <= 0) {
                errorElement.textContent = 'Please enter valid weight and height values';
                resultElement.innerHTML = '';
                return;
            }

            errorElement.textContent = '';

            // Convert to metric if needed
            let weightKg = weightInput;
            let heightM = heightInput;

            if (bmiUnit === 'imperial') {
                weightKg = weightInput * 0.453592; // pounds to kg
                heightM = heightInput * 0.0254; // inches to meters
            } else {
                heightM = heightInput / 100; // cm to meters
            }

            // Calculate BMI
            const bmi = weightKg / (heightM * heightM);

            // Determine category
            let category, status, statusClass;
            if (bmi < 18.5) {
                category = 'Underweight';
                status = 'underweight';
                statusClass = 'bmi-underweight';
            } else if (bmi < 25) {
                category = 'Normal weight';
                status = 'normal';
                statusClass = 'bmi-normal';
            } else if (bmi < 30) {
                category = 'Overweight';
                status = 'overweight';
                statusClass = 'bmi-overweight';
            } else {
                category = 'Obese';
                status = 'obese';
                statusClass = 'bmi-obese';
            }

            // Calculate ideal weight range (BMI 18.5-24.9)
            const idealWeightMin = 18.5 * heightM * heightM;
            const idealWeightMax = 24.9 * heightM * heightM;

            let idealMinDisplay, idealMaxDisplay;
            if (bmiUnit === 'imperial') {
                idealMinDisplay = (idealWeightMin / 0.453592).toFixed(1) + ' lbs';
                idealMaxDisplay = (idealWeightMax / 0.453592).toFixed(1) + ' lbs';
            } else {
                idealMinDisplay = idealWeightMin.toFixed(1) + ' kg';
                idealMaxDisplay = idealWeightMax.toFixed(1) + ' kg';
            }

            resultElement.innerHTML = `
                <div class="result-card">
                    <h3 class="result-title">BMI Result</h3>
                    <div class="result-grid">
                        <div class="result-item ${statusClass}">
                            <div class="result-value">${bmi.toFixed(1)}</div>
                            <div class="result-label">BMI</div>
                        </div>
                        <div class="result-item ${statusClass}">
                            <div class="result-value" style="font-size: 1.2rem;">${category}</div>
                            <div class="result-label">Status</div>
                        </div>
                    </div>
                    <div class="result-info">
                        <div class="result-row">
                            <span class="result-row-label">Ideal Weight Range</span>
                            <span class="result-row-value">${idealMinDisplay} - ${idealMaxDisplay}</span>
                        </div>
                        <div class="result-row">
                            <span class="result-row-label">BMI Categories</span>
                            <span class="result-row-value">
                                <div style="font-size: 0.8rem; line-height: 1.4;">
                                    < 18.5: Underweight<br>
                                    18.5-24.9: Normal<br>
                                    25-29.9: Overweight<br>
                                    ≥ 30: Obese
                                </div>
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }

        // Initialize calculator display
        updateDisplay();

        // Create animated doodle background
        function createDoodleBackground() {
            const doodleContainer = document.getElementById('doodleBackground');
            const mathSymbols = ['+', '−', '×', '÷', '=', '%', '√', '∑', '∞', 'π', '∆', '∫', '≈', '≠', '≤', '≥', '°', '²', '³', '½', '¼', '¾'];
            const shapes = ['circle', 'triangle', 'square', 'hexagon'];
            
            // Create floating math symbols
            for (let i = 0; i < 25; i++) {
                const symbol = document.createElement('div');
                symbol.className = 'doodle-element';
                symbol.textContent = mathSymbols[Math.floor(Math.random() * mathSymbols.length)];
                symbol.style.left = Math.random() * 100 + '%';
                symbol.style.animationDelay = Math.random() * 20 + 's';
                symbol.style.fontSize = (Math.random() * 2 + 1) + 'rem';
                doodleContainer.appendChild(symbol);
            }
            
            // Create geometric shapes
            for (let i = 0; i < 15; i++) {
                const shape = document.createElement('div');
                const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
                shape.className = `geometric-shape ${shapeType}`;
                shape.style.left = Math.random() * 100 + '%';
                shape.style.top = Math.random() * 100 + '%';
                shape.style.animationDelay = Math.random() * 30 + 's';
                doodleContainer.appendChild(shape);
            }
            
            // Create calculator-themed doodles
            const calcElements = ['📱', '🔢', '📊', '📏', '⚖️', '🎂', '📅', '⏰', '🧮', '📐', '📈', '💯'];
            for (let i = 0; i < 12; i++) {
                const element = document.createElement('div');
                element.className = 'doodle-element';
                element.textContent = calcElements[Math.floor(Math.random() * calcElements.length)];
                element.style.left = Math.random() * 100 + '%';
                element.style.animationDelay = Math.random() * 25 + 's';
                element.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
                element.style.opacity = '0.08';
                doodleContainer.appendChild(element);
            }
        }

        // Initialize doodle background
        createDoodleBackground();

        // Add more doodles periodically for dynamic effect
        setInterval(() => {
            const doodleContainer = document.getElementById('doodleBackground');
            if (doodleContainer.children.length < 60) {
                const mathSymbols = ['+', '−', '×', '÷', '=', '%', '√', '∑', '∞', 'π'];
                const symbol = document.createElement('div');
                symbol.className = 'doodle-element';
                symbol.textContent = mathSymbols[Math.floor(Math.random() * mathSymbols.length)];
                symbol.style.left = Math.random() * 100 + '%';
                symbol.style.fontSize = (Math.random() * 2 + 1) + 'rem';
                doodleContainer.appendChild(symbol);
                
                // Remove old elements to prevent memory buildup
                setTimeout(() => {
                    if (symbol.parentNode) {
                        symbol.parentNode.removeChild(symbol);
                    }
                }, 25000);
            }
        }, 3000);
    