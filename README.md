# Github Now-Playing Widget with ListenBrainz

> This widget was build upon Lastfm at first but was migrated towards ListenBrainz, because Lastfm introduced some policy changes on 1st Dec, 2026 where in free-tier a user cannot creater a new API key without upgrading to the paid version, hence the migration.

>✅ Supports YouTube Music, Spotify, and Apple Music (via ListenBrainz scrobbling).

This side project was built to showcase my currently listening music on Github README files are static so we cannot just implement it as it is, we need a workaround.

So, This project scrobbles music data form the musical platform of your liking using ListenBrainz(more on that later on). And then after deploying the project on vercel and adding it to your profile it would display the Now-Playing Music.

<img width="400" height="109" src="./assets/nowPlaying.gif" /> 
<br>
<img width="400" height="109" src="./assets/lastPlayed.png" />

---

## Features

- Shows your currently playing song
- SVG-based widget
- Serverless deployment with Vercel
- Works with any service supported by ListenBrainz
- GitHub README integration
- Active and Inactive phase 
- Active pulsating animation

---

## How it works In-Depth

I used ListenBrainz to get the API of the music I am currently listening to.
> ListenBrainz is an open-source music analytics and social platform that acts like a fitness tracker for your music taste. It automatically tracks ("scrobbles") every song you listen to across streaming services like Spotify, Apple Music, and Youtube Music (via extensions) to build a personalized profile of your listening history, top artists, and musical trends.

We just need to link our music account to the ListenBrainz and it would start scroblling the music from which we can use the API to work around the issue.

Then deploy the project to a server. I chose Vercel because it's lightweight, free for small projects, and makes deploying serverless functions effortless.

Currently the project has duplicated logic for server(api/index.js) and for local testing(dev.js) for simplicity but future plans are to combine them.

---

### Why ListenBrainz?
I used ListenBrainz because it provides a simple way to access your currently playing music from a variety of streaming platforms, is free and open-source. Once you've linked your music service to ListenBrainz, this project can use the ListenBrainz API to generate the widget.

ListenBrainz officially supports Spotify. YouTube Music isn't officially supported, but it can still be used through well-documented community workarounds.

ListenBrainz TOKEN is not really needed for the scrobbling but it increases the rate of requesting said API.

---

### Architecture
```
Music Player → ListenBrainz → Vercel API → SVG Widget → GitHub README
```
---

## Requirements
- Node.js
- ListenBrainz Account
- ListenBrainz API Key
- Vercel account (for deployment)

---

## File structure
```file structure
├── api
│   └── index.js
├── dev.js
├── listenBrainz
│   └── lsbz.js
├── package.json
├── package-lock.json
├── README.md
├── theme
│   └── svg.js
└── vercel.json
```

>`api/index.js` is the main file for the deployement (server side) <br>
>`dev.js` is the local file for testing with local host (depreceated, moving to api/index.js in future iteration)<br>
>`listenBrainz/lsbz.js` is the ListenBrainz API call file <br>
>`theme/svg.js` is the theme file of how it should look like. <br>

---

## Local Development (LINUX)
1. Fork the repo.
2. Clone the repo.
3. Change directory to the project.
```
cd github-now-playing
```
3. Install dependencies
```
npm install
```
4. Create ListenBrainz account and link your musical platform with it.
5. Copy .env.example -> .env file and enter the info.
```
LISTENBRAINZ_TOKEN=YourAPIKey
LISTENBRAINZ_USER=YourUsername
```
6. To run
```
node dev.js
```

---

## Deployment
1. After doing the steps to test locally. Create a vercel account 
2. Upload your fork to the vercel via github.
3. Put two enviornmental variable 
```
LISTENBRAINZ_TOKEN=YourAPIKey
LISTENBRAINZ_USER=YourUsername

```
4. Deploy the project
5. copy the domain
6. In Github put 
```md
![Now Playing](https://your-domain.vercel.app/api/index)
```
> with your domain link instead of this.

---


### Roadmap
- ~~Set up http request~~
- ~~Return a string~~
- ~~Link last.fm api~~
- ~~simple svg~~
- ~~Cross-platform support (Windows)~~
- Custom default album artwork
- Unify local and server logic
- Dynamic album picture
- Background Gradient taking accent color from album picture
- Song truncation for longer songs
- More Theming option 
- Reducing setup friction

---
