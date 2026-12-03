// MoodTunes — JavaScript simple pour manipuler le DOM

// PARTIE 1 : sélectionner et modifier les éléments HTML

const subtitle = document.getElementById('subtitle');
subtitle.textContent = 'Sélectionne ton humeur pour découvrir ta playlist ! 🎧';
subtitle.style.color = '#7C3AED';

const header = document.getElementById('header');
header.classList.add('animated');

// Bouton pour changer le thème
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    themeBtn.textContent = '☀ Mode jour';
    themeBtn.setAttribute('aria-label', 'Activer le mode jour');
  } else {
    themeBtn.textContent = '☾ Mode nuit';
    themeBtn.setAttribute('aria-label', 'Activer le mode nuit');
  }
});

// Compteur du nombre d'humeurs sélectionnées
let moodCount = 0;
const moodCountSpan = document.getElementById('mood-count');

function incrementMoodCount() {
  moodCount = moodCount + 1;
  moodCountSpan.textContent = moodCount;

  if (moodCount > 5) {
    console.log("Tu changes d'humeur beaucoup aujourd'hui ! 🎭");
  }
}


// PARTIE 2 : créer les boutons et afficher les playlists

const moods = [
  { emoji: '😄', label: 'Joyeux', color: '#FEF08A', playlist: 'Bangers & Summer Hits' },
  { emoji: '😢', label: 'Mélancolique', color: '#BFDBFE', playlist: 'Slow & Chill Vibes' },
  { emoji: '💪', label: 'Motivé', color: '#BBF7D0', playlist: 'Workout Power Mix' },
  { emoji: '😤', label: 'Stressé', color: '#FED7AA', playlist: 'Zen & Lofi Beats' },
  { emoji: '🥰', label: 'Amoureux', color: '#FBCFE8', playlist: 'Love Songs Forever' }
];

const playlists = {
  'Bangers & Summer Hits': [
    'Dua Lipa – Levitating',
    'Pharrell Williams – Happy',
    'Katy Perry – Roar'
  ],
  'Slow & Chill Vibes': [
    'Billie Eilish – ocean eyes',
    'Adele – Easy On Me',
    'Cigarettes After Sex – Apocalypse'
  ],
  'Workout Power Mix': [
    'The Weeknd – Blinding Lights',
    'Imagine Dragons – Believer',
    'David Guetta – Titanium'
  ],
  'Zen & Lofi Beats': [
    'Petit Biscuit – Sunset Lover',
    'idealism – both of us',
    'Jinsang – affection'
  ],
  'Love Songs Forever': [
    'Stephen Sanchez – Until I Found You',
    'Laufey – Valentine',
    'Elvis Presley – Can’t Help Falling in Love'
  ]
};

const moodButtons = document.getElementById('mood-buttons');
const playlistSection = document.getElementById('playlist-section');
const playlistTitle = document.getElementById('playlist-title');
const playlistList = document.getElementById('playlist');
const searchInput = document.getElementById('search-input');
const feedbackMsg = document.getElementById('feedback-msg');

let currentPlaylist = '';
let feedbackTimer;

// Ajouter une chanson à la liste HTML
function addSongToPage(song) {
  const listItem = document.createElement('li');
  listItem.classList.add('track-item');

  const leftPart = document.createElement('div');
  leftPart.classList.add('track-left');

  const songNumber = document.createElement('span');
  songNumber.classList.add('track-number');
  songNumber.textContent = String(playlistList.children.length + 1).padStart(2, '0');

  const songName = document.createElement('span');
  songName.textContent = song;

  const deleteButton = document.createElement('button');
  deleteButton.classList.add('remove-song');
  deleteButton.textContent = '✕';
  deleteButton.setAttribute('type', 'button');
  deleteButton.setAttribute('aria-label', 'Supprimer ' + song);

  deleteButton.addEventListener('click', function () {
    listItem.remove();
    updateSongNumbers();
    showFeedback('Chanson retirée. Elle prend une petite pause !', 'success');
  });

  leftPart.appendChild(songNumber);
  leftPart.appendChild(songName);
  listItem.appendChild(leftPart);
  listItem.appendChild(deleteButton);
  playlistList.appendChild(listItem);
}

// Renuméroter les chansons après une suppression
function updateSongNumbers() {
  const songNumbers = playlistList.getElementsByClassName('track-number');

  for (let i = 0; i < songNumbers.length; i++) {
    songNumbers[i].textContent = String(i + 1).padStart(2, '0');
  }
}

// Afficher un message puis le faire disparaître après 3 secondes
function showFeedback(message, type) {
  clearTimeout(feedbackTimer);
  feedbackMsg.textContent = message;
  feedbackMsg.className = '';

  if (type === 'error') {
    feedbackMsg.classList.add('feedback-error');
  } else {
    feedbackMsg.classList.add('feedback-success');
  }

  feedbackTimer = setTimeout(function () {
    feedbackMsg.textContent = '';
    feedbackMsg.className = '';
  }, 3000);
}

// Afficher une playlist choisie
function showPlaylist(playlistName) {
  currentPlaylist = playlistName;
  playlistTitle.textContent = '🎶 Ta playlist : ' + playlistName;
  playlistList.innerHTML = '';
  searchInput.value = '';
  feedbackMsg.textContent = '';

  const songs = playlists[playlistName];

  for (let i = 0; i < songs.length; i++) {
    addSongToPage(songs[i]);
  }

  playlistSection.classList.remove('hidden');
}

// Créer les cinq boutons à partir du tableau moods
for (let i = 0; i < moods.length; i++) {
  const moodButton = document.createElement('button');
  moodButton.classList.add('mood-button');
  moodButton.textContent = moods[i].emoji + '  ' + moods[i].label;
  moodButton.style.backgroundColor = moods[i].color;
  moodButton.setAttribute('data-playlist', moods[i].playlist);
  moodButton.setAttribute('aria-label', 'Choisir humeur ' + moods[i].label);
  moodButton.setAttribute('type', 'button');

  moodButton.addEventListener('click', function () {
    const allMoodButtons = moodButtons.children;

    for (let j = 0; j < allMoodButtons.length; j++) {
      allMoodButtons[j].classList.remove('selected');
    }

    moodButton.classList.add('selected');
    incrementMoodCount();

    const selectedPlaylist = moodButton.getAttribute('data-playlist');
    showPlaylist(selectedPlaylist);

    // Bonus : mémoriser la dernière humeur choisie
    localStorage.setItem('lastMood', moods[i].label);
  });

  moodButtons.appendChild(moodButton);
}


// PARTIE 3 : ajouter une chanson et rechercher

const addButton = document.getElementById('add-btn');
const songInput = document.getElementById('song-input');

addButton.addEventListener('click', function () {
  const newSong = songInput.value.trim();

  if (newSong === '') {
    showFeedback('Écris un titre de chanson avant de valider.', 'error');
  } else if (currentPlaylist === '') {
    showFeedback("Choisis d'abord une humeur pour sélectionner une playlist.", 'error');
  } else {
    addSongToPage(newSong);
    songInput.value = '';
    showFeedback('Ta chanson a bien été ajoutée !', 'success');
  }
});

// Permettre aussi d'ajouter avec la touche Entrée
songInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    addButton.click();
  }
});

// Filtrer les chansons pendant la saisie
searchInput.addEventListener('input', function () {
  const searchText = searchInput.value.toLowerCase();
  const songItems = playlistList.getElementsByTagName('li');
  let visibleSongs = 0;

  for (let i = 0; i < songItems.length; i++) {
    const songText = songItems[i].textContent.toLowerCase();

    if (songText.indexOf(searchText) !== -1) {
      songItems[i].style.display = 'flex';
      visibleSongs = visibleSongs + 1;
    } else {
      songItems[i].style.display = 'none';
    }
  }

  if (visibleSongs === 0 && songItems.length > 0) {
    feedbackMsg.textContent = 'Aucune chanson trouvée 😢';
    feedbackMsg.className = 'feedback-error';
  } else {
    feedbackMsg.textContent = '';
    feedbackMsg.className = '';
  }
});


// BONUS : restaurer la dernière humeur enregistrée

const lastMood = localStorage.getItem('lastMood');

if (lastMood !== null) {
  for (let i = 0; i < moods.length; i++) {
    if (moods[i].label === lastMood) {
      const savedButton = moodButtons.children[i];
      savedButton.classList.add('selected');
      showPlaylist(moods[i].playlist);
    }
  }
}
