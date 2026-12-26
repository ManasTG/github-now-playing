
import "dotenv/config";

const USER = process.env.LISTENBRAINZ_USER;

// Cache
let cachedTrack = null;
let cacheTime = 0;

const CACHE_DURATION = 30 * 1000;

export async function getCurrentTrack() {

    // Cache hit
    if (
        cachedTrack &&
        Date.now() - cacheTime < CACHE_DURATION
    ) {
        console.log("Using cache");
        return cachedTrack;
    }

    console.log("Fetching from ListenBrainz");

    try {

        const apiUrl =
        `https://api.listenbrainz.org/1/user/${encodeURIComponent(USER)}/playing-now`;

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`ListenBrainz responded with ${response.status}`);
        }

        const data = await response.json();

        const listen = data.payload?.listens?.[0];

        // Nothing currently playing
        if (!listen || !data.payload?.playing_now) {
            cachedTrack = null;
            cacheTime = Date.now();
            return null;
        }

        const metadata = listen.track_metadata;

        const currentTrack = {
            title: metadata.track_name,
            artist: metadata.artist_name,
            album: metadata.release_name || "",
            isPlaying: true,
        };

        cachedTrack = currentTrack;
        cacheTime = Date.now();

        return currentTrack;

    } catch (err) {

        console.error(err);

        if (cachedTrack) {
            console.log("Returning cached track");
            return cachedTrack;
        }

        throw err;
    }
}
