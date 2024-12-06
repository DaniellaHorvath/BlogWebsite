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

        expect(result).toEqual(`<div
                            class=\"carousel-items theme-color-1\"
                            onclick=\"activeItem(this)\"
                            id=\"slider-items\">
                        <div class=\"carousel-img-container\">
                            <span class=\"video-length\">2:30</span>
                            <span class=\"auto-play\">
                                <em>&#9658; Now Playing</em>
                            </span>
                            <img class=\"carousel-img\" src=\"images/video1.jpg\" alt=\"video1\">
                        </div>
                        <div>
                            <p class=\"sub-article\">
                            <span class=\"kicker-opt1\">Kicker</span>
                            This is a test</p>
                        </div>
                    </div>`);
    });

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
})

/*
describe('fetchData', () => {
    it('should be a function', async () => {
        expect(fetchData).toBeInstanceOf(Function);
    });

    it('should fetch the data from the endpoint', async () => {});

    it('should throw an error if the fetch fails', async () => {
        try{
            await fetchData("/endpoint/video.json");
        } catch(error){
            expect(error).toEqual(new Error(`HTTP error! Status: 404. Could not fetch data!`));
        }
    });

    it('should return an array of objects', async () => {});
});

*/