let defaultMinutes = 25
let minutes = defaultMinutes
let seconds = 0
let sessions = 0

let timerDisplay = document.getElementById("timer")
let startBtn = document.getElementById("start")
let pauseBtn = document.getElementById("pause")
let resetBtn = document.getElementById("reset")
let setTimerBtn = document.getElementById("set-timer")
let minutesInput = document.getElementById("minutes-input")
let sessionsDisplay = document.getElementById("sessions-count")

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
                handleSessionComplete()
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

function resetTimer() {
    pauseTimer()
    minutes = defaultMinutes
    seconds = 0
    updateDisplay()
}

function setCustomTimer() {
    let value = Number(minutesInput.value)

    if (value < 1 || value > 60) {
        alert("Please enter a number between 1 and 60")
        return
    }

    defaultMinutes = value
    resetTimer()
}

function handleSessionComplete() {
    sessions++
    sessionsDisplay.textContent = sessions
    alert("Session Complete!")
    resetTimer()
}

startBtn.addEventListener("click", startTimer)
pauseBtn.addEventListener("click", pauseTimer)
resetBtn.addEventListener("click", resetTimer)
setTimerBtn.addEventListener("click", setCustomTimer)

updateDisplay()
