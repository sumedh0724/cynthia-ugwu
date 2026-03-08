 
let prevX=0, prevY=0; 
let timeout=0;
let diffX, diffY;

Shery.mouseFollower({
  skew: true,
  ease: "easeInOut",
  duration: 1,
});


// function circleSkew(){
//     window.addEventListener('mousemove', function(dets){
//         clearTimeout(timeout);
//         diffX = dets.clientX-prevX;
//         diffY = dets.clientY-prevY;
//         prevX=dets.clientX;
//         prevY=dets.clientY;
//          diffX = gsap.utils.clamp(0.6, 1.2, diffX);
//     diffY = gsap.utils.clamp(0.6, 1.2, diffY);
//     mini.style.transform = ` translate(${dets.clientX-50}px, ${dets.clientY-5}px) scale(${diffX}, ${diffY})`;
    
//     timeout=setTimeout(function(){
//          mini.style.transform = `translate(${dets.pageX-50}px, ${dets.pageY-5}px) scale(1, 1)`;

//         },100)
//     });
    
// }

// circleSkew();


function headAnimations(){
    let tl = gsap.timeline();
    tl.from('#nav', {
        y: 0,
        opacity: 0,
        duration: 1,
        ease: "expo.out"
    })

    .to('.bounding h1, .bounding h3', {
        y: 0,
        opacity: .5,
        duration: 1,
        stagger: .4,
        ease: "expo.out"
    })
    
    .to('.bounding h3', {
        y: 0,
        opacity: 1,
        duration: 1.3,
        ease: "expo.out"
    })
    
    .to('#availability h3', {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "expo.out"
    }, "-=2")
    
    .to('#menubtn',{
        y:'100%',
        duration: 1,
        delay: -1
    })
    
    tl.to('#footer', {
        y: 0,
        delay: -1,
        opacity: 1,
        duration: 1,
        ease: "expo.out"
    })

}

headAnimations();

document.querySelectorAll(".contents").forEach(function(content){

  let img = content.querySelector("img");

  content.addEventListener("mouseenter", function(){
    gsap.to(content.querySelector(".moveImg"), { opacity: 1 });
  });

    // content.addEventListener("mouseenter", function(){
    // gsap.to(img, { opacity: 1 });
    // });


  let prevRota=0;

  content.addEventListener("mousemove", function(dets){
    const rect = content.getBoundingClientRect();

    let imgCons = img.getBoundingClientRect();

    let rotaVal = dets.clientX - prevRota;

    console.log(content.querySelector(".moveImg"));

    prevRota = dets.clientX;

    gsap.to(content.querySelector("img"), {
      x: dets.clientX - rect.left - imgCons.width/2,
      y: dets.clientY - rect.top - imgCons.height/2,
      rotation: gsap.utils.clamp(-20, 20, rotaVal)
    });

    // gsap.to(img, {
    //   x: dets.clientX - rect.left - imgCons.width/2,
    //   y: dets.clientY - rect.top - imgCons.height/2,
    //   rotation: gsap.utils.clamp(-20, 20, rotaVal)
    // });
  });

  content.addEventListener("mouseleave", function(){
    gsap.to(content.querySelector("img"), { opacity: 0
    });
  });

});

let links = document.querySelectorAll(".links a");
// console.log(links);
gsap.to(links,{
    y:'-100%',
    duration: 0.01
})

// console.log(menu);
let menu=document.querySelector('#menubtn');
menu.addEventListener('click',function(){
    gsap.to(menu,{
        y:'200%'
    });
    gsap.to(links,{
        y:'0%',
        stagger:.25,
        duration:.5
    });
})
