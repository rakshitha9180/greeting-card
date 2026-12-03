const themes = {
  birthday: {
    emoji: '🎂', title: 'Happy Birthday',
    bg1: '#ffecd2', bg2: '#fcb69f', front: '#ff6b6b', accent: '#ff6b6b',
    colors: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3'],
    msg: 'Wishing you a year full of joy, love and big dreams. Enjoy your special day!'
  },
  wedding: {
    emoji: '💍', title: 'Happy Wedding',
    bg1: '#fdfbfb', bg2: '#ebedee', front: '#c9a227', accent: '#c9a227',
    colors: ['#c9a227', '#ffffff', '#f5d76e', '#e8b4b8'],
    msg: 'Wishing you a lifetime of love, laughter and happiness together.'
  },
  festival: {
    emoji: '🪔', title: 'Happy Festival',
    bg1: '#fff1a8', bg2: '#ff9a44', front: '#e8590c', accent: '#e8590c',
    colors: ['#ff9a44', '#ffd43b', '#e8590c', '#c92a2a'],
    msg: 'May this festival light up your life with happiness, peace and prosperity.'
  },
  anniversary: {
    emoji: '❤️', title: 'Happy Anniversary',
    bg1: '#ffdde1', bg2: '#ee9ca7', front: '#d6336c', accent: '#d6336c',
    colors: ['#d6336c', '#ff8787', '#ffc9c9', '#ffffff'],
    msg: 'Here is to many more years of love and beautiful memories together.'
  },
  thanks: {
    emoji: '🙏', title: 'Thank You',
    bg1: '#d4fc79', bg2: '#96e6a1', front: '#2f9e44', accent: '#2f9e44',
    colors: ['#2f9e44', '#8ce99a', '#ffd43b', '#ffffff'],
    msg: 'Thank you so much for everything. I truly appreciate you!'
  }
};

const $ = id => document.getElementById(id);
let lastDefault = '';
let current = null;

// Fill the message box with a default, unless the user typed their own
function fillDefault() {
  const t = themes[$('occasion').value];
  const box = $('message');
  if (!box.value.trim() || box.value === lastDefault) box.value = t.msg;
  lastDefault = t.msg;
}

function showCard(data) {
  current = data;
  const t = themes[data.occasion] || themes.birthday;
  const root = document.documentElement.style;
  root.setProperty('--bg1', t.bg1);
  root.setProperty('--bg2', t.bg2);
  root.setProperty('--front', t.front);
  root.setProperty('--accent', t.accent);

  $('fEmoji').textContent = t.emoji;
  $('fTitle').textContent = t.title;
  $('fName').textContent = data.to ? 'Dear ' + data.to : '';
  $('bTo').textContent = data.to ? 'Dear ' + data.to + ',' : 'Hello,';
  $('bMsg').textContent = data.message || t.msg;
  $('bFrom').textContent = data.from ? '- ' + data.from : '';

  $('scene').classList.remove('open');
  $('editor').classList.add('hidden');
  $('viewer').classList.remove('hidden');
}

function burst(count, spread) {
  const t = themes[current.occasion] || themes.birthday;
  confetti({ particleCount: count, spread: spread, origin: { y: 0.6 }, colors: t.colors });
}

$('occasion').addEventListener('change', fillDefault);

$('create').addEventListener('click', () => {
  showCard({
    occasion: $('occasion').value,
    to: $('to').value.trim(),
    from: $('from').value.trim(),
    message: $('message').value.trim()
  });
});

$('scene').addEventListener('click', () => {
  $('scene').classList.toggle('open');
  if ($('scene').classList.contains('open')) setTimeout(() => burst(100, 70), 500);
});

$('celebrate').addEventListener('click', (e) => {
  e.stopPropagation();
  burst(200, 120);
});

$('edit').addEventListener('click', () => {
  $('viewer').classList.add('hidden');
  $('editor').classList.remove('hidden');
});

$('share').addEventListener('click', async () => {
  const p = new URLSearchParams(current);
  const link = location.origin + location.pathname + '?' + p.toString();
  try {
    await navigator.clipboard.writeText(link);
    alert('Link copied!');
  } catch (err) {
    prompt('Copy this link:', link);
  }
});

// If opened from a shared link, show the card directly
const params = new URLSearchParams(location.search);
if (params.get('occasion')) {
  $('occasion').value = params.get('occasion');
  $('to').value = params.get('to') || '';
  $('from').value = params.get('from') || '';
  $('message').value = params.get('message') || '';
  showCard({
    occasion: params.get('occasion'),
    to: params.get('to') || '',
    from: params.get('from') || '',
    message: params.get('message') || ''
  });
} else {
  fillDefault();
}