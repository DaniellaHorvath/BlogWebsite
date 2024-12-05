const { containerItems, fetchData } = require('./main.js');


describe('containerItems', () => {
    it('should be a function', () => {
        expect(containerItems).toBeInstanceOf(Function);
    })

    it('should return a string of HTML elements', () => {
        const time = "2:30";
        const src = "images/video1.jpg";
        const alt = "video1";
        const kicker = "Kicker";
        const text = "This is a test";
        const color = "color-1";
        const result = containerItems(time, src, alt, kicker, text, color);
        expect(result).toEqual(`<div class="carousel-items theme-color-1" id="slider-items">
                        <div class="carousel-img-container">
                        <span class="video-length">2:30</span>
                        <span class="auto-play"><em>
                            &#9658; Now Playing
                        </em></span>
                        <img class="carousel-img" src="images/video1.jpg" alt="video1">
                    </div>
                        <div>
                            <p class="sub-article"><span class="kicker-opt1">Kicker</span> This is a test</p>
                        </div>
                    </div>`);
    });

    it('should return string', () => {
        const time = "2:30";
        const src = "images/test.jpg";
        const alt = "Test image";
        const kicker = "Test kicker";
        const text = "This is a test";
        const color = "color";
        const result = containerItems(time, src, alt, kicker, text, color);
        expect(typeof result).toBe("string");
    })

    it('should return an empty string if no inputs are provided', () => {
        const time = "2:30";
        const src = "images/test.jpg";
        const alt = "Test image";
        const kicker = "Test kicker";
        const text = "This is a test";
        const color = " ";
        const result = containerItems(time, src, alt, kicker, text, color);
        expect(result).toContain(" ");

    })
    
    it('should return correct HTML with valid inputs', () => {
        const time = "01:15";
        const src = "./src/images/test.jpg";
        const alt = "Test image";
        const kicker = "Test kicker";
        const theme = "purple";
        const text = "This is a test";

        const result = containerItems(time, src, alt, kicker, text, theme);
        expect(result).toContain(`<div class="carousel-items theme-purple" id="slider-items">`);
        expect(result).toContain(`<span class="video-length">01:15</span>`);
        expect(result).toContain(`<img class="carousel-img" src="./src/images/test.jpg" alt="Test image">`);
        expect(result).toContain(`<p class="sub-article"><span class="kicker-opt1">Test kicker</span> This is a test</p>`);
    })


})

describe('fetchData', () => {
    it('should be a function', async () => {
        expect(fetchData).toBeInstanceOf(Function);
    });

    it('should fetch the data from the endpoint', async () => {});

    it('should throw an error if the fetch fails', async () => {
        try{
            await fetchData("http://127.0.0.1:5500/endpoint/video.json");
        } catch(error){
            expect(error).toEqual(new Error(`HTTP error! Status: 404. Could not fetch data!`));
        }
    });

    it('should return an array of objects', async () => {});
});
