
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
}

function detectPlatform(){
    if (screen.width < screen.height) {
        toMobile();
    } else {
        toDesktop();
    }
}

detectPlatform();
