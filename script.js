window.addEventListener("load", async () => {
    const fetchedArt = await getArt();

    for (let i = 0; i < fetchedArt.length; i++) {
        let art = fetchedArt[i];
        const artworkDiv = document.createElement("div");
        const artworkTitle = document.createElement("h3");
        const artworkImg = document.createElement("img");
        const artistName = document.createElement("p");
        //const artworkDescription = document.createElement("p");

        artworkDiv.className = "artwork";
        artworkTitle.innerText = art.title;
        artistName.innerText = art.artist_display;
        artworkImg.src = `https://www.artic.edu/iiif/2/${art.image_id}/full/843,/0/default.jpg`;
        artworkImg.alt = `An image of ${art.title} from the Art Instutute of Chicago Collection`;
        artworkImg.className = "thumbnail-image";
        //artworkDescription.innerHTML = art. ;

        artworkDiv.appendChild(artworkTitle);
        artworkDiv.appendChild(artworkImg);
        artworkDiv.appendChild(artistName);
        // artworkDiv.appendChild(artworkDescription);
        document.getElementById("art-container").appendChild(artworkDiv);
    }

});

async function getArt() {
    const response = await fetch("https://api.artic.edu/api/v1/artworks");
    const data = await response.json();
    return data.data
} 
