let count = 0;

const countElement = document.getElementById("count");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
const clearButton = document.getElementById("clear");
const errorElement = document.getElementById("error");

clearButton.style.display = "none";

incrementButton.addEventListener("click", function () {
    count++;
    countElement.textContent = count;

    errorElement.textContent = "";
    clearButton.style.display = "block";
});

decrementButton.addEventListener("click", function () {
    if (count === 0) {
        errorElement.textContent = "Error : Cannot decrement below 0";
        return;
    }

    count--;
    countElement.textContent = count;
    errorElement.textContent = "";

    if (count === 0) {
        clearButton.style.display = "none";
    }
});

clearButton.addEventListener("click", function () {
    count = 0;
    countElement.textContent = count;
    clearButton.style.display = "none";
    errorElement.textContent = "";
});