let index = 0;

const images = [
    "https://picsum.photos/id/1015/800/500",
    "https://picsum.photos/id/1016/800/500",
    "https://picsum.photos/id/1018/800/500",
    "https://picsum.photos/id/1020/800/500",
    "https://picsum.photos/id/1024/800/500",
    "https://picsum.photos/id/1025/800/500",
    "https://picsum.photos/id/1027/800/500",
    "https://picsum.photos/id/1031/800/500",
    "https://picsum.photos/id/1033/800/500",
    "https://picsum.photos/id/1035/800/500",
    "https://picsum.photos/id/1037/800/500",
    "https://picsum.photos/id/1040/800/500",
    "https://picsum.photos/id/1043/800/500",
    "https://picsum.photos/id/1050/800/500",
    "https://picsum.photos/id/1052/800/500",
    "https://picsum.photos/id/1060/800/500",
    "https://picsum.photos/id/1067/800/500",
    "https://picsum.photos/id/1070/800/500",
    "https://picsum.photos/id/1080/800/500",
    "https://picsum.photos/id/1084/800/500"
];

const slider = document.getElementById("sliderImage");
const counter = document.getElementById("counter");

// UPDATE IMAGE
function showImage() {
    slider.classList.add("fade");

    setTimeout(() => {
        slider.src = images[index];
        slider.classList.remove("fade");
        counter.textContent = `${index + 1} / ${images.length}`;
    }, 300);
}

// NEXT
document.getElementById("next").addEventListener("click", () => {
    index = (index + 1) % images.length;
    showImage();
});

// PREV
document.getElementById("prev").addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    showImage();
});