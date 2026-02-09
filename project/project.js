function showDelayedMessage() {
  const element = document.getElementById("n1");
  if (element) { // It's good practice to check if the element exists
        element.style.color = "blue";
  }
}

// Schedule the function to run after 2000 milliseconds (2 seconds)
setTimeout(showDelayedMessage, 3000);

