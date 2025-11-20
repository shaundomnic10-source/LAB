function changeColor(squareId){
   var square=document.getElementById(squareId);
   var randomColor=getRandomColor();
   square.style.backgroundColor=randomColor;
}
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function flashColors() {
    const boxes = document.querySelectorAll(".flash");
    boxes.forEach(box => {
        box.style.backgroundColor = getRandomColor();
    });
}


setInterval(flashColors, 1.00);