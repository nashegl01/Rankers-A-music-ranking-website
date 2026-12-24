
const songlist = document.getElementById("song_list");

const params = new URLSearchParams(window.location.search);
const selectedId = params.get("id");

async function loadSelectedAlbum() {
    
    if (!selectedId) {
        window.location.replace("home.html");
        return;
    }

    const album = await getTracks(selectedId);
    console.log(album);

    if (!album) {
        return;
    }

    document.getElementById("album_title").textContent = album.title;
    document.getElementById("album_artist").textContent = album.artist;
    document.getElementById("album_cover").src = album.cover;

    songlist.innerHTML = "";

    for (const song of album.songs) {
        const li = document.createElement("li");
        li.textContent = song;
        songlist.appendChild(li);
        addButtons(li);
    }
}
loadSelectedAlbum();

// Move a song up one position
function moveUp(selectedSong) {
    const previousSong = selectedSong.previousElementSibling;

    if (previousSong !== null) {
        songlist.insertBefore(selectedSong, previousSong);
    }
}

// Move a song down one position
function moveDown(selectedSong) {
    const nextSong = selectedSong.nextElementSibling;

    if (nextSong !== null) {
        songlist.insertBefore(nextSong, selectedSong);
    }
}

// Create up/down buttons for each song
function addButtons(song) {
    const upButton = document.createElement("button");
    upButton.textContent = "↑";
    upButton.className = "move-up";
    upButton.type = "button";
    upButton.setAttribute("aria-label", "Move song up");

    const downButton = document.createElement("button");
    downButton.textContent = "↓";
    downButton.className = "move-down";
    downButton.type = "button";
    downButton.setAttribute("aria-label", "Move song down");

    upButton.addEventListener("click", () => moveUp(song));
    downButton.addEventListener("click", () => moveDown(song));

    song.append(upButton, downButton);

const dragHandle = document.createElement("span");
dragHandle.textContent = "⠿";
dragHandle.className = "drag-handle";
dragHandle.setAttribute("aria-label", "Drag to reorder");

song.append(dragHandle);

    
}


// Drag and drop with pointer events
// Supports mouse, touch, and pen input
let draggedSong = null;
let startX = 0;
let startY = 0;
let dragging = false;

songlist.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;

    const song = event.target.closest("li");
    if (!song || song.parentElement !== songlist) return;

    draggedSong = song;
    startX = event.clientX;
    startY = event.clientY;
    dragging = false;
});

document.addEventListener("pointermove", (event) => {
    if (!draggedSong) return;

    const distance = Math.hypot(
        event.clientX - startX,
        event.clientY - startY
    );

    if (!dragging && distance < 8) return;

    if (!dragging) {
        // Require movement mainly along the vertical axis
        if (Math.abs(event.clientY - startY) <
            Math.abs(event.clientX - startX)) {
            draggedSong = null;
            return;
        }
        dragging = true;
        draggedSong.classList.add("dragging");
    }

    const elements = document.elementsFromPoint(
        event.clientX,
        event.clientY
    );

    const targetSong = elements
        .map((element) => element.closest("li"))
        .find((element) =>
            element &&
            element !== draggedSong &&
            element.parentElement === songlist
        );

    if (!targetSong) return;

    const middle =
        targetSong.getBoundingClientRect().top +
        targetSong.getBoundingClientRect().height / 2;

    if (event.clientY < middle) {
        songlist.insertBefore(draggedSong, targetSong);
    } else {
        songlist.insertBefore(draggedSong, targetSong.nextSibling);
    }
});

function endDrag() {
    if (draggedSong) {
        draggedSong.classList.remove("dragging");
    }

    draggedSong = null;
    dragging = false;
}

document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", endDrag);
