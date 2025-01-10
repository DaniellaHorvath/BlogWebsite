const slider = document.getElementById("slider-items");


function activeItem(el) {
    // Make the clicked item active
    // Ensure there is only one active item at a time
    console.log(el);
    document.querySelectorAll('.active').forEach(item => item.classList.remove('active'));
    el.querySelector('.auto-play').classList.add("active");
    const themeColor = el.classList[1];
    console.log(el)
    
    // Update the main kicker
    // Update the main text
    // Update the main image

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
    playerImage.src = newSrc;
}

// function videoControls(){
//   const video = document.querySelector('.player-img');
//   video.addEventListener('click', () => {
//     if(video.paused){
//       video.play();
//     }else{
//       video.pause();
//     }
// });
  

function headContent({src, img, alt, kicker, text, theme}) {
  const content = document.querySelector('.head-content').innerHTML = `
                          <div class="head-title-container theme-${theme}">
                              <h1 class="head-title">New Stories On The Sun</h1>
                            <div>
                              <p class="head-article">
                               <span class="kicker-opt1">${kicker}</span>
                               <span class="kicker-text">${text}</span>
                              </p>
                            </div>
                          </div>
                          <div class="player-container">
                            <button class="read-btn">Read Article</button>
                            <video poster="${img}" class="player-img" controls>
                              <source class="main-video" src="${src}" type="video/mp4" alt="${alt}">
                            </video>
                          </div>`;  
  return content;       
}
// console.log(headContent);

function containerItems(time, src, img, alt, kicker, text, color) {
  const container = document.querySelector('.carousel').innerHTML =  `<div
                            class="carousel-items theme-${color}"
                            onclick="activeItem(this)"
                            id="slider-items">
                           
                        <div class="carousel-img-container">
                            <span class="video-length">${time}</span>
                            <span class="auto-play">
                                <em>&#9658; Now Playing</em>
                            </span>
                            <video poster="${img}" class="carousel-img" controls>
                              <source class="container-video" src="${src}" type="video/mp4" alt="${alt}">
                            </video>
                            
                        </div>
                        <div >
                            <p class="sub-article">
                              <span class="kicker-opt1">${kicker}</span>
                              <span class="kicker-text">${text}</span>
                            </p>
                        </div>     
                    </div>
        </div>`;
  return container;
}


function viewVideosBtn(){
  const viewVideos = document.querySelector('.view-btn-container').innerHTML = `
                        <button class="view-btn">View More Videos</button>    
  `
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
        viewVideosBtn()
        // videoControls()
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
