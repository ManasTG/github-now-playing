
import { getCurrentTrack } from "../listenbrainz/listenbrainz.js";
import { generateSvg } from "../theme/svg.js";

export default async function handler(req, res) {
    try {
        const track = await getCurrentTrack();
        const svg = generateSvg(track);

        res.setHeader("Content-Type", "image/svg+xml");
        res.setHeader("Cache-Control", "public, max-age=30, s-maxage=30");

        res.status(200).send(svg);

    } catch (err) {
        console.error(err);

        res.status(500).send("Unable to fetch listening status");
    }
}
