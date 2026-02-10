# Character Counter Mini-Project

## Overview

This is a simple web-based character counter application. It allows users to type text in a textarea and see:

- The number of characters typed.
- The remaining characters allowed (up to 100).
- It prevents typing beyond the maximum limit.
- A reset button to clear the text.

The app is built using HTML, CSS, and JavaScript. It's responsive and has a clean, modern design.

## Files

- `index.html`: The main HTML structure.
- `index.css`: The styling for the app.
- `app.js`: The JavaScript logic for functionality.

## How It Works

1. **User Interface**: A centered container with a title, textarea, character counts, and a reset button.
2. **Typing**: As you type, the counts update in real-time.
3. **Limit Enforcement**: If you try to type more than 100 characters, it stops accepting input.
4. **Reset**: Clears everything back to start.

## Code Explanation

### HTML (index.html)

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Character Counter</title>
    <link rel="stylesheet" href="./index.css" />
  </head>
  <body>
    <div class="container">
      <h2>Character Counter</h2>
      <textarea id="textInput" placeholder="Start typing..."></textarea>
      <p>Characters Typed :: <span id="typedCount">0</span></p>
      <p>Characters Remaining :: <span id="remainingCount">100</span></p>
      <button id="resetBtn">RESET</button>
    </div>
    <script src="./app.js"></script>
  </body>
</html>
```

- **DOCTYPE and html**: Standard HTML5 setup.
- **head**: Sets character encoding, title, and links the CSS file.
- **body**: Contains the main content.
- **.container**: A div that holds all elements.
- **h2**: The title.
- **textarea**: Where users type. Has an id for JS to access.
- **p elements**: Display the counts. Spans inside have ids for updating.
- **button**: Reset button.
- **script**: Links the JS file.

### CSS (index.css)

```css
body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  color: #333;
}

.container {
  background: #ffffff;
  padding: 30px;
  width: 400px;
  max-width: 90%;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

h2 {
  margin: 0;
  color: #4a4a4a;
  font-size: 24px;
  font-weight: 600;
}

textarea {
  width: 100%;
  height: 150px;
  resize: none;
  padding: 15px;
  font-size: 16px;
  font-family: inherit;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  outline: none;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

textarea:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

p {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

#typedCount,
#remainingCount {
  font-weight: bold;
  font-size: 18px;
}

#remainingCount {
  color: #28a745;
}

button {
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 25px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

button:active {
  transform: translateY(0);
}
```

- **body**: Sets font, gradient background, flexbox for centering, full height.
- **.container**: White background, padding, fixed width with max-width for responsiveness, rounded corners, shadow, flex column layout.
- **h2**: Styled title.
- **textarea**: Full width, no resize, padding, border, focus effects, box-sizing to fit.
- **p**: Flex layout to space text and numbers.
- **Spans**: Bold, larger font.
- **button**: Gradient background, rounded, hover effects.

### JavaScript (app.js)

```javascript
const textInput = document.getElementById("textInput");
const typedCount = document.getElementById("typedCount");
const remainingCount = document.getElementById("remainingCount");
const maxLength = 100;
const RB = document.getElementById("resetBtn");

function updateCounts() {
  let currentLength = textInput.value.length;
  if (currentLength > maxLength) {
    textInput.value = textInput.value.substring(0, maxLength);
    currentLength = maxLength;
  }
  typedCount.textContent = currentLength;
  const remaining = maxLength - currentLength;
  remainingCount.textContent = remaining;
  if (remaining < 0) {
    remainingCount.style.color = "red";
  } else {
    remainingCount.style.color = "green";
  }
}

textInput.addEventListener("input", updateCounts);

RB.addEventListener("click", () => {
  textInput.value = "";
  updateCounts();
});

// Initialize counts on load
updateCounts();
```

- **Variables**: Get references to HTML elements and set max length.
- **updateCounts()**: Checks length, trims if over, updates typed and remaining, changes color.
- **Event Listeners**: On input, update counts. On reset, clear and update.
- **Initialization**: Runs on page load to set initial values.

## How to Run

1. Open `index.html` in a web browser.
2. Start typing in the textarea.
3. Watch the counts update.
4. Click RESET to clear.

## Learning Points

- **HTML**: Structure with semantic elements and ids.
- **CSS**: Flexbox for layout, responsive design, transitions for interactivity.
- **JS**: DOM manipulation, event handling, real-time updates.

Feel free to modify and experiment!</content>
<parameter name="filePath">c:\Users\chara\Downloads\10KCODERS\73R-FRONTEND\JAVASCRIPT\MINI-PROJECTS USING JS\Character Counter\README.md
