
function toMobile(){
    var elements = document.querySelectorAll(".desktop");
    for(var i = 0; i < elements.length; i++){
        elements[i].classList.add("hidden");
    }
    var ele = document.querySelectorAll(".mobile");
    for(var i = 0; i < ele.length; i++){
        ele[i].classList.remove("hidden");
    }
    var el = document.querySelectorAll(".chwidth");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("dw");
        el[i].classList.add("mw");
    }
    var ele = document.querySelectorAll("header");
    for(var i = 0; i < ele.length; i++){
        ele[i].classList.add("mheader");
    }
}

function toDesktop(){
    var elements = document.querySelectorAll(".mobile");
    for(var i = 0; i < elements.length; i++){
        elements[i].classList.add("hidden");
    }
    var ele = document.querySelectorAll(".desktop");
    for(var i = 0; i < ele.length; i++){
        ele[i].classList.remove("hidden");
    }
    var el = document.querySelectorAll(".chwidth");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("mw");
        el[i].classList.add("dw");
    }
    var ele = document.querySelectorAll("header");
    for(var i = 0; i < ele.length; i++){
        ele[i].classList.remove("mheader");
    }
}

function detectPlatform(q){
    if (q.matches) {
        toDesktop();
    } else {
        toMobile();
    }
}

// Create a MediaQueryList object
var x = window.matchMedia("(min-aspect-ratio: 4/5)")

detectPlatform(x);

// Attach listener function on state changes
x.addEventListener("change", function() {
    detectPlatform(x);
  }); 