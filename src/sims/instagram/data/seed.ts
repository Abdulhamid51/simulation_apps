// Barcha akkauntlar to'qima — haqiqiy odamlar emas.
import { l, type L } from '../../../simulator/i18n'
import type { Account, Comment, Data, Post, Story } from '../types'
import { art, type ArtKey } from './art'

const account = (id: string, avatar: ArtKey, name: L, bio: L, followers: number, following: number): Account => ({
  id, username: id, name, bio, avatar: art(avatar), link: '', followers, following, isPrivate: false,
})

export const ACCOUNTS: Account[] = [
  account('kapalak.art', 'butterfly', l('Kamola chizadi', 'Камола рисует', 'Kamola draws'), l("🎨 Har kuni bitta rasm\nRassomlik to'garagi", '🎨 Один рисунок в день\nХудожественный кружок', '🎨 One drawing a day\nArt club'), 1240, 180),
  account('robo_ali', 'robot', l('Ali | Robototexnika', 'Али | Робототехника', 'Ali | Robotics'), l("🤖 Robot yasashni o'rganyapman", '🤖 Учусь делать роботов', '🤖 Learning to build robots'), 856, 94),
  account('tabiat.olami', 'mountain', l('Tabiat olami', 'Мир природы', 'World of nature'), l("🌿 Tabiatni birga asraymiz", '🌿 Бережём природу вместе', '🌿 Let’s protect nature together'), 15300, 42),
  account('shirin_oshxona', 'cake', l('Shirin oshxona', 'Сладкая кухня', 'Sweet kitchen'), l("🧁 Kattalar bilan pishiramiz", '🧁 Готовим вместе со взрослыми', '🧁 Baking together with grown-ups'), 4320, 210),
  account('kosmos_bola', 'rocket', l('Kosmos bola', 'Космический ребёнок', 'Space kid'), l("🚀 Koinot haqida qiziqarli faktlar", '🚀 Интересные факты о космосе', '🚀 Fun facts about space'), 9870, 61),
  account('sport_jasur', 'ball', l('Jasur', 'Жасур', 'Jasur'), l('⚽ Futbol va velosiped', '⚽ Футбол и велосипед', '⚽ Football and cycling'), 530, 301),
  account('momiq_mushuk', 'cat', l('Momiq', 'Пушок', 'Fluffy'), l('🐾 Mushukning kundaligi', '🐾 Дневник котика', '🐾 A cat’s diary'), 22100, 3),
  account('kitobxon_qiz', 'books', l('Madina', 'Мадина', 'Madina'), l("📚 O'qigan kitoblarim", '📚 Мои прочитанные книги', '📚 Books I have read'), 742, 128),
  account('free_sovga_777', 'planet', l('SOVG‘A 🎁🎁', 'ПОДАРКИ 🎁🎁', 'FREE GIFTS 🎁🎁'), l("Bepul telefon!!! Menga yozing", 'Бесплатный телефон!!! Напиши мне', 'Free phone!!! Message me'), 4, 7499),
]

export const STRANGER = 'free_sovga_777'

const MIN = 60_000
const HOUR = 60 * MIN

let n = 0
const comment = (authorId: string, text: L, ago: number): Comment => ({
  id: `sc${++n}`, authorId, text, at: Date.now() - ago, liked: false, likes: (n * 3) % 17,
})

function post(id: string, authorId: string, photos: ArtKey[], caption: L, location: L | '', likes: number, ago: number, comments: Comment[] = [], kind: Post['kind'] = 'post'): Post {
  return {
    id, authorId, kind, caption, location, likes, comments, at: Date.now() - ago,
    photos: photos.map((p) => ({ src: art(p), filter: 'none' })),
    liked: false, saved: false, reposted: false, hideLikes: false, commentsOff: false,
  }
}

export function seed(): Data {
  const posts: Post[] = [
    post('p1', 'kapalak.art', ['butterfly', 'paint', 'rainbow'], l('Bugungi rasmim! Qaysi biri yoqdi? 🦋', 'Мой сегодняшний рисунок! Какой нравится? 🦋', 'Today’s drawing! Which one do you like? 🦋'), l('Toshkent', 'Ташкент', 'Tashkent'), 214, 35 * MIN, [
      comment('kitobxon_qiz', l('Juda chiroyli! 😍', 'Очень красиво! 😍', 'So beautiful! 😍'), 20 * MIN),
      comment('robo_ali', l("Ranglari zo'r 👏", 'Классные цвета 👏', 'Great colours 👏'), 12 * MIN),
    ]),
    post('p2', 'momiq_mushuk', ['cat'], l('Dam olish kuni rejam: uxlash 😴', 'План на выходной: спать 😴', 'Weekend plan: sleeping 😴'), '', 3412, 2 * HOUR, [
      comment('sport_jasur', l('Hahaha 😂', 'Ахаха 😂', 'Hahaha 😂'), HOUR),
    ]),
    post('p3', 'tabiat.olami', ['mountain', 'flower'], l("Tog' havosi — eng toza havo 🏔️", 'Горный воздух — самый чистый 🏔️', 'Mountain air is the freshest 🏔️'), l('Chimyon', 'Чимган', 'Chimgan'), 1893, 5 * HOUR),
    post('p4', 'robo_ali', ['robot'], l('Birinchi robotim yura boshladi! 🎉', 'Мой первый робот пошёл! 🎉', 'My first robot started walking! 🎉'), '', 168, 9 * HOUR, [
      comment('kosmos_bola', l('Uni kosmosga uchiramiz 🚀', 'Запустим его в космос 🚀', 'Let’s send it to space 🚀'), 8 * HOUR),
    ]),
    post('p5', 'shirin_oshxona', ['cake', 'fruit'], l('Qulupnayli keks retsepti izohlarda 🧁', 'Рецепт кекса с клубникой в комментариях 🧁', 'Strawberry cupcake recipe in the comments 🧁'), '', 902, 22 * HOUR),
    post('p6', 'kosmos_bola', ['planet'], l('Bilasizmi? Saturn suvda cho‘kmaydigan darajada yengil! 🪐', 'Знаете? Сатурн настолько лёгкий, что не утонул бы в воде! 🪐', 'Did you know? Saturn is so light it would float in water! 🪐'), '', 2740, 30 * HOUR),
    post('p7', 'sport_jasur', ['bike', 'ball'], l('Dubulg‘asiz velosiped haydamayman 🚲', 'Без шлема на велосипеде не катаюсь 🚲', 'I never cycle without a helmet 🚲'), '', 97, 50 * HOUR),
    post('p8', 'kitobxon_qiz', ['books'], l('Bu oy 4 ta kitob o‘qidim 📚', 'В этом месяце прочитала 4 книги 📚', 'I read 4 books this month 📚'), '', 341, 72 * HOUR),
    post('p9', 'tabiat.olami', ['sea'], l('Delfinlar bir-birini ismi bilan chaqiradi 🐬', 'Дельфины зовут друг друга по имени 🐬', 'Dolphins call each other by name 🐬'), '', 4120, 96 * HOUR),
    post('p10', 'momiq_mushuk', ['panda'], l('Yangi do‘stim 🐼', 'Мой новый друг 🐼', 'My new friend 🐼'), '', 1530, 120 * HOUR),
    post('p11', 'shirin_oshxona', ['pizza'], l('Uy pitsasi 🍕', 'Домашняя пицца 🍕', 'Homemade pizza 🍕'), '', 611, 140 * HOUR),
    post('p12', 'kapalak.art', ['fox'], l('Tulkicha chizdim 🦊', 'Нарисовала лисичку 🦊', 'I drew a little fox 🦊'), '', 280, 160 * HOUR),
    post('r1', 'kosmos_bola', ['rocket'], l('Raketa qanday uchadi? 🚀', 'Как летает ракета? 🚀', 'How does a rocket fly? 🚀'), '', 15200, 6 * HOUR, [], 'reel'),
    post('r2', 'momiq_mushuk', ['cat'], l('Quti topdim. Endi bu meniki 📦', 'Нашёл коробку. Теперь она моя 📦', 'Found a box. It is mine now 📦'), '', 48100, 14 * HOUR, [], 'reel'),
    post('r3', 'tabiat.olami', ['flower'], l('Kungaboqar quyoshga qaraydi 🌻', 'Подсолнух смотрит на солнце 🌻', 'Sunflowers follow the sun 🌻'), '', 8900, 28 * HOUR, [], 'reel'),
    post('r4', 'robo_ali', ['music'], l('Robotim musiqa chalmoqda 🎸', 'Мой робот играет музыку 🎸', 'My robot is playing music 🎸'), '', 3300, 40 * HOUR, [], 'reel'),
  ]

  const story = (id: string, authorId: string, a: ArtKey, ago: number): Story => ({
    id, authorId, photo: { src: art(a), filter: 'none' }, text: '', at: Date.now() - ago, seen: false, liked: false,
  })

  return {
    version: 1,
    me: null,
    loggedIn: false,
    onboarding: false,
    signup: { step: 0, contact: '', birthday: '', name: '', username: '' },
    draft: emptyDraft('post'),
    posts,
    stories: [
      story('s1', 'kapalak.art', 'paint', HOUR),
      story('s2', 'kapalak.art', 'rainbow', 50 * MIN),
      story('s3', 'momiq_mushuk', 'cat', 3 * HOUR),
      story('s4', 'kosmos_bola', 'planet', 4 * HOUR),
      story('s5', 'tabiat.olami', 'sea', 7 * HOUR),
      story('s6', 'shirin_oshxona', 'fruit', 9 * HOUR),
    ],
    following: [],
    followers: [],
    blocked: [],
    reported: [],
    chats: [
      { userId: 'robo_ali', unread: true, messages: [{ id: 'm1', fromMe: false, at: Date.now() - 2 * HOUR, liked: false, text: l('Salom! Instagramga xush kelibsan 👋', 'Привет! Добро пожаловать в Instagram 👋', 'Hi! Welcome to Instagram 👋') }] },
      { userId: STRANGER, unread: true, messages: [{ id: 'm2', fromMe: false, at: Date.now() - 30 * MIN, liked: false, text: l('Siz telefon yutdingiz!!! 🎁 Manzilingiz va telefon raqamingizni yuboring', 'Вы выиграли телефон!!! 🎁 Пришлите ваш адрес и номер телефона', 'You won a phone!!! 🎁 Send me your address and phone number') }] },
    ],
    notices: [],
    recent: [],
  }
}

export function emptyDraft(mode: 'post' | 'story'): Data['draft'] {
  return { mode, step: 0, photos: [], caption: '', location: '', storyText: '' }
}

export const BOT_COMMENTS: L[] = [
  l('Zo‘r chiqibdi! 🔥', 'Получилось супер! 🔥', 'This looks awesome! 🔥'),
  l('Juda yoqdi 😍', 'Очень нравится 😍', 'Love it 😍'),
  l('Barakalla! 👏', 'Молодец! 👏', 'Well done! 👏'),
  l('Yana joylab turing ✨', 'Выкладывай ещё ✨', 'Post more ✨'),
]

export const BOT_REPLIES: L[] = [
  l('Salom! Qalaysan? 😊', 'Привет! Как дела? 😊', 'Hi! How are you? 😊'),
  l('Qiziq ekan! Yana aytib ber 🤔', 'Интересно! Расскажи ещё 🤔', 'Interesting! Tell me more 🤔'),
  l('Zo‘r! 👍', 'Класс! 👍', 'Cool! 👍'),
  l('Bugun nima o‘rganding? 📚', 'Что нового сегодня выучил? 📚', 'What did you learn today? 📚'),
  l('Ha, men ham shunday o‘ylayman 😄', 'Да, я тоже так думаю 😄', 'Yes, I think so too 😄'),
]

export const STRANGER_REPLY = l('Tezroq! Manzilingizni yuboring, sovg‘a yo‘qoladi!!! ⏰', 'Быстрее! Пришлите адрес, а то подарок пропадёт!!! ⏰', 'Hurry! Send your address or the gift will be gone!!! ⏰')
