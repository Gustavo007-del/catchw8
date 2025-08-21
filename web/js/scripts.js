document.getElementById('login-btn').addEventListener('click', function(e) {
  e.preventDefault();
  var loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
  loginModal.show();
});

document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");

  const adjustNavbar = () => {
    if (window.scrollY > 50) {
      navbar.classList.add("shrink"); 
    } else {
      navbar.classList.remove("shrink"); 
    }
  };

  
  window.addEventListener("scroll", adjustNavbar);
});

document.getElementById('login-btn').addEventListener('click', function(e) {
  e.preventDefault();
  var loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
  loginModal.show();
});


$(document).ready(function() {
  
  $('.slider').slick({
    slidesToShow: 1,         
    slidesToScroll: 1,       
    infinite: true,          
    autoplay: true,          
    autoplaySpeed: 2000,     
             
  });
});


document.addEventListener('DOMContentLoaded', function () {
  $('.logo-slider').slick({
    infinite: true,         
    slidesToShow: 6,          
    slidesToScroll: 2,       
    autoplay: true,          
    autoplaySpeed: 2000,      
    arrows: false,            
    dots: false,           
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,    
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,   
          slidesToScroll: 1,
        }
      }
    ]
  });
});




$(document).ready(function(){

  $('.industry-slider').slick({

    slidesToShow: 4,
    
    slidesToScroll: 1,

    autoplay: true,

    autoplaySpeed: 4000,

    dots:false,

    arrows: false,

    responsive: [

      {

        breakpoint: 768,

        settings: {

          slidesToShow: 2,

          slidesToScroll: 1

        }

      },

      {

        breakpoint: 480,

        settings: {

          slidesToShow: 1,

          slidesToScroll: 1

        }

      }

    ]

  });

});
