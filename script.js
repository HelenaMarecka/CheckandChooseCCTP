//Funtion to open favourite pop-up.
//Modyfied and based on example from https://www.w3schools.com/howto/howto_js_popup.asp
function favFuntion() {
var popup = document.getElementById("myPopup");
  popup.classList.toggle("show");
  setTimeout(() => {
		popup.classList.remove("show");
	}, 3000);
}

//Camera countdown based on example from: https://www.w3schools.com/howto/howto_js_countdown.asp
let timeLeft = 5;
const display = document.getElementById("count");

const timer = setInterval(() => {
  timeLeft--;
  display.textContent = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(timer);
  }
}, 1000);
