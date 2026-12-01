import { useCallback } from 'react'
import { useSettings } from '../../simulator/settings'
import type { Lang } from '../../simulator/i18n'

// Har bir matn: [UZ, RU, EN]
const dict = {
  // kirish
  login: ['Kirish', 'Войти', 'Log in'],
  createAccount: ['Yangi akkaunt yaratish', 'Создать новый аккаунт', 'Create new account'],
  continueAs: ['{u} sifatida davom etish', 'Продолжить как {u}', 'Continue as {u}'],
  loginField: ['Telefon, foydalanuvchi nomi yoki email', 'Телефон, имя пользователя или эл. адрес', 'Mobile number, username or email'],
  password: ['Parol', 'Пароль', 'Password'],
  noAccountYet: ['Hali akkaunt yo‘q. Avval yangisini yarating!', 'Аккаунта ещё нет. Сначала создайте новый!', 'No account yet. Create a new one first!'],
  simNote: ['Bu o‘quv simulyatsiyasi. Haqiqiy parol va raqamingizni yozmang!', 'Это учебная симуляция. Не вводите настоящий пароль и номер!', 'This is a learning simulation. Do not type your real password or number!'],
  next: ['Keyingi', 'Далее', 'Next'],
  skip: ['O‘tkazib yuborish', 'Пропустить', 'Skip'],
  contactTitle: ['Email yoki telefon raqamingiz?', 'Ваш эл. адрес или телефон?', 'What’s your email or number?'],
  contactHint: ['O‘ylab topilgan manzil yozing, masalan: yulduz@misol.uz', 'Придумайте адрес, например: zvezda@primer.ru', 'Make one up, for example: star@example.com'],
  contactField: ['Email yoki telefon', 'Эл. адрес или телефон', 'Email or phone'],
  contactError: ['Email yoki raqam to‘g‘ri yozilmagan', 'Адрес или номер указан неверно', 'Enter a valid email or number'],
  passwordTitle: ['Parol yarating', 'Придумайте пароль', 'Create a password'],
  passwordHint: ['Kamida 6 ta belgi. Parol hech qayerda saqlanmaydi.', 'Не менее 6 символов. Пароль нигде не сохраняется.', 'At least 6 characters. The password is not saved anywhere.'],
  weak: ['Kuchsiz', 'Слабый', 'Weak'],
  medium: ['O‘rtacha', 'Средний', 'Medium'],
  strong: ['Kuchli', 'Надёжный', 'Strong'],
  show: ['Ko‘rsatish', 'Показать', 'Show'],
  hide: ['Yashirish', 'Скрыть', 'Hide'],
  birthdayTitle: ['Tug‘ilgan kuningiz qachon?', 'Когда ваш день рождения?', 'What’s your birthday?'],
  birthdayHint: ['Bu ma’lumot boshqalarga ko‘rinmaydi.', 'Эту информацию не увидят другие.', 'Other people won’t see this.'],
  birthday: ['Tug‘ilgan sana', 'Дата рождения', 'Birthday'],
  birthdayError: ['To‘g‘ri sanani tanlang', 'Выберите правильную дату', 'Choose a valid date'],
  nameTitle: ['Ismingiz nima?', 'Как вас зовут?', 'What’s your name?'],
  nameHint: ['Familiyasiz, faqat ism yozsangiz ham bo‘ladi.', 'Можно только имя, без фамилии.', 'A first name is enough.'],
  fullName: ['Ism', 'Имя', 'Name'],
  usernameTitle: ['Foydalanuvchi nomi yarating', 'Придумайте имя пользователя', 'Create a username'],
  usernameHint: ['Lotin harflari, raqamlar, nuqta va pastki chiziq.', 'Латинские буквы, цифры, точка и нижнее подчёркивание.', 'Letters, numbers, dots and underscores.'],
  username: ['Foydalanuvchi nomi', 'Имя пользователя', 'Username'],
  usernameShort: ['Kamida 3 ta belgi kerak', 'Нужно минимум 3 символа', 'Use at least 3 characters'],
  usernameTaken: ['Bu nom band', 'Это имя занято', 'This username is taken'],
  usernameFree: ['Bu nom bo‘sh ✓', 'Имя свободно ✓', 'Username is available ✓'],
  termsTitle: ['Qoidalarga rozi bo‘ling', 'Примите правила', 'Agree to the rules'],
  rule1: ['Boshqalarga yaxshi munosabatda bo‘laman', 'Буду вежлив с другими', 'I will be kind to others'],
  rule2: ['Shaxsiy ma’lumotlarimni tarqatmayman', 'Не буду раскрывать личные данные', 'I will not share personal information'],
  rule3: ['Notanishlar yozsa, kattalarga aytaman', 'Если напишет незнакомец, скажу взрослым', 'I will tell an adult if a stranger writes to me'],
  agree: ['Roziman', 'Принимаю', 'I agree'],
  addPhoto: ['Profil rasmi qo‘shing', 'Добавьте фото профиля', 'Add a profile picture'],
  addPhotoHint: ['O‘zingizning yuzingiz o‘rniga rasm yoki multfilm tanlash xavfsizroq.', 'Безопаснее выбрать рисунок вместо своего лица.', 'A drawing is safer than a photo of your face.'],
  choosePhoto: ['Rasm tanlash', 'Выбрать фото', 'Add picture'],
  done: ['Tayyor', 'Готово', 'Done'],

  // umumiy
  cancel: ['Bekor qilish', 'Отмена', 'Cancel'],
  delete: ['O‘chirish', 'Удалить', 'Delete'],
  save: ['Saqlash', 'Сохранить', 'Save'],
  search: ['Qidirish', 'Поиск', 'Search'],
  share: ['Ulashish', 'Поделиться', 'Share'],
  follow: ['Obuna bo‘lish', 'Подписаться', 'Follow'],
  followBack: ['Javoban obuna', 'Подписаться в ответ', 'Follow back'],
  following: ['Obunadasiz', 'Подписки', 'Following'],
  message: ['Xabar yozish', 'Сообщение', 'Message'],
  send: ['Yuborish', 'Отправить', 'Send'],
  sent: ['Yuborildi', 'Отправлено', 'Sent'],
  yourStory: ['Hikoyangiz', 'Ваша история', 'Your story'],
  suggested: ['Siz uchun tavsiyalar', 'Рекомендации для вас', 'Suggested for you'],
  caughtUp: ['Hammasini ko‘rib bo‘ldingiz!', 'Вы всё посмотрели!', 'You’re all caught up!'],
  caughtUpHint: ['Biroz dam olib, boshqa ish bilan shug‘ullaning 🌳', 'Сделайте перерыв и займитесь чем-то ещё 🌳', 'Take a break and do something else 🌳'],

  // post
  more: ['yana', 'ещё', 'more'],
  comments: ['Izohlar', 'Комментарии', 'Comments'],
  noComments: ['Hali izoh yo‘q', 'Комментариев пока нет', 'No comments yet'],
  startConversation: ['Birinchi bo‘lib yozing.', 'Напишите первым.', 'Start the conversation.'],
  addComment: ['Izoh qo‘shing…', 'Добавьте комментарий…', 'Add a comment…'],
  reply: ['Javob berish', 'Ответить', 'Reply'],
  publishComment: ['Joylash', 'Опубликовать', 'Post'],
  commentsDisabled: ['Bu postda izohlar o‘chirilgan', 'Комментарии отключены', 'Comments are turned off'],
  copyLink: ['Havolani nusxalash', 'Копировать ссылку', 'Copy link'],
  linkCopied: ['Havola nusxalandi', 'Ссылка скопирована', 'Link copied'],
  addToStory: ['Hikoyaga qo‘shish', 'Добавить в историю', 'Add to story'],
  addedToStory: ['Hikoyangizga qo‘shildi', 'Добавлено в историю', 'Added to your story'],
  savedToast: ['Saqlandi', 'Сохранено', 'Saved'],
  reposted: ['Repost qilindi', 'Репост сделан', 'Reposted'],
  repostRemoved: ['Repost olib tashlandi', 'Репост удалён', 'Repost removed'],
  unfollow: ['Obunani bekor qilish', 'Отменить подписку', 'Unfollow'],
  report: ['Shikoyat qilish', 'Пожаловаться', 'Report'],
  reported: ['Rahmat! Shikoyat qabul qilindi', 'Спасибо! Жалоба принята', 'Thanks! Report received'],
  block: ['Bloklash', 'Заблокировать', 'Block'],
  unblock: ['Blokdan chiqarish', 'Разблокировать', 'Unblock'],
  blockQ: ['{u} bloklansinmi?', 'Заблокировать {u}?', 'Block {u}?'],
  blockHint: ['U sizga yoza olmaydi va postlaringizni ko‘rmaydi. Unga xabar berilmaydi.', 'Этот аккаунт не сможет писать вам и видеть ваши публикации. Уведомление не придёт.', 'They won’t be able to message you or see your posts. They won’t be notified.'],
  blockedToast: ['Bloklandi', 'Заблокирован', 'Blocked'],
  editCaption: ['Tahrirlash', 'Редактировать', 'Edit'],
  editInfo: ['Ma’lumotni tahrirlash', 'Редактировать информацию', 'Edit info'],
  hideLikes: ['Layklar sonini yashirish', 'Скрыть число отметок «Нравится»', 'Hide like count'],
  showLikes: ['Layklar sonini ko‘rsatish', 'Показать число отметок «Нравится»', 'Show like count'],
  commentsOff: ['Izohlarni o‘chirish', 'Отключить комментарии', 'Turn off commenting'],
  commentsOn: ['Izohlarni yoqish', 'Включить комментарии', 'Turn on commenting'],
  deleteQ: ['Post o‘chirilsinmi?', 'Удалить публикацию?', 'Delete post?'],
  deleteHint: ['Uni qaytarib bo‘lmaydi.', 'Это действие нельзя отменить.', 'You can’t undo this.'],
  deleted: ['O‘chirildi', 'Удалено', 'Deleted'],
  posts: ['Postlar', 'Публикации', 'Posts'],
  post: ['Post', 'Публикация', 'Post'],
  explore: ['Tavsiyalar', 'Интересное', 'Explore'],

  // yaratish
  newPost: ['Yangi post', 'Новая публикация', 'New post'],
  newStory: ['Hikoyaga qo‘shish', 'Добавить в историю', 'Add to story'],
  gallery: ['Galereya', 'Галерея', 'Gallery'],
  fromDevice: ['Qurilmadan', 'С устройства', 'From device'],
  pickHint: ['Quyidan rasm tanlang', 'Выберите фото ниже', 'Pick a picture below'],
  multi: ['Bir nechta', 'Несколько', 'Select multiple'],
  maxPhotos: ['Ko‘pi bilan 5 ta rasm', 'Не больше 5 фото', 'Up to 5 pictures'],
  badImage: ['Bu faylni ochib bo‘lmadi', 'Не удалось открыть файл', 'Couldn’t open this file'],
  filters: ['Filtrlar', 'Фильтры', 'Filters'],
  caption: ['Izoh yozing…', 'Добавьте подпись…', 'Write a caption…'],
  addLocation: ['Joy qo‘shish', 'Добавить место', 'Add location'],
  audience: ['Kim ko‘radi', 'Аудитория', 'Audience'],
  everyone: ['Hamma', 'Все', 'Everyone'],
  followersOnly: ['Faqat obunachilar', 'Только подписчики', 'Followers only'],
  postWord: ['POST', 'ПУБЛИКАЦИЯ', 'POST'],
  storyWord: ['HIKOYA', 'ИСТОРИЯ', 'STORY'],
  storyText: ['Matn qo‘shing…', 'Добавьте текст…', 'Add text…'],
  shared: ['Postingiz joylandi 🎉', 'Публикация опубликована 🎉', 'Your post has been shared 🎉'],
  storyShared: ['Hikoyangiz joylandi 🎉', 'История опубликована 🎉', 'Your story has been shared 🎉'],
  personalWarning: ['⚠️ Telefon raqami yoki manzil kabi shaxsiy ma’lumotni ulashmang!', '⚠️ Не делитесь личными данными: номером телефона или адресом!', '⚠️ Don’t share personal info like your phone number or address!'],

  // hikoya, reels
  replyTo: ['{u}ga javob yozing…', 'Ответить {u}…', 'Reply to {u}…'],
  deleteStory: ['Hikoyani o‘chirish', 'Удалить историю', 'Delete story'],
  reels: ['Reels', 'Reels', 'Reels'],
  originalAudio: ['Original ovoz', 'Оригинальное аудио', 'Original audio'],

  // qidiruv, xabarlar
  recent: ['So‘nggi qidiruvlar', 'Недавние', 'Recent'],
  clearAll: ['Tozalash', 'Очистить всё', 'Clear all'],
  noResults: ['Hech narsa topilmadi', 'Ничего не найдено', 'No results found'],
  messages: ['Xabarlar', 'Сообщения', 'Messages'],
  newMessage: ['Yangi xabar', 'Новое сообщение', 'New message'],
  typing: ['yozmoqda…', 'печатает…', 'typing…'],
  you: ['Siz', 'Вы', 'You'],
  messagePlaceholder: ['Xabar…', 'Сообщение…', 'Message…'],
  viewProfile: ['Profilni ko‘rish', 'Смотреть профиль', 'View profile'],
  strangerWarn: ['Siz bu akkauntga obuna emassiz. Ehtiyot bo‘ling!', 'Вы не подписаны на этот аккаунт. Будьте осторожны!', 'You don’t follow this account. Be careful!'],
  youBlocked: ['Siz bu akkauntni bloklagansiz', 'Вы заблокировали этот аккаунт', 'You blocked this account'],
  noMessages: ['Xabarlar yo‘q', 'Нет сообщений', 'No messages'],

  // bildirishnomalar
  notifications: ['Bildirishnomalar', 'Уведомления', 'Notifications'],
  nFollow: ['sizga obuna bo‘ldi.', 'подписался(-ась) на вас.', 'started following you.'],
  nLike: ['postingizga layk bosdi.', 'нравится ваша публикация.', 'liked your post.'],
  nComment: ['izoh yozdi:', 'прокомментировал(а):', 'commented:'],
  nWelcome: ['Instagramga xush kelibsiz! Do‘stlaringizga obuna bo‘ling.', 'Добро пожаловать в Instagram! Подпишитесь на друзей.', 'Welcome to Instagram! Follow your friends.'],
  newSection: ['Yangi', 'Новые', 'New'],
  earlier: ['Oldingi', 'Ранее', 'Earlier'],

  // profil
  statPosts: ['postlar', 'публикации', 'posts'],
  statFollowers: ['obunachilar', 'подписчики', 'followers'],
  statFollowing: ['obunalar', 'подписки', 'following'],
  editProfile: ['Profilni tahrirlash', 'Редактировать профиль', 'Edit profile'],
  shareProfile: ['Profilni ulashish', 'Поделиться профилем', 'Share profile'],
  noPosts: ['Hali post yo‘q', 'Публикаций пока нет', 'No posts yet'],
  firstPost: ['Birinchi postingizni joylang', 'Опубликуйте первую запись', 'Share your first post'],
  noReels: ['Hali Reels yo‘q', 'Пока нет видео Reels', 'No reels yet'],
  noReposts: ['Hali repost yo‘q', 'Репостов пока нет', 'No reposts yet'],
  noTagged: ['Siz belgilangan rasmlar', 'Фото с вами', 'Photos of you'],
  privateTitle: ['Bu akkaunt yopiq', 'Это закрытый аккаунт', 'This account is private'],
  followers: ['Obunachilar', 'Подписчики', 'Followers'],
  followingTab: ['Obunalar', 'Подписки', 'Following'],
  empty: ['Hozircha bo‘sh', 'Пока пусто', 'Nothing here yet'],
  changePhoto: ['Rasm yoki avatarni o‘zgartirish', 'Изменить фото или аватар', 'Edit picture or avatar'],
  uploadPhoto: ['Qurilmadan yuklash', 'Загрузить с устройства', 'Upload from device'],
  removePhoto: ['Joriy rasmni o‘chirish', 'Удалить текущее фото', 'Remove current picture'],
  pronouns: ['Olmoshlar', 'Местоимения', 'Pronouns'],
  bio: ['Bio', 'О себе', 'Bio'],
  link: ['Havola', 'Ссылка', 'Link'],
  gender: ['Jins', 'Пол', 'Gender'],
  female: ['Qiz bola', 'Женский', 'Female'],
  male: ['O‘g‘il bola', 'Мужской', 'Male'],
  hidden: ['Aytmayman', 'Не указывать', 'Prefer not to say'],
  autosave: ['O‘zgarishlar avtomatik saqlanadi', 'Изменения сохраняются автоматически', 'Changes are saved automatically'],

  // sozlamalar
  settings: ['Sozlamalar va faollik', 'Настройки и действия', 'Settings and activity'],
  savedList: ['Saqlanganlar', 'Сохранённое', 'Saved'],
  liked: ['Layk bosilganlar', 'Понравившиеся', 'Liked'],
  privacy: ['Kim kontentingizni ko‘radi', 'Кто видит ваш контент', 'Who can see your content'],
  privateAccount: ['Yopiq akkaunt', 'Закрытый аккаунт', 'Private account'],
  privateHint: ['Faqat siz ruxsat bergan obunachilar postlaringizni ko‘radi.', 'Ваши публикации видят только одобренные подписчики.', 'Only followers you approve can see your posts.'],
  blockedList: ['Bloklanganlar', 'Заблокированные', 'Blocked'],
  yourActivity: ['Instagramdan foydalanishingiz', 'Как вы используете Instagram', 'How you use Instagram'],
  logout: ['Chiqish', 'Выйти', 'Log out'],
  logoutQ: ['Akkauntdan chiqasizmi?', 'Выйти из аккаунта?', 'Log out of your account?'],
} as const satisfies Record<string, readonly [string, string, string]>

export type Key = keyof typeof dict
const INDEX: Record<Lang, 0 | 1 | 2> = { uz: 0, ru: 1, en: 2 }

export function useT() {
  const { lang } = useSettings()
  return useCallback(
    (key: Key, params?: Record<string, string>) => {
      let s: string = dict[key][INDEX[lang]]
      for (const [k, v] of Object.entries(params ?? {})) s = s.replace(`{${k}}`, v)
      return s
    },
    [lang],
  )
}

const UNITS: Record<Lang, [string, string, string, string, string]> = {
  uz: ['hozir', 'daq', 'soat', 'kun', 'hafta'],
  ru: ['сейчас', 'мин', 'ч', 'д', 'нед'],
  en: ['now', 'm', 'h', 'd', 'w'],
}

export function useAgo() {
  const { lang } = useSettings()
  return (at: number) => {
    const u = UNITS[lang]
    const min = Math.floor((Date.now() - at) / 60_000)
    const join = (n: number, unit: string) => (lang === 'en' ? `${n}${unit}` : `${n} ${unit}`)
    if (min < 1) return u[0]
    if (min < 60) return join(min, u[1])
    if (min < 1440) return join(Math.floor(min / 60), u[2])
    if (min < 10080) return join(Math.floor(min / 1440), u[3])
    return join(Math.floor(min / 10080), u[4])
  }
}

export const count = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n >= 10_000 ? `${(n / 1000).toFixed(1)}K` : n.toLocaleString('en-US')

/** Telefon raqamiga o'xshash matnni aniqlaydi */
export const looksPersonal = (s: string) => /(\+?\d[\s\-()]*){7,}/.test(s)
