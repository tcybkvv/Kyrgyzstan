//SCROLL HEADER

const changeHeaderColor = () => {
    const header = document.querySelector('.menu');
    if (window.scrollY > 1) {
        header.style.backdropFilter = 'blur(10px)';
        header.style.border = 'none'
    }else if(window.scrollY < 1) {
        header.style.border = '2px solid rgba(0, 0, 0, 0.04)'
        header.style.backdropFilter = 'none';
    }else {
        header.style.backdropFilter = 'none';
    }
};

window.addEventListener('scroll', changeHeaderColor);

//MAIN PAGE

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slides li');
    let currentIndex = 0;
    const totalSlides = slides.length;

    const showSlide = (index) => {
        slides.forEach((slide, i) => {
            slide.style.opacity = i === index ? '1' : '0';
        });
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        showSlide(currentIndex);
    };

    setInterval(nextSlide, 3000);
});

//SLIDER

const sliderImage = document.querySelectorAll('.history__image');
const sliderNavigatorTitle = document.querySelectorAll('.history__navigator__title');
const sliderNavigator = document.querySelector('.history__navigator');

let currentTab = 0;

const hideTabContent = () => {
    sliderImage.forEach((item) => {
        item.style.display = 'none'
    });
    sliderNavigatorTitle.forEach((item) => {
        item.classList.remove('history__navigator__title__active')
    });
};

const showTabContent = (index = 0) => {
    sliderImage[index].style.display = 'block';
    sliderNavigatorTitle[index].classList.add('history__navigator__title__active');
};

hideTabContent();
showTabContent();

sliderNavigator.onclick = (event) => {
    if (event.target.classList.contains('history__navigator__title')) {
        sliderNavigatorTitle.forEach((tabItem, tabIndex) => {
            if (event.target === tabItem) {
                hideTabContent();
                currentTab = tabIndex;
                showTabContent(currentTab);
            }
        });
    }
};

//MODAL

const modal = document.querySelector('.modal');
const modalTriggerButton = document.querySelector('.button');
const modalCloseButton = document.querySelector('.modal_close');
const video = document.querySelector('.modal__video');

const openModal = () => {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

const closeModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
    video.pause();
    video.currentTime = 0;
}

modalTriggerButton.onclick = () => openModal();
modalCloseButton.onclick = () => closeModal();
modal.onclick = (event) => {
    if (event.target === modal) {
        closeModal();
    }
}

//MUSIC BTN

document.addEventListener("DOMContentLoaded", () => {
    // Плейлист музыки (замените ссылками на ваши музыкальные файлы)
    const playlist = ["musics/uluu-toolor.mp3", "musics/son-kol.mp3", "musics/akbugu.mp3", "musics/kyrgyzkochu.mp3", "musics/mashbotoi.mp3"];
    let currentTrackIndex = 0;
    let audio = new Audio(playlist[currentTrackIndex]);

    const musicBtn = document.getElementById("music-btn");
    const additionalButtonsContainer = document.getElementById("additional-buttons-container");
    let additionalButtonsVisible = false;

    musicBtn.addEventListener("click", () => {
        additionalButtonsVisible = !additionalButtonsVisible;
        toggleAdditionalButtons();
    });

    const toggleAdditionalButtons = () => {
        if (additionalButtonsVisible) {
            createButtons();
        } else {
            removeButtons();
        }
    };

    const createButtons = () => {
        additionalButtonsContainer.innerHTML = '';
        const buttonClasses = ["musicBtn", "musicBtn", "musicBtn"];
        const buttonImages = ["images/icon_prev.png", "images/icon_play.png", "images/icon_next.png"];
        for (let i = 0; i < 3; i++) {
            const newBtn = document.createElement("button");
            newBtn.classList.add(buttonClasses[i]);
            const img = document.createElement("img");
            img.src = buttonImages[i];
            img.alt = "Button " + (i + 1);
            newBtn.appendChild(img);
            additionalButtonsContainer.appendChild(newBtn);
            setTimeout(() => {
                newBtn.classList.add('fadeIn');
            }, i * 100);
        }
    };

    const removeButtons = () => {
        const buttons = additionalButtonsContainer.querySelectorAll('.musicBtn');
        buttons.forEach((btn, index) => {
            btn.classList.add('fadeOut');
            btn.addEventListener('animationend', () => {
                btn.remove();
            });
        });
    };

    additionalButtonsContainer.addEventListener("click", (event) => {
        const target = event.target.closest("button.musicBtn");
        if (!target) return;

        const playBtn = target.querySelector("img");
        if (!playBtn) return;

        if (target.classList.contains("musicBtn")) {
            if (target.classList.contains("musicBtn")) {
                if (target.classList.contains("musicBtn")) {
                    if (playBtn.src.includes("icon_prev.png")) {
                        currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
                        audio.src = playlist[currentTrackIndex];
                        audio.play();
                    } else if (playBtn.src.includes("icon_play.png")) {
                        audio.play();
                        playBtn.src = "images/icon_stop.png";
                    } else if (playBtn.src.includes("icon_stop.png")) {
                        audio.pause();
                        playBtn.src = "images/icon_play.png";
                    } else if (playBtn.src.includes("icon_next.png")) {
                        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
                        audio.src = playlist[currentTrackIndex];
                        audio.play();
                    }
                }
            }
        }
    });

    document.addEventListener("click", (event) => {
        const isClickInsideMusicButton = musicBtn.contains(event.target) || additionalButtonsContainer.contains(event.target);
        if (!isClickInsideMusicButton && additionalButtonsVisible) {
            additionalButtonsVisible = false;
            removeButtons();
        }
    });
});

//CUISINE

const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');

let currentIndex = 0;

function updateSliderPosition() {
    const slideWidth = slides[0].clientWidth;
    slider.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
}

prevButton.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = slides.length - 3;
    }
    updateSliderPosition();
});

nextButton.addEventListener('click', () => {
    if (currentIndex < slides.length - 3) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    updateSliderPosition();
});

updateSliderPosition();

//ARCHITECTURE

const architectureBackground = document.querySelector('.architecture__background');
const architectureSliderWrapper = document.querySelector('.architecture_slider_wrapper');
const architecturePrevButton = document.querySelector('.prev-button');
const architectureNextButton = document.querySelector('.next-button');
const architectureSlides = Array.from(architectureSliderWrapper.querySelectorAll('.architecture_slider'));
let slideIndex = 0;

architecturePrevButton.addEventListener('click', showPreviousSlide);
architectureNextButton.addEventListener('click', showNextSlide);

function showPreviousSlide() {
    slideIndex = (slideIndex - 1 + architectureSlides.length) % architectureSlides.length;
    updateSlider();
}

function showNextSlide() {
    slideIndex = (slideIndex + 1) % architectureSlides.length;
    updateSlider();
}

function updateSlider() {
    architectureSlides.forEach((slide, index) => {
        if (index === slideIndex) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    const activeSlide = document.querySelector('.architecture_slider.active');
    const activeImage = activeSlide.querySelector('.architecture_image');
    const backgroundImage = window.getComputedStyle(activeImage).backgroundImage;
    architectureBackground.style.backgroundImage = backgroundImage;
}

updateSlider();
