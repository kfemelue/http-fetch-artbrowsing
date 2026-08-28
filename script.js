window.addEventListener("load", async () => {
  await setArt();
});

async function getArt() {
  const response = await fetch("https://api.artic.edu/api/v1/artworks");
  const data = await response.json();
  return data.data;
}

async function setArt() {

  const fetchedArt = await getArt();

  for (let i = 0; i < fetchedArt.length; i++) {
    let art = fetchedArt[i];
    const artworkDiv = document.createElement("div");
    const artworkTitle = document.createElement("h3");
    const artworkImg = document.createElement("img");
    const artistName = document.createElement("p");
    const anchor = document.createElement("a");
    //const artworkDescription = document.createElement("p");

    artworkDiv.className = "artwork";
    artworkTitle.innerText = art.title;
    artistName.innerText = art.artist_display;
    artworkImg.crossOrigin = "anonymous";

    if (art.image_id) {
      artworkImg.src = `https://www.artic.edu/iiif/2/${art.image_id}/full/pct:50/0/default.jpg`;
    } else if (art.thumbnail && art.thumbnail.lqip){
      artworkImg.src = art.thumbnail.lqip;
    }
    

    artworkImg.alt = art.thumbnail.alt_text;
    artworkImg.className = "thumbnail-image";
    anchor.href = `https://www.artic.edu/artworks/${art.id}`;
    anchor.target = "_blank";
    anchor.innerText = "Learn More";

    //artworkDescription.innerHTML = art. ;

    artworkDiv.appendChild(artworkTitle);
    artworkDiv.appendChild(artworkImg);
    artworkDiv.appendChild(artistName);
    artworkDiv.appendChild(anchor);
    // artworkDiv.appendChild(artworkDescription);
    document.getElementById("art-container").appendChild(artworkDiv);
  }
}
