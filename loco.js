const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});


let mini = document.getElementById("minicircle");

let x=0, y=0;

function circleScrollMover(){

    window.addEventListener ('mousemove', function(dets){
        clearTimeout(timeout);
        x=dets.clientX;
        y=dets.clientY;
        circleSkew();
    });

    // window.addEventListener("scroll", () => {
    //     mini.style.transform = ` translate(${dets.clientX-50}px, ${dets.clientY-5}px) scale(${diffX}, ${diffY})`;
    // });

}

// circleScrollMover();