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
let isPaused = false

function updateDisplay() {
    let min = minutes < 10 ? "0" + minutes : minutes
    let sec = seconds < 10 ? "0" + seconds : seconds
    timerDisplay.textContent = min + ":" + sec
}

function startOrStopTimer() {
    if (intervalId !== null) {
        clearInterval(intervalId)
        intervalId = null
        startBtn.textContent = "Start"
        return
    }

    startBtn.textContent = "Stop"
    pauseBtn.textContent = "Pause"
    isPaused = false

    intervalId = setInterval(() => {
        if (seconds === 0) {
            if (minutes === 0) {
                clearInterval(intervalId)
                intervalId = null
                startBtn.textContent = "Start"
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

function pauseOrResumeTimer() {
    if (intervalId === null) {
        return
    }

    if (!isPaused) {
        clearInterval(intervalId)
        intervalId = null
        pauseBtn.textContent = "Resume"
        isPaused = true
    } else {
        pauseBtn.textContent = "Pause"
        isPaused = false
        startOrStopTimer()
    }
}

function resetTimer() {
    clearInterval(intervalId)
    intervalId = null
    minutes = defaultMinutes
    seconds = 0
    startBtn.textContent = "Start"
    pauseBtn.textContent = "Pause"
    isPaused = false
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

startBtn.addEventListener("click", startOrStopTimer)
pauseBtn.addEventListener("click", pauseOrResumeTimer)
resetBtn.addEventListener("click", resetTimer)
setTimerBtn.addEventListener("click", setCustomTimer)

updateDisplay()
