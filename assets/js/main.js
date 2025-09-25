(function ($) {
    "use strict";



 // mobile menu 
    var tpMenuWrap = $('.mobile-menu-active > ul').clone();
    var tpSideMenu = $('.offcanvas-menu nav');
    tpSideMenu.append(tpMenuWrap);
    if ($(tpSideMenu).find('.sub-menu, .mega-menu').length != 0) {
      $(tpSideMenu).find('.sub-menu, .mega-menu').parent().append('<button class="menu-close"><i class="fas fa-chevron-right"></i></button>');
    }

    var sideMenuList = $('.offcanvas-menu nav > ul > li button.menu-close, .offcanvas-menu nav > ul li.has-dropdown > a');
    $(sideMenuList).on('click', function (e) {
      console.log(e);
      e.preventDefault();
      if (!($(this).parent().hasClass('active'))) {
        $(this).parent().addClass('active');
        $(this).siblings('.sub-menu, .mega-menu').slideDown();
      } else {
        $(this).siblings('.sub-menu, .mega-menu').slideUp();
        $(this).parent().removeClass('active');
      }
    });



    // offcanvas bar 
    $(".offcanvas-toogle").on('click', function(){
      $(".offcanvas").addClass("offcanvas-open");
      $(".offcanvas-overlay").addClass("offcanvas-overlay-open");
    });
    $(".offcanvas-close-toggle,.offcanvas-overlay").on('click', function(){
      $(".offcanvas").removeClass("offcanvas-open");
      $(".offcanvas-overlay").removeClass("offcanvas-overlay-open");
    });

    $('.popup-image').magnificPopup({
        type: 'image'
    });
    $('.popup-video').magnificPopup({
        type: 'iframe'
        // other options
    });

// testimonail-slider 
const progressCircles = document.querySelectorAll(".testimonail-author-progress svg");
const progressContents = document.querySelectorAll(".testimonail-author-progress span");

var testi_info = new Swiper(".testimonail-author-info-active", {
  effect: "fade",
  allowTouchMove: false,
});

var testi_thumb = new Swiper(".testimonail-author-active", {
  spaceBetween: 24,
  slidesPerView: 3,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false
  },
  watchSlidesProgress: true,
  watchSlidesVisibility: true,
      breakpoints: {
      0: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 0,
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
      1200: {
        slidesPerView: 3,
        spaceBetween: 24,
      }
  },
});


var swiper__content = new Swiper(".testimonail-active", {
  spaceBetween: 0,
  centeredSlides: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false
  },
  thumbs: {
    swiper: testi_thumb,
  },
  on: {
    slideChange(swiper) {
      // reset সবগুলা
      progressCircles.forEach((circle, i) => {
        circle.style.setProperty("--progress", 0);
        progressContents[i].textContent = "";
      });
      // নতুন active এ start হবে
      testi_info.slideTo(swiper.realIndex);
    },
    autoplayTimeLeft(s, time, progress) {
      let activeIndex = s.realIndex;
      progressCircles[activeIndex].style.setProperty("--progress", 1 - progress);
      progressContents[activeIndex].textContent = `${Math.ceil(time / 1000)}s`;
    }
  }
});



  





})(jQuery);