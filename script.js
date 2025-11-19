const body = document.body

const btnTheme = document.querySelector('.fa-moon')
const btnHamburger = document.querySelector('.fa-bars')

const addThemeClass = (bodyClass, btnClass) => {
  body.classList.add(bodyClass)
  btnTheme.classList.add(btnClass)
}

const getBodyTheme = localStorage.getItem('portfolio-theme')
const getBtnTheme = localStorage.getItem('portfolio-btn-theme')

addThemeClass(getBodyTheme, getBtnTheme)

const isDark = () => body.classList.contains('dark')

const setTheme = (bodyClass, btnClass) => {

	body.classList.remove(localStorage.getItem('portfolio-theme'))
	btnTheme.classList.remove(localStorage.getItem('portfolio-btn-theme'))

  addThemeClass(bodyClass, btnClass)

	localStorage.setItem('portfolio-theme', bodyClass)
	localStorage.setItem('portfolio-btn-theme', btnClass)
}

const toggleTheme = () =>
	isDark() ? setTheme('light', 'fa-moon') : setTheme('dark', 'fa-sun')

btnTheme.addEventListener('click', toggleTheme)

const displayList = () => {
	const navUl = document.querySelector('.nav__list')

	if (btnHamburger.classList.contains('fa-bars')) {
		btnHamburger.classList.remove('fa-bars')
		btnHamburger.classList.add('fa-times')
		navUl.classList.add('display-nav-list')
	} else {
		btnHamburger.classList.remove('fa-times')
		btnHamburger.classList.add('fa-bars')
		navUl.classList.remove('display-nav-list')
	}
}

btnHamburger.addEventListener('click', displayList)

const scrollUp = () => {
	const btnScrollTop = document.querySelector('.scroll-top')

	if (
		body.scrollTop > 500 ||
		document.documentElement.scrollTop > 500
	) {
		btnScrollTop.style.display = 'block'
	} else {
		btnScrollTop.style.display = 'none'
	}
}

document.addEventListener('scroll', scrollUp)
/* ----------------------------
   Typing Animation for About Role
-----------------------------*/

const typingElement = document.getElementById("typing-text");

const roles = [
  "Computer Science and Engineering student at RNSIT",
  "Aspiring Software Engineer",
  "Tech Enthusiast",
  "Into Web Development",
  "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = roles[roleIndex];

  if (!isDeleting) {
    typingElement.textContent = currentText.slice(0, ++charIndex);
    if (charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500); // pause before deleting
      return;
    }
  } else {
    typingElement.textContent = currentText.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 80);
}

typeEffect();
/* ============================
   jQuery Enhancements
===============================*/

$(document).ready(function () {

  /* --------------------------
     1. Smooth Scroll on Nav Click
  ---------------------------- */
  $('.nav__list-item a').on('click', function (e) {
    const target = $(this).attr('href');
    if (target.startsWith("#")) {
      e.preventDefault();
      $('html, body').animate(
        { scrollTop: $(target).offset().top - 60 },
        600
      );
    }
  });

  /* --------------------------
     2. Project Cards Fade-in
  ---------------------------- */
  $('.project').css({ opacity: 0, transform: "translateY(20px)" });

  $(window).on("scroll", function () {
    $('.project').each(function () {
      const top = $(this).offset().top;
      const scroll = $(window).scrollTop();
      const windowHeight = $(window).height();

      if (top < scroll + windowHeight - 100) {
        $(this).animate({ opacity: 1 }, 400);
        $(this).css({ transform: "translateY(0)" });
      }
    });
  });

  /* --------------------------
     3. jQuery Scroll-to-Top Animation
  ---------------------------- */
  $('.scroll-top').click(function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  /* --------------------------
     4. Hamburger Menu (jQuery Version)
  ---------------------------- */
  $('.nav__hamburger').click(function () {
    $('.nav__list').toggleClass('display-nav-list');
    $(this).find("i").toggleClass("fa-bars fa-times");
  });

});
