
// ARTIST INFORMATION
const artists = {
    artist1: {
        name: "Jordan Paradise",
        genre: "Hip-Hop / Rap",
        image: "ArtistImage1.jpg",
        bio: "Jordan Paradise is a talented musician from Saipan, known for his unique blend of hip-hop and island sounds. With a passion for music that started at a young age, he has captivated audiences with his energetic performances and heartfelt lyrics. His music reflects the vibrant culture of the Northern Mariana Islands, and he continues to inspire local artists to pursue their dreams."
    },

    artist2: {
        name: "Kc Deleon Guerrero",
        genre: "Reggae/Folk-pop",
        image: "ArtistImage2.jpg",
        bio: "KC Deleon Guerrero (also credited as KC De Leon Guerrero or Kacy Deleon Guerrero) is a Chamoru singer, songwriter, and musician from the Mariana Islands known for folk-pop and contemporary Chamoru music"
    },

    artist3: {
        name: "Netty Cee",
        genre: "Island Music",
        image: "ArtistImage3.jpg",
        bio: "Netty Cee (Antonette Castro) is a Saipan-based digital influencer, rapper, foodie, and special education teacher at Kagman High School. She is Chamorro-Filipino, grew up in San Antonio on Saipan, and is known for blending humor, Chamorro cooking and recipes, and bilingual rap on platforms like TikTok and Instagram."
    }
};


// SWITCH BETWEEN WEBSITE PAGES
function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    window.scrollTo(0, 0);
}


// OPEN AN ARTIST'S BIOGRAPHY
function showArtist(artistId) {

    const artist = artists[artistId];

    if (!artist) return;

    document.getElementById("profile-name").textContent =
        artist.name;

    document.getElementById("profile-genre").textContent =
        artist.genre;

    document.getElementById("profile-image").src =
        artist.image;

    document.getElementById("profile-bio").textContent =
        artist.bio;

    showPage("artist-profile");
}

function showPage(pageName) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    window.scrollTo(0, 0);
}