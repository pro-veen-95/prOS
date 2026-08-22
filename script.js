dragElement(document.getElementById("intro"));
function dragElement(element){
    var initialX=0;
    var initialY=0;
    var currentX=0;
    var currentY=0;
    element.onmousedown = startDragging;

    function startDragging(e){
        e = e || window.event;
        e.preventDefault();
        document.onmouseup= stopDragging;
        document.onmousemove= dragElementMove;
        initialX = e.clientX;
        initialY = e.clientY;
    }

    function dragElementMove(e) {
        e = e || window.event;
        e.preventDefault();
        currentX = initialX - e.clientX;
        currentY = initialY - e.clientY;
        initialX = e.clientX;
        initialY = e.clientY;
        element.style.top = (element.offsetTop - currentY) + "px";
        element.style.left = (element.offsetLeft - currentX) + "px";
    }

    function stopDragging() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}