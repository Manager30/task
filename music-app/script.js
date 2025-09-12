
const url2 = 'https://musicapi-19wk.onrender.com/music/myAPI'
const songList = document.getElementById("song-list");
const currentAudio = null;

const getMusic = () => {
    fetch(url2)
    .then(response => response.json())
    .then(newResponse => {
        console.log(newResponse);
        newResponse.map((user, i) => {
            show.innerHTML += `
            <p>${i+1}. ${user.id},  ${user.artistName} <br> ${user.songTitle} <br> ${user.albumName} ${user.releaseDate}</p> <br>
            <img style="border-radius: 100%; width: 100px; height: 100px;" src="${user.songImage}">
            <audio id=${i} src=${user.songUrl}></audio>
            <button style="padding:8px; width:100px; border-radius: 6px; border: none;background: #17a74a; color:white; font-weight:bold"  onclick="playMusic(${i})">Play</button>
            <button style="padding:8px; width:100px; border-radius: 6px; border: none;background: red; color:white; font-weight:bold" onclick="pauseMusic(${i})">Pause</button>
            `
        })
        
    })
    .catch(err => {
        console.log(err);
        if (err.message === 'Failed to fetch') {
            show.innerHTML = 'No network detected'
        }
    })
};

const playMusic = (i)=>{
  const audio = document.getElementById(i)
  audio.play()
}

const pauseMusic = (i) => {
  const audio = document.getElementById(i)
  audio.pause();
}