
function updatePlayer(track) {
    const player = document.querySelector(".player-card");

    const titleElement = document.querySelector(".track-title");
    const artistElement = document.querySelector(".track-artist");
    const statusElement = document.querySelector(".status-text");

    if (!track) {
        console.error("No track data received");
        return;
    }

    titleElement.textContent = track.title || "Unknown Title";
    artistElement.textContent = track.artist || "Unknown Artist";

    if (track.isPlaying) {
        player.classList.remove("offline");
        statusElement.textContent = "NOW PLAYING";
    } else {
        player.classList.add("offline");
        statusElement.textContent = "LAST PLAYED (OFFLINE)";
    }
}

async function fetchTrack() {
    try {
        const response = await fetch("/api/now-playing");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const track = await response.json();

        console.log("Received track:", track);

        updatePlayer(track);

    } catch (error) {
        console.error("Player update failed:", error);
    }
}

fetchTrack();

setInterval(fetchTrack, 15000);
