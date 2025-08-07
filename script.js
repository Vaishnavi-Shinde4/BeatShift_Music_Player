let storedSongs = localStorage.getItem("songsData");
const songs = storedSongs ? JSON.parse(storedSongs) : [
  {
    title: "Raataan Lambiyan",
    src: "Music_List/Raataan Lambiyan song.mp3",
    img: "Img/raataan_lambiyan_img.png",
    isFavourite: "false"
  },
  {
    title: "Heeriye",
    src: "Music_List/Heeriye.mp3",
    img: "Img/Heeriye_img.jpeg",
    isFavourite: "false"
  },
  {
    title: "Tera Yaar Hoon Main",
    src: "Music_List/Tera Yaar Hoon Main.mp3",
    img: "Img/tera_yaar_hoon_mein_img.jpg",
    isFavourite: "false"
  },
  {
    title: "Dil Diyan Gallan",
    src: "Music_List/Dil Diyan Gallan.mp3",
    img: "Img/dil_diyan_gallan_img.jpg",
    isFavourite: "false"
  },
  {
    title: "Shaky",
    src: "Music_List/Shaky.mp3",
    img: "Img/shaky_img.webp",
    isFavourite: "false"
  },
  {
    title: "Tum Hi Ho",
    src: "Music_List/Tum Hi Ho.mp3",
    img: "Img/Tum_hi_ho_img.jpg",
    isFavourite: "false"
  },
  {
    title: "Tum Ho Toh",
    src: "Music_List/Tum Ho Toh.mp3",
    img: "Img/tum_ho_toh_img.jpg",
    isFavourite: "false"
  }
];

let song_title = document.getElementById("title1");
let image = document.getElementById("image");
let audio = document.getElementById("audio");
let prev = document.getElementById("prev");
let play = document.getElementById("play");
let next = document.getElementById("next");
let heartIcon = document.getElementById("heartIcon");
let progress = document.getElementById("progress");

let currentSongIndex = 0;

prev.addEventListener("click",previous);
play.addEventListener("click",play_song);
next.addEventListener("click",next_song);

// /load a song into player
function load(index){
  const song = songs[index];
  song_title.textContent = song.title;
  audio.src = song.src;
  image.src = song.img;

  if(song.isFavourite == "true"){
    heartIcon.classList.add("liked");
  }
  else{
    heartIcon.classList.remove("liked");
  }

}

window.addEventListener("DOMContentLoaded", () => {
  load(currentSongIndex);
});


function previous(){
  currentSongIndex = currentSongIndex - 1;
  if(currentSongIndex < 0){
    currentSongIndex = songs.length - 1;
  }
  load(currentSongIndex);
  audio.play();
}



function play_song(){
  if (audio.paused){
    audio.play();
    play.textContent = "⏸";
  }
  else{
    audio.pause();
    play.textContent = "▶";
  }
}

function next_song(){
  currentSongIndex ++;
  if(currentSongIndex >= songs.length){
    currentSongIndex=0;
  }
  load(currentSongIndex);
  audio.play();
}




heartIcon.addEventListener("click", function () {
  this.classList.toggle("liked");
  songs[currentSongIndex].isFavourite = this.classList.contains("liked").toString();

  // 🔸 Save updated array to localStorage
  localStorage.setItem("songsData", JSON.stringify(songs));
});


document.querySelectorAll(".song-option").forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    const index = parseInt(this.getAttribute("data-index"));
    currentSongIndex = index;
    load(currentSongIndex);
    audio.play();
    play.textContent = "⏸"; 
  });
});


audio.addEventListener("timeupdate", () => {
  let percentage = (audio.currentTime / audio.duration) * 100;
  progress.value = percentage || 0;
});
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}
audio.addEventListener("timeupdate", () => {
  let percentage = (audio.currentTime / audio.duration) * 100;
  progress.value = percentage || 0;

  // Update time display
  let current = formatTime(audio.currentTime);
  let total = formatTime(audio.duration || 0);
  document.getElementById("timeDisplay").textContent = `${current} / ${total}`;
});

audio.addEventListener("ended", next_song);
