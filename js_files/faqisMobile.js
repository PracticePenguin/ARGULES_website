function faqToMobile(){
    var el = document.querySelectorAll(".milestones");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("milestones");
        el[i].classList.add("m_milestones");
    }
    var el = document.querySelectorAll(".achievements");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("achievements");
        el[i].classList.add("m_achievements");
    }
    var el = document.querySelectorAll(".faq");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("faq");
        el[i].classList.add("m_faq");
    }
    var el = document.querySelectorAll(".questions");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("questions");
        el[i].classList.add("m_questions");
    }
}

function faqToDesktop(){
    var el = document.querySelectorAll(".m_milestones");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("m_milestones");
        el[i].classList.add("milestones");
    }
    var el = document.querySelectorAll(".m_achievements");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("m_achievements");
        el[i].classList.add("achievements");
    }
    var el = document.querySelectorAll(".m_faq");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("m_faq");
        el[i].classList.add("faq");
    }
    var el = document.querySelectorAll(".m_questions");
    for(var i = 0; i < el.length; i++){
        el[i].classList.remove("m_questions");
        el[i].classList.add("questions");
    }
}

function faqdetectPlatform(q){
    if (q.matches) {
        faqToDesktop();
    } else {
        faqToMobile();
    }
}

// Create a MediaQueryList object
var x = window.matchMedia("(min-aspect-ratio: 4/5)")

faqdetectPlatform(x);

// Attach listener function on state changes
x.addEventListener("change", function() {
    faqdetectPlatform(x);
  }); 