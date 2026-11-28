
var gTimeout
var gInterval
var gHistory = []
var gFuture = []
var gMoves = 0
var gSeconds = 0
var gTimer

function onBallClick(elBall, maxDiameter) {
    saveState()

    var diameter = Number(elBall.innerText)

    diameter += getRandomInt(20, 60)

    if (diameter >= maxDiameter) {
        diameter = 100
    }

    elBall.style.width = diameter + 'px'
    elBall.style.height = diameter + 'px'
    elBall.innerText = diameter
    elBall.style.backgroundColor = getRandomColor()
}

function swapBalls() {
    saveState()

    var balls = document.querySelectorAll('.ball')
    var ball1 = balls[0]
    var ball2 = balls[1]

    var size1 = ball1.innerText
    var size2 = ball2.innerText

    var color1 = ball1.style.backgroundColor || getComputedStyle(ball1).backgroundColor
    var color2 = ball2.style.backgroundColor || getComputedStyle(ball2).backgroundColor

    ball1.style.width = size2 + 'px'
    ball1.style.height = size2 + 'px'
    ball1.innerText = size2
    ball1.style.backgroundColor = color2

    ball2.style.width = size1 + 'px'
    ball2.style.height = size1 + 'px'
    ball2.innerText = size1
    ball2.style.backgroundColor = color1
}

function shrinkBalls() {
    saveState()

    var balls = document.querySelectorAll('.ball')

    for (var i = 0; i < 2; i++) {
        var diameter = Number(balls[i].innerText)

        diameter -= getRandomInt(20, 60)
        diameter = Math.max(100, diameter)

        balls[i].style.width = diameter + 'px'
        balls[i].style.height = diameter + 'px'
        balls[i].innerText = diameter
    }
}

function changeBackground() {
    saveState()

    document.body.style.backgroundColor = getRandomColor()
}

function resetGame() {
    saveState()
    stopAutoPlay()

    var balls = document.querySelectorAll('.ball')

    for (var i = 0; i < 2; i++) {
        balls[i].style.width = '100px'
        balls[i].style.height = '100px'
        balls[i].innerText = 100
        balls[i].style.backgroundColor = ''
    }

    document.body.style.backgroundColor = ''
}

function startAutoPlay() {
    stopAutoPlay()

    var cycles = 0

    gTimeout = setTimeout(function () {
        gInterval = setInterval(function () {
            var balls = document.querySelectorAll('.ball')

            for (var i = 0; i < 4; i++) {
                balls[i].click()
            }

            cycles++

            if (cycles === 10) {
                stopAutoPlay()
            }
        }, 2000)
    }, 2000)
}

function stopAutoPlay() {
    clearTimeout(gTimeout)
    clearInterval(gInterval)
}

function getState() {
    var balls = document.querySelectorAll('.ball')

    return {
        balls: [
            {
                size: balls[0].innerText,
                color: balls[0].style.backgroundColor
            },
            {
                size: balls[1].innerText,
                color: balls[1].style.backgroundColor
            }
        ],
        background: document.body.style.backgroundColor
    }
}

function restoreState(state) {
    var balls = document.querySelectorAll('.ball')

    for (var i = 0; i < 2; i++) {
        balls[i].innerText = state.balls[i].size
        balls[i].style.width = state.balls[i].size + 'px'
        balls[i].style.height = state.balls[i].size + 'px'
        balls[i].style.backgroundColor = state.balls[i].color
    }

    document.body.style.backgroundColor = state.background
}

function saveState() {
    gHistory.push(getState())
    gFuture = []
    gMoves++
    document.querySelector('#moves').innerText = gMoves
    updateButtons()
    startTimer()
}

function undo() {
    if (!gHistory.length) return

    gFuture.push(getState())
    restoreState(gHistory.pop())
    updateButtons()
}

function redo() {
    if (!gFuture.length) return

    gHistory.push(getState())
    restoreState(gFuture.pop())
    updateButtons()
}

function updateButtons() {
    document.querySelector('#undo').disabled = !gHistory.length
    document.querySelector('#redo').disabled = !gFuture.length
}

function startTimer() {
    if (gTimer) return

    gTimer = setInterval(function () {
        gSeconds++
        document.querySelector('#timer').innerText = gSeconds
    }, 1000)
}
