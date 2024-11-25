const slider = document.getElementById("slider-items");
console.log(slider);
console.log(slider.innerHTML);

function containerItems(time, src, alt, kicker, text) {
    const container = `<div class="carousel-items" id="slider-items">
                        <div class="carousel-img-container">
                        <span class="video-length">${time}</span>
                        <span class="auto-play"><em>
                            &#9658; Now Playing
                        </em></span>
                        <img class="carousel-img" src="${src}" alt="${alt}">
                    </div>
                        <div>
                            <p class="sub-article"><span class="kicker-opt1">${kicker}</span> ${text}</p>
                        </div>
                    </div>`
    return container;
}

const items = [
    {
        time: "01:37",
        src: "./src/images/JoBidenmain.png",
        alt: "Joe Motion Jo Biden",
        kicker: "Joe Motion",
        text: "Joe Biden, 81, appear to FREEZE again - before Barack Obama comes to his rescue after truncates after"
    },
];
console.log(items);

for (let i = 0; i < 7; i++) {
    slider.innerHTML += containerItems(
        items[0].time, 
        items[0].src, 
        items[0].alt, 
        items[0].kicker, 
        items[0].text);
}