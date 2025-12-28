let minutes = 25
let seconds = 0

let timerDisplay = document.getElementById("timer")

function updateDisplay() {
    let min = minutes < 10 ? "0" + minutes : minutes
    let sec = seconds < 10 ? "0" + seconds : seconds
    timerDisplay.textContent = min + ":" + sec
}

updateDisplay()
