    
    // Hamburger Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });
    }

// Slick Slider Initialization
$(document).ready(function(){
  $('.menu-grid').slick({
    dots: false,
    infinite: true,     
    speed: 500,         
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,      
    autoplaySpeed: 2000, 
    arrows: false,        
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2
          
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          arrows: false 
        }
      }
    ]
  });
});

$(document).ready(function(){
  $('.popular-coffee-slider').slick({
    slidesToShow: 3,     
    dots: false,         
    arrows: true,        
    infinite: true, 
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1, 
          
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1, 
          arrows: true,
        }
      }
    ]
  });
});


$(document).ready(function(){
  $('.community-slider').slick({

    slidesToShow: 3,
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    appendArrows: $('.slider-nav'), 
    prevArrow: '<button type="button" class="slick-prev">&larr;</button>', 
    nextArrow: '<button type="button" class="slick-next">&rarr;</button>', 

    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
          centerPadding: '80px',
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: '20px',
          arrows: true,
        }
      }
    ]
  });
});


// video popup

document.addEventListener("DOMContentLoaded", () => {
    const videoThumbnails = document.querySelectorAll('.video-thumbnail');
    const popup = document.getElementById('video-popup');
    const closeButton = document.querySelector('.close-button');
    const videoPlayerContainer = document.getElementById('video-player-container');

    function getYouTubeVideoId(url) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }

    const openPopup = (thumbnail) => {
        const videoSrc = thumbnail.getAttribute('href');
        const youTubeVideoId = getYouTubeVideoId(videoSrc);

        videoPlayerContainer.innerHTML = '';

        const placeholder = document.createElement('div');
        placeholder.className = 'popup-video-placeholder';
        
        if (youTubeVideoId) {
            placeholder.style.backgroundImage = `url(https://i.ytimg.com/vi/${youTubeVideoId}/hqdefault.jpg)`;
        } else {

            placeholder.style.backgroundColor = '#000';
        }
        placeholder.dataset.videoId = youTubeVideoId;
        placeholder.innerHTML = '<div class="popup-play-button"></div>';
        videoPlayerContainer.appendChild(placeholder);

        popup.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const loadAndPlayVideo = (container, videoId) => {
        container.innerHTML = ''; 
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1`;
        iframe.allow = "autoplay; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.frameBorder = "0";
        container.appendChild(iframe);
    };

    const closePopup = () => {
        popup.classList.remove('active');
        document.body.style.overflow = '';
        videoPlayerContainer.innerHTML = '';
    };

    videoThumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', (event) => {
            event.preventDefault();
            openPopup(thumbnail);
        });
    });

    videoPlayerContainer.addEventListener('click', (event) => {
        const placeholder = event.target.closest('.popup-video-placeholder');
        if (placeholder) {
            const videoId = placeholder.dataset.videoId;
            if (videoId) {
                loadAndPlayVideo(videoPlayerContainer, videoId);
            }
        }
    });

    closeButton.addEventListener('click', closePopup);

    popup.addEventListener('click', (event) => {
        if (event.target === popup) {
            closePopup();
        }
    });
});




