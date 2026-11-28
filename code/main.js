

function onBallClick(elBall, maxDiameter) {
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