const musicContainer = document.getElementById('music-container');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const audio = document.getElementById('audio');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const title = document.getElementById('title');
const cover = document.getElementById('cover');
const currTime = document.querySelector('#currTime');
const durTime = document.querySelector('#durTime');
const songs = ['Mavo-mofe', 'Forgiveness-asake', 'Worship-asake'];

let songIndex = 2;
let currentLyrics = []; 

loadSong(songs[songIndex]);

function loadSong(song) {
  title.innerText = song;
  audio.src = `music/${song}.mp3`;
  cover.src = `images/${song}.jpg`;

  
  currentLyrics = [];
  renderLyrics(currentLyrics);

  
  fetch(`lyrics/${song}.json`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Lyrics not found');
      }
      return response.json();
    })
    .then(data => {
      currentLyrics = data;
      renderLyrics(currentLyrics);
    })
    .catch(() => {
      currentLyrics = [];
      renderLyrics(currentLyrics);
    });
}

function renderLyrics(lyrics) {
  const lyricsContainer = document.getElementById('lyrics');

  if (!lyrics || lyrics.length === 0) {
    lyricsContainer.innerHTML = '<p class="no-lyrics">Lyrics not available.</p>';
    return;
  }

  lyricsContainer.innerHTML = lyrics.map(line => `<p>${line.text}</p>`).join('');
}

audio.addEventListener('timeupdate', () => {
  const currentTime = audio.currentTime;
  const lines = document.querySelectorAll('#lyrics p');

  currentLyrics.forEach((line, i) => {
    if (currentTime >= line.time && (!currentLyrics[i+1] || currentTime < currentLyrics[i+1].time)) {
      lines[i].classList.add('active');
      
      lines[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      lines[i].classList.remove('active');
    }
  });
});



function playSong() {
  musicContainer.classList.add('play');
  playBtn.querySelector('i.fas').classList.remove('fa-play');
  playBtn.querySelector('i.fas').classList.add('fa-pause');

  audio.play();
}


function pauseSong() {
  musicContainer.classList.remove('play');
  playBtn.querySelector('i.fas').classList.add('fa-play');
  playBtn.querySelector('i.fas').classList.remove('fa-pause');

  audio.pause();
}

function prevSong() {
  songIndex--;

  if (songIndex < 0) {
    songIndex = songs.length - 1;
  }

  loadSong(songs[songIndex]);

  playSong();
}


function nextSong() {
  songIndex++;

  if (songIndex > songs.length - 1) {
    songIndex = 0;
  }

  loadSong(songs[songIndex]);

  playSong();
}


function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;
}


function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
}

function DurTime (e) {
	const {duration,currentTime} = e.srcElement;
	var sec;
	var sec_d;

	let min = (currentTime==null)? 0:
	 Math.floor(currentTime/60);
	 min = min <10 ? '0'+min:min;

	
	function get_sec (x) {
		if(Math.floor(x) >= 60){
			
			for (var i = 1; i<=60; i++){
				if(Math.floor(x)>=(60*i) && Math.floor(x)<(60*(i+1))) {
					sec = Math.floor(x) - (60*i);
					sec = sec <10 ? '0'+sec:sec;
				}
			}
		}else{
		 	sec = Math.floor(x);
		 	sec = sec <10 ? '0'+sec:sec;
		 }
	} 

	get_sec (currentTime,sec);


	currTime.innerHTML = min +':'+ sec;

	
	let min_d = (isNaN(duration) === true)? '0':
		Math.floor(duration/60);
	 min_d = min_d <10 ? '0'+min_d:min_d;


	 function get_sec_d (x) {
		if(Math.floor(x) >= 60){
			
			for (var i = 1; i<=60; i++){
				if(Math.floor(x)>=(60*i) && Math.floor(x)<(60*(i+1))) {
					sec_d = Math.floor(x) - (60*i);
					sec_d = sec_d <10 ? '0'+sec_d:sec_d;
				}
			}
		}else{
		 	sec_d = (isNaN(duration) === true)? '0':
		 	Math.floor(x);
		 	sec_d = sec_d <10 ? '0'+sec_d:sec_d;
		 }
	} 

	
	
	get_sec_d (duration);


	durTime.innerHTML = min_d +':'+ sec_d;
		
};

playBtn.addEventListener('click', () => {
  const isPlaying = musicContainer.classList.contains('play');

  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});



audio.addEventListener('timeupdate', () => {
  const currentTime = audio.currentTime;
  const lines = document.querySelectorAll('#lyrics p');

  currentLyrics.forEach((line, i) => {
    if (currentTime >= line.time && (!currentLyrics[i+1] || currentTime < currentLyrics[i+1].time)) {
      lines[i].classList.add('active');
    } else {
      lines[i].classList.remove('active');
    }
  });
});




prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);


audio.addEventListener('timeupdate', updateProgress);

progressContainer.addEventListener('click', setProgress);

audio.addEventListener('ended', nextSong);

audio.addEventListener('timeupdate',DurTime);
