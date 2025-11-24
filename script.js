//your JS code here. If required.
const textInput = document.getElementById("text");
const delayInput = document.getElementById("delay");
const btn = document.getElementById("btn");
const output = document.getElementById("output");

// A function that returns a promise resolved after given delay
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

btn.onclick = async function () {
  const message = textInput.value;
  const delay = Number(delayInput.value);

  // Optional: clear previous output
  output.innerText = "";

  // Wait for the specified delay
  await wait(delay);

  // Display the message
  output.innerText = message;
};
