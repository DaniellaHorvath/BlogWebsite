const slider = document.getElementById("slider-items");

function containerItems(time, src, alt, kicker, text, color) {
    const container = `<div class="carousel-items theme-${color}" id="slider-items">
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


async function fetchData() {
    try{
        const response = await fetch("http://127.0.0.1:5500/endpoint/video.json");
        console.log(response);

        if(!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}. Could not fetch data!`);
        }
        const data = await response.json();
        for (let i = 0; i < data.length; i++) {
            const color = `color-${i}`;
            slider.innerHTML += containerItems(
                data[i].time, 
                data[i].src, 
                data[i].alt, 
                data[i].kicker,
                data[i].text,
                data[i].theme
            );
                
        }
    }
    catch(error){
        console.error(error);
    }
}
fetchData();
    
module.exports = { containerItems, fetchData };
    

