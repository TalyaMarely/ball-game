

function onBallClick() {
    const elBall = document.querySelector('.ball')
    var diameter = Number(elBall.innerText)

    diameter += getRandomInt(20, 60)

    if (diameter > 400) {
        diameter = 100
    }

    elBall.style.width = diameter + 'px'
    elBall.style.height = diameter + 'px'
    elBall.innerText = diameter
    elBall.style.backgroundColor = getRandomColor()
}