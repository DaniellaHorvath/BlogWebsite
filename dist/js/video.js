const slider = document.getElementById("slider-items");


function activeItem(el) {
    // Make the clicked item active
    // Ensure there is only one active item at a time
    console.log(el);
    document.querySelectorAll('.active').forEach(item => item.classList.remove('active'));
    el.querySelector('.auto-play').classList.add("active");
    const themeColor = el.classList[1];
    console.log(el.dataset.video);

    // Selected the main elements
    const titleContainer = document.querySelector('.head-title-container');
    const headArticle = document.querySelector('.head-article');
    const playerImage = document.querySelector('.player-img'); 
    
    // Selected the clicked elements
    const newSrc = el.querySelector('.carousel-img').src; 
    console.log(newSrc);
    const newKicker = el.querySelector('.kicker-opt1').textContent;
    const newKickerText = el.querySelector('.kicker-text').textContent;
    
    // Update the main elements 
    titleContainer.className = 'head-title-container';
    titleContainer.classList.add(themeColor);
    headArticle.innerHTML = `
    <span class="kicker-opt1">${newKicker}</span>
    <span class="kicker-text">${newKickerText}</span>
    `
    playerImage.src = el.dataset.video;

    // Scroll back to the main player
    const playerContainer = document.querySelector('.player-container');
    if (playerContainer) {
        playerContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function headContent({src, kicker, text, theme}) {
  const content = document.querySelector('.head-content').innerHTML = `
                          <div class="player-container">
                            <button class="read-btn" onclick="onClickRead()">Read Article</button>
                            <video autoplay class="player-img" controls>
                              <source class="main-video" src="${src}" type="video/mp4">
                            </video>
                          </div>

                          <div class="head-title-container theme-${theme}">
                            <div class="head-article-container">
                              <p class="head-article">
                               <span class="kicker-opt1">${kicker}</span>
                               <span class="kicker-text">${text}</span>
                              </p>
                            </div>
                          </div>
                          `;  
  return content;       
}


function containerItems(time, src, img, alt, kicker, text, color) {
  const container = document.querySelector('.carousel').innerHTML =  `<div
                            class="carousel-items theme-${color}"
                            onclick="activeItem(this)"
                            data-video="${src}"
                            id="slider-items">
                        <div class="video-container">
                        <div class="carousel-img-container">
                            <span class="video-length">${time}</span>
                            <span class="auto-play">
                                <em>&#9658; Now Playing</em>
                            </span>
                            <img src="${img}" class="carousel-img" alt="${alt}" />
                            
                        </div>
                        <div class="article-container">
                            <p class="sub-article">
                              <span class="kicker-opt1">${kicker}</span>
                              <span class="kicker-text">${text}</span>
                            </p>
                        </div> 
                        </div>    
                    </div>
        </div>`;
  return container;
}


function onClickView (){
  const button = document.querySelector('.view-btn');

  button.addEventListener('click', function() {
  window.open('src/videoLibrary/videoLibrary.html', '_blank');
})
}

function onClickRead (){
  const button = document.querySelector('.read-btn');

  button.addEventListener('click', function() {
  window.open('/articlepage/index.html', '_blank');
})
}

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
        data[i].img,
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
