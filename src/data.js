// Central content for the bloodylines visitka.
// Everything visible on the site is described here so pages stay declarative.

export const PROFILE = {
  nick: 'bloodylines',
  avatar: '/media/avatar/profile.png',
  tagline: 'выживаю, коллекционирую, слушаю громко',
  status: 'online // на связи',
};

export const SOCIALS = [
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@bldlns',
    icon: '/media/icons/telegram.svg',
    href: 'https://t.me/bldlns',
    tint: '#d9d9d9',
  },
  {
    id: 'steam',
    label: 'Steam',
    handle: 'bloodylinesonelove',
    icon: '/media/icons/steam.svg',
    href: 'https://steamcommunity.com/id/bloodylinesonelove/',
    tint: '#d9d9d9',
  },
  {
    id: 'discord',
    label: 'Discord',
    handle: '1403801779514118256',
    icon: '/media/icons/discord.svg',
    href: 'https://discord.com/users/1403801779514118256',
    tint: '#d9d9d9',
  },
];

export const GAMES = [
  {
    id: 'dbd',
    title: 'Dead by Daylight',
    tag: 'survival horror · 4v1',
    icon: '/media/icons/deadbydaylight.svg',
    description:
      'Асимметричная многопользовательская компьютерная игра в жанре survival horror с видом от первого и третьего лица, разработанная канадской студией Behaviour Interactive и впервые выпущенная для Windows в 2016 году.',
    comment:
      'Можно играть, если при заходе игры тебе не понравится мег томас и рыцарь',
  },
  {
    id: 'repo',
    title: 'R.E.P.O',
    tag: 'co-op · extraction',
    icon: '/media/icons/repo.svg',
    description:
      'Игроки управляют роботами, которые по заданию таинственного искусственного интеллекта по имени Taxman (Таксмэн) исследуют заброшенные локации (лаборатории, особняки, чародейские академии и другие объекты). Их задача — собирать ценные предметы, транспортировать их к точкам извлечения и зарабатывать внутриигровую валюту SURPLUS.',
    comment: '300к на станции — базовый минимум',
  },
  {
    id: 'ww',
    title: 'Wuthering Waves',
    tag: 'action rpg · gacha',
    icon: '/media/icons/wutheringwaves.png',
    description:
      'Действие происходит в постапокалиптическом мире после катастрофы, известной как Великая Скорбь (Lament). Она уничтожила большую часть человечества, изменила свойства звука и вызвала появление загадочных существ и монстров — Безмолвных Искажений (Tacet Discords).',
    comment: 'Заебало тянуть до гаранта',
  },
];

export const TRACKS = [
  {
    id: 'drama',
    title: 'Взаперти',
    artist: 'drama · Lim1T ft. EVoykin',
    cover: '/media/avatar/drama.jpg',
    src: '/media/music/drama_vzaperti.mp3',
  },
  {
    id: 'idai',
    title: 'Здесь меня нет',
    artist: 'IDAI',
    cover: '/media/avatar/idai.jpg',
    src: '/media/music/idai_zdes_menya_net.mp3',
  },
  {
    id: 'keendy',
    title: 'На последнем этаже',
    artist: 'Keendy',
    cover: '/media/avatar/kennedy.jpg',
    src: '/media/music/keendy_na_poslednem_etazhe.mp3',
  },
  {
    id: 'mellsher',
    title: 'anera',
    artist: 'MellSher',
    cover: '/media/avatar/mellsher.jpg',
    src: '/media/music/mellsher_anera.mp3',
  },
];

export const GALLERY = {
  src: '/media/gallery.jpg',
  caption: '100% blood offering // ada wong',
  note: 'скрин с последней катки — держу на стене',
};

export const PAGES = [
  { id: 'profile', index: '01', label: 'кто я', title: 'профиль' },
  { id: 'games', index: '02', label: 'во что играю', title: 'игры' },
  { id: 'music', index: '03', label: 'что слушаю', title: 'музыка' },
];
