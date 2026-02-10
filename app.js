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