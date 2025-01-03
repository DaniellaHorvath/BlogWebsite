const slider = document.getElementById("slider-items");

function activeItem(el) {
    // Make the clicked item active
    // Ensure there is only one active item at a time
    console.log(el);
    document.querySelectorAll('.active').forEach(item => item.classList.remove('active'));
    el.querySelector('.auto-play').classList.add("active");
    console.log(el)
    // Ensure there is only one active image at a time
    // document.querySelectorAll('.active').forEach(item => item.classList.remove('active'));
    // el.querySelector('.carousel-img').classList.add('active');

    // Update the main kicker
    // Update the main text
    // Update the main image

    // Selected the main elements
    const mainText = document.querySelector('.head-article');
    const mainKicker = document.querySelector('.head-kicker');
    const mainImage = document.querySelector('.player-img');
    const mainAlt = document.querySelector('.player-img');
    
    
    // Select color of the theme
    // const color = Array.from(el.classList).find(item => item.includes('theme-')).split('-')[1];
    // const mainTheme = document.querySelector('.carousel-items');
    // mainTheme.classList.remove('theme-blue');
    // mainTheme.classList.add(`theme-${color}`);

    // Selected the clicked elements
    const newSrc = el.querySelector('.carousel-img').src;
    const newAlt = el.querySelector('.carousel-img').alt;
    const newKicker = el.querySelector('.kicker-opt1').textContent;
    const newText = el.querySelector('.sub-article').textContent; 

    // Update the main elements    
    mainText.innerHTML = newText;
    mainKicker.innerHTML = newKicker;
    mainImage.src = newSrc;
    mainAlt.alt = newAlt

}


function containerItems(time, src, alt, kicker, text, color) {
  const container = `<div
                            class="carousel-items theme-${color}"
                            onclick="activeItem(this)"
                            id="slider-items">
                           
                        <div class="carousel-img-container">
                            <span class="video-length">${time}</span>
                            <span class="auto-play">
                                <em>&#9658; Now Playing</em>
                            </span>
                            <img class="carousel-img" src="${src}" alt="${alt}">
                        </div>
                        <div>
                            <p class="sub-article">
                            <span class="kicker-opt1">${kicker}</span>
                            ${text}</p>
                        </div>     
                    </div>
        </div>`;
  return container;
}

function headContent({src, alt, kicker, text, color}) {
  const content = document.querySelector('.head-content').innerHTML = `
                          <div class="head-title-container theme-${color}">
                              <h1 class="head-title">New Stories On The Sun</h1>
                            <div>
                              <p class="head-article">
                              <span class="head-kicker">${kicker}</span>
                              <span>${text}</span>
                              </p>
                            </div>
                          </div>
                          <div class="player-container">
                            <button class="read-btn">Read Article</button>
                            <img class="player-img" src="${src}" alt="${alt}">
                          </div>`;  
  return content;       
}
// console.log(headContent);

async function fetchData() {
  try {
    const response = await fetch("/endpoint/video.json");

    if (!response.ok) {
      throw new Error(
        `HTTP error! Status: ${response.status}. Could not fetch data!`
      );
    }
    const collection = await response.json();
    const data = collection.sort(() => Math.random() - 0.5);
  
    for (let i = 0; i < data.length; i++) {
      if( i === 0) {
        headContent(data[i]);
      }
      slider.innerHTML += containerItems(
        data[i].time,
        data[i].src,
        data[i].alt,
        data[i].kicker,
        data[i].text,
        data[i].theme
      );
    }
    
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}
fetchData();

// module.exports = { containerItems, fetchData };
