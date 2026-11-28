

function onBallClick() {
    const elBall = document.querySelector('.ball')
    let diameter = elBall.offsetWidth

    diameter += 50

    elBall.style.width = diameter + 'px'
    elBall.style.height = diameter + 'px'
    elBall.innerText = diameter
}