function openMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('open');
}
var typed = new Typed(".text",{
    strings:[ "Content Creator", " Sales Agent" ,"Brand Owner"],
    typeSpeed:70,
    backSpeed:70,
    backDelay:100,
    loop:true
});



// تفعيل تأثير الـ Scroll Reveal على السيكشن About
ScrollReveal().reveal('.about .left ', {
  origin: 'left',
  distance: '300px',
  duration: 1000,
  delay: 300,
  reset: true
});

// تأثير إضافي على العنوان داخل الـ about
ScrollReveal().reveal('.about h3', {
  origin: 'top',
  distance: '400px',
  duration: 800,
  delay: 500,
  reset: true
});

// تأثير على الصورة داخل الـ about
ScrollReveal().reveal('.about .a ', {
  origin: 'right',
  distance: '1000px',
  duration: 1000,
  delay: 700,
  reset: true
});
ScrollReveal().reveal('.about .b', {
  origin: 'right',
  distance: '1000px',
  duration: 1000,
  delay: 850,
  reset: true
});
//////////////////////
// تفعيل تأثير الـ Scroll Reveal على السيكشن About
// تأثير إضافي على العنوان داخل الـ about
ScrollReveal().reveal('.portfolio .one ', {
  origin: 'left',
  distance: '400px',
  duration: 800,
  delay: 600,
  reset: true
});

// تأثير على الصورة داخل الـ about
ScrollReveal().reveal('.portfolio .two ', {
  origin: 'bottom',
  distance: '200px',
  duration: 1000,
  delay: 600,
  reset: true
});
ScrollReveal().reveal('.portfolio .three', {
  origin: 'right',
  distance: '400px',
  duration: 1000,
  delay: 600,
  reset: true
});