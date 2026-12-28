const USER = process.env.LISTENBRAINZ_USER;
const LB_TOKEN = process.env.LISTENBRAINZ_TOKEN;

let cachedTrack = null;
let cacheTime = 0;

const CACHE_DURATION = 30 * 1000;


async function fetchJson(url) {
    const response = await fetch(url, {
        headers: LB_TOKEN ? { Authorization: `Token ${LB_TOKEN}` } : {},
        signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
        throw new Error(`ListenBrainz responded with ${response.status}`);
    }

    return response.json();
}


function formatTrack(listen, isPlaying) {
    const metadata = listen?.track_metadata;

    if (!metadata) return null;

    return {
        title: metadata.track_name || "Unknown Title",
        artist: metadata.artist_name || "Unknown Artist",
        album: metadata.release_name || "",
        isPlaying,
    };
}

export async function getCurrentTrack() {

    if (cachedTrack && Date.now() - cacheTime < CACHE_DURATION) {
        console.log("Using cache");
        return cachedTrack;
    }

    console.log("Fetching from ListenBrainz");

    try {
        const username = encodeURIComponent(USER);

        // 1. Check currently playing
        const playingUrl =
        `https://api.listenbrainz.org/1/user/${username}/playing-now`;

        const playingData = await fetchJson(playingUrl);

        if (playingData.payload?.playing_now) {
            const track = formatTrack(
                playingData.payload.listens?.[0],
                true
            );

            if (track) {
                cachedTrack = track;
                cacheTime = Date.now();
                return track;
            }
        }

        // 2. Nothing playing: fetch last completed listen
        const recentUrl =
        `https://api.listenbrainz.org/1/user/${username}/listens?count=1`;

        const recentData = await fetchJson(recentUrl);

        const lastListen = recentData.payload?.listens?.[0];

        const track = formatTrack(lastListen, false);

        cachedTrack = track;
        cacheTime = Date.now();

        return track;

    } catch (err) {
        console.error("ListenBrainz error:", err);

        if (cachedTrack) {
            console.log("Returning cached track");
            return cachedTrack;
        }

        throw err;
    }
}
