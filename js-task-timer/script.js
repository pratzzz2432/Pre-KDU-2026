let minutes = 25
let seconds = 0

let timerDisplay = document.getElementById("timer")
let startBtn = document.getElementById("start")
let pauseBtn = document.getElementById("pause")

let intervalId = null

function updateDisplay() {
    let min = minutes < 10 ? "0" + minutes : minutes
    let sec = seconds < 10 ? "0" + seconds : seconds
    timerDisplay.textContent = min + ":" + sec
}

function startTimer() {
    if (intervalId !== null) {
        return
    }

    intervalId = setInterval(() => {
        if (seconds === 0) {
            if (minutes === 0) {
                clearInterval(intervalId)
                intervalId = null
                return
            }
            minutes--
            seconds = 59
        } else {
            seconds--
        }

        updateDisplay()
    }, 1000)
}

function pauseTimer() {
    clearInterval(intervalId)
    intervalId = null
}

startBtn.addEventListener("click", startTimer)
pauseBtn.addEventListener("click", pauseTimer)

updateDisplay()
