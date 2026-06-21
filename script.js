const cover = document.getElementById("cover");
const button = document.getElementById("continueBtn");

const leftImage =
document.getElementById("leftImage");

const rightImage =
document.getElementById("rightImage");

const book =
document.getElementById("book");

const music =
document.getElementById("bgMusic");

/*
2 images per spread
*/

const pages = [

[
"picture1.jpg",
"picture2.jpg"
],

[
"picture3.jpg",
"picture4.jpg"
],

[
"picture5.jpg",
"picture6.jpg"
],

[
"picture7.jpg",
"picture8.jpg"
],

[
"picture9.jpg",
"picture10.jpg"
],

[
"picture11.jpg",
"picture12.jpg"
],

[
"picture13.jpg",
"picture14.png"
],

];

let currentPage = 0;

button.addEventListener("click", () => {

    cover.classList.add("open");

    setTimeout(() => {

        showPage();

        startMusic();

        startBook();

    }, 1800);

});

function showPage(){

    leftImage.src =
    pages[currentPage][0];

    rightImage.src =
    pages[currentPage][1];

}

function startBook(){

    setInterval(() => {

        leftImage.style.opacity = 0;
        rightImage.style.opacity = 0;

        book.classList.add(
        "page-turn"
        );

        setTimeout(() => {

            currentPage++;

            if(
            currentPage >= pages.length
            ){
                currentPage = 0;
            }

            showPage();

            leftImage.style.opacity = 1;
            rightImage.style.opacity = 1;

            book.classList.remove(
            "page-turn"
            );

        },1000);

    },11000);

}

function startMusic(){

    music.volume = 0;

    music.play();

    let volume = 0;

    const fade = setInterval(() => {

        volume += 0.02;

        if(volume >= 0.5){

            music.volume = 0.5;

            clearInterval(fade);

        }else{

            music.volume = volume;

        }

    },100);

}