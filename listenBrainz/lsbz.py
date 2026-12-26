from dotenv import load_dotenv
import requests
import os

load_dotenv(dotenv_path="../.env")

cachedTrack = None
cachedTime = 0

# TOKEN = os.environ.get("LB_TOKEN")  # Currently NOT needed
USER= os.environ.get("LISTENBRAINZ_USER")

ROOT = 'https://api.listenbrainz.org'

def now_playing():
    url = f"{ROOT}/1/user/{USER}/playing-now"
    global cachedTrack

    # if not payload.get("playing_now") or not listens:
    #     if cachedTrack:
    #         return
    try:

        data = requests.get(url, timeout = 5).json()
        payload = data.get("payload", {})   # The content contains listen and playing_now
        listens = payload.get("listens", [])    # Comes under listen which contains track_metadata

        track = listens[0]["track_metadata"]    # Errors if nothing listening to

        currentTrack = {
            "title": track.get("track_name"),
            "artist": track.get("artist_name"),
            "album": track.get("album_name", ""),
            "isPlaying": True
            }

        cachedTrack = currentTrack
        return currentTrack

    except:
        return cachedTrack


print(now_playing())
