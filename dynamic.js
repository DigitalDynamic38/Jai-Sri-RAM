const videos = document.querySelectorAll('.video-box video');
const buttons = document.querySelectorAll('.buttons-container button');
let currentIndex = 0;

function play(num) {
    currentIndex = num - 1;

    videos.forEach((video, index) => {
        video.pause();
        video.currentTime = 0;
        video.classList.remove("active");
        buttons[index].classList.remove("active");
    });

    videos[currentIndex].classList.add("active");
    videos[currentIndex].play().catch(e => console.log(e));
    buttons[currentIndex].classList.add("active");
}

window.onload = () => {
    play(1);
};