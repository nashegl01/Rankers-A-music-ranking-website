const albumContainer = document.getElementById("album-con");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

function displayAlbums(albumData) {
    albumContainer.innerHTML = "";
   
    // All your existing album card creation code
    for (const album of albumData) {
        const card = document.createElement("div");
        card.className = "album-card";
        
        const title = document.createElement("p");
        title.textContent = album.title;
        card.appendChild(title);
        
        const artist = document.createElement("p");
        artist.textContent = album.artist;
        card.appendChild(artist);
        
        const cover = document.createElement("img");
        cover.src = album.cover;
        cover.alt = `${album.title} cover`;
        card.appendChild(cover);
        
        const button = document.createElement("button");
        button.textContent = "Rank";
        button.addEventListener("click", () => {
            window.location.href = `indexPR1.html?id=${encodeURIComponent(album.id)}`;
        });
        card.appendChild(button);
        
        albumContainer.appendChild(card);
    }
     
}  

async function loadAlbums(searchQuery) {
    const results = await getAlbums(searchQuery);
    
    if (results) {
        displayAlbums(results);
    }
}



searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    loadAlbums(searchInput.value);
});



