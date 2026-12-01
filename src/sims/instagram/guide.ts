// O'rganish rejimi matnlari. Kalit — ekran nomi, target — data-guide qiymati.
import { l } from '../../simulator/i18n'
import type { GuideBook, GuideStep } from '../../simulator/guide'

const s = (target: string | undefined, title: [string, string, string], text: [string, string, string]): GuideStep => ({
  target, title: l(...title), text: l(...text),
})

const photoSafety = s(undefined,
  ['Xavfsizlik', 'Безопасность', 'Safety'],
  ['Rasm joylashdan oldin o‘ylang: unda uy manzilingiz, maktabingiz yoki hujjat ko‘rinmayaptimi? Do‘stingiz tushgan bo‘lsa, undan ruxsat so‘rang.', 'Перед публикацией подумайте: не видно ли на фото ваш адрес, школу или документы? Если на нём друг — спросите разрешения.', 'Think before you post: does the picture show your address, school or documents? If a friend is in it, ask for permission.'])

export const guide: GuideBook = {
  welcome: [
    s(undefined, ['Xush kelibsiz!', 'Добро пожаловать!', 'Welcome!'], ['Bu Instagram ilovasining o‘quv nusxasi. Hammasi o‘yin: hech narsa internetga yuborilmaydi.', 'Это учебная копия приложения Instagram. Всё понарошку: ничего не отправляется в интернет.', 'This is a learning copy of the Instagram app. It’s all practice: nothing is sent to the internet.']),
    s('createAccount', ['Akkaunt yaratamiz', 'Создаём аккаунт', 'Let’s create an account'], ['Akkaunt — bu ilovadagi shaxsiy sahifangiz. Shu tugmani bosing.', 'Аккаунт — это ваша личная страница в приложении. Нажмите эту кнопку.', 'An account is your personal page in the app. Tap this button.']),
    s('continue', ['Qaytib keldingiz', 'С возвращением', 'Welcome back'], ['Akkauntingiz saqlanib qolgan. Davom etish uchun bosing.', 'Ваш аккаунт сохранён. Нажмите, чтобы продолжить.', 'Your account is saved. Tap to continue.']),
  ],
  'signup.contact': [
    s('field', ['1-qadam: aloqa', 'Шаг 1: контакт', 'Step 1: contact'], ['Haqiqiy ilovada bu yerga email yoki telefon yoziladi va unga kod keladi. Hozir o‘ylab topilgan manzil yozing.', 'В настоящем приложении сюда вводят эл. адрес или телефон, и на него приходит код. Сейчас придумайте адрес.', 'In the real app you enter an email or phone and receive a code. For now, make one up.']),
    s('next', ['Davom etish', 'Дальше', 'Continue'], ['Ma’lumot to‘g‘ri bo‘lsa, tugma yonadi. «Keyingi»ni bosing.', 'Когда всё верно, кнопка станет активной. Нажмите «Далее».', 'When it’s correct, the button lights up. Tap “Next”.']),
  ],
  'signup.password': [
    s('field', ['2-qadam: parol', 'Шаг 2: пароль', 'Step 2: password'], ['Kuchli parolda harf, raqam va belgi bo‘ladi. Masalan: Quyosh!2024. Bu misolni haqiqiy hayotda ishlatmang!', 'Надёжный пароль содержит буквы, цифры и знаки. Например: Solnce!2024. Не используйте этот пример в жизни!', 'A strong password has letters, numbers and symbols. For example: Sunny!2024. Never use this example in real life!']),
    s(undefined, ['Parol — sir', 'Пароль — это секрет', 'A password is a secret'], ['Parolni faqat ota-onangiz bilishi mumkin. Do‘stlaringizga ham aytmang.', 'Пароль могут знать только родители. Не говорите его даже друзьям.', 'Only your parents may know your password. Don’t even tell friends.']),
  ],
  'signup.birthday': [
    s('field', ['3-qadam: tug‘ilgan kun', 'Шаг 3: день рождения', 'Step 3: birthday'], ['Sanani tanlang. Haqiqiy Instagram 13 yoshdan boshlab ruxsat beradi, undan kichiklar faqat shu simulyatorda mashq qiladi.', 'Выберите дату. Настоящий Instagram разрешён только с 13 лет, младшие тренируются в этом симуляторе.', 'Pick a date. The real Instagram is only allowed from age 13; younger kids practise in this simulator.']),
  ],
  'signup.name': [s('field', ['4-qadam: ism', 'Шаг 4: имя', 'Step 4: name'], ['Bu ism profilingizda ko‘rinadi. To‘liq familiya yozish shart emas.', 'Это имя будет видно в профиле. Фамилию писать не обязательно.', 'This name appears on your profile. A surname isn’t needed.'])],
  'signup.username': [
    s('field', ['5-qadam: foydalanuvchi nomi', 'Шаг 5: имя пользователя', 'Step 5: username'], ['Bu sizning takrorlanmas nomingiz. Odamlar sizni shu nom bilan topadi. Unga yoshingiz yoki maktab raqamini qo‘shmang.', 'Это ваше уникальное имя, по нему вас находят. Не добавляйте в него возраст или номер школы.', 'This is your unique name that people use to find you. Don’t put your age or school number in it.']),
  ],
  'signup.terms': [s('field', ['6-qadam: qoidalar', 'Шаг 6: правила', 'Step 6: rules'], ['Qoidalarni diqqat bilan o‘qing, keyin «Roziman»ni bosing. Ilovaga kirishdan oldin qoidalarni doim o‘qish kerak.', 'Внимательно прочитайте правила и нажмите «Принимаю». Правила всегда стоит читать.', 'Read the rules carefully, then tap “I agree”. Always read rules before joining.'])],
  'signup.photo': [
    s('photo', ['Profil rasmi', 'Фото профиля', 'Profile picture'], ['Aylanani bosib rasm tanlang. Rassom chizgan rasm yoki hayvon surati xavfsiz tanlov.', 'Нажмите на круг и выберите картинку. Рисунок или животное — безопасный выбор.', 'Tap the circle to choose a picture. A drawing or an animal is a safe choice.']),
    s('finish', ['Tayyor!', 'Готово!', 'All set!'], ['«Tayyor»ni bosing va lentaga o‘ting.', 'Нажмите «Готово» и переходите в ленту.', 'Tap “Done” to go to your feed.']),
  ],
  avatar: [
    s('avatarGrid', ['Avatar tanlang', 'Выберите аватар', 'Choose an avatar'], ['Tayyor rasmlardan birini bosing.', 'Нажмите на одну из картинок.', 'Tap one of the pictures.']),
    s('avatarUpload', ['O‘z rasmingiz', 'Своё фото', 'Your own picture'], ['Qurilmangizdan ham rasm yuklash mumkin. U faqat shu qurilmada saqlanadi.', 'Можно загрузить фото с устройства. Оно останется только на нём.', 'You can also upload from your device. It stays only on this device.']),
  ],
  home: [
    s(undefined, ['Bosh sahifa (lenta)', 'Главная (лента)', 'Home (feed)'], ['Bu yerda siz va boshqalarning postlari chiqadi. Pastga surib ko‘ring.', 'Здесь появляются ваши и чужие публикации. Пролистайте вниз.', 'Posts from you and others appear here. Scroll down.']),
    s('stories', ['Hikoyalar', 'Истории', 'Stories'], ['Yuqoridagi aylanalar — hikoyalar. Rangli halqa yangi hikoya borligini bildiradi. Haqiqiy ilovada ular 24 soatdan keyin yo‘qoladi.', 'Кружки сверху — истории. Цветное кольцо означает новую историю. В настоящем приложении они исчезают через 24 часа.', 'The circles on top are stories. A colourful ring means a new one. In the real app they disappear after 24 hours.']),
    s('like', ['Layk', 'Отметка «Нравится»', 'Like'], ['Yurakchani bosing yoki rasmni ikki marta tez bosing.', 'Нажмите на сердечко или дважды коснитесь фото.', 'Tap the heart, or double-tap the picture.']),
    s('comment', ['Izoh', 'Комментарий', 'Comment'], ['Post haqida fikr yozing. Faqat mehribon so‘zlar!', 'Напишите своё мнение. Только добрые слова!', 'Share what you think. Kind words only!']),
    s('repost', ['Repost', 'Репост', 'Repost'], ['Boshqaning postini o‘z obunachilaringizga ko‘rsatadi. U profilingizda alohida bo‘limda turadi.', 'Показывает чужую публикацию вашим подписчикам. Она появится в отдельной вкладке профиля.', 'Shows someone’s post to your followers. It appears in a separate tab on your profile.']),
    s('share', ['Ulashish', 'Поделиться', 'Share'], ['Postni do‘stingizga xabar qilib yuboring.', 'Отправьте публикацию другу в сообщении.', 'Send the post to a friend in a message.']),
    s('save', ['Saqlash', 'Сохранить', 'Save'], ['Keyin ko‘rish uchun saqlab qo‘ying. Buni faqat siz ko‘rasiz.', 'Сохраните на потом. Это видите только вы.', 'Keep it for later. Only you can see this.']),
    s('create', ['Post yaratish', 'Создать публикацию', 'Create a post'], ['«+» tugmasi orqali yangi post yoki hikoya joylaysiz.', 'Кнопка «+» создаёт новую публикацию или историю.', 'The “+” button creates a new post or story.']),
    s('notifications', ['Bildirishnomalar', 'Уведомления', 'Notifications'], ['Kim layk bosdi yoki obuna bo‘ldi — hammasi shu yerda.', 'Кто поставил лайк или подписался — всё здесь.', 'See who liked or followed you here.']),
    s('tab-search', ['Do‘stlarni toping', 'Найдите друзей', 'Find friends'], ['Pastki paneldagi lupa — qidiruv bo‘limi.', 'Лупа на нижней панели — это поиск.', 'The magnifier on the bottom bar is Search.']),
  ],
  comments: [
    s('commentInput', ['Izoh yozing', 'Напишите комментарий', 'Write a comment'], ['Matn yozib «Joylash»ni bosing. Yozishdan oldin o‘ylang: bu so‘z sizga aytilsa, yoqarmidi?', 'Введите текст и нажмите «Опубликовать». Подумайте: вам было бы приятно это услышать?', 'Type and tap “Post”. Think first: would you like to hear this yourself?']),
    s(undefined, ['Boshqa amallar', 'Другие действия', 'More actions'], ['Izohga javob berish, layk bosish yoki o‘z izohingizni o‘chirish mumkin. Oynani yopish uchun yuqoridagi chiziqchani bosing.', 'Можно ответить, поставить лайк или удалить свой комментарий. Чтобы закрыть окно, нажмите на полоску сверху.', 'You can reply, like, or delete your comment. Tap the bar at the top to close.']),
  ],
  share: [s('shareGrid', ['Kimga yuboramiz?', 'Кому отправить?', 'Send to whom?'], ['Do‘stlarni tanlang, keyin «Yuborish». Pastda hikoyaga qo‘shish va havola nusxalash ham bor.', 'Выберите друзей и нажмите «Отправить». Ниже — добавить в историю и скопировать ссылку.', 'Select friends, then “Send”. Below you can add to story or copy the link.'])],
  postOptions: [
    s('postMenu', ['Post menyusi', 'Меню публикации', 'Post menu'], ['Yoqmagan yoki xafa qiladigan post bo‘lsa: «Shikoyat qilish» yoki «Bloklash»ni bosing va kattalarga ayting.', 'Если публикация неприятная или обидная: нажмите «Пожаловаться» или «Заблокировать» и расскажите взрослым.', 'If a post is hurtful or upsetting: tap “Report” or “Block” and tell an adult.']),
  ],
  myPostOptions: [s('postMenu', ['Postingizni boshqaring', 'Управление вашей публикацией', 'Manage your post'], ['Tahrirlash, layklar sonini yashirish, izohlarni o‘chirish yoki postni butunlay o‘chirish mumkin.', 'Можно отредактировать, скрыть лайки, отключить комментарии или удалить публикацию.', 'You can edit it, hide likes, turn off comments, or delete it.'])],
  'create.pick.post': [
    s('gallery', ['Rasm tanlang', 'Выберите фото', 'Pick a picture'], ['Galereyadan rasm bosing.', 'Нажмите на фото в галерее.', 'Tap a picture in the gallery.']),
    s('upload', ['Qurilmadan yuklash', 'Загрузка с устройства', 'Upload from device'], ['O‘zingiz chizgan yoki olgan rasmni yuklashingiz mumkin.', 'Можно загрузить свой рисунок или снимок.', 'You can upload your own drawing or photo.']),
    s('multi', ['Bir nechta rasm', 'Несколько фото', 'Several pictures'], ['Yoqsangiz, bitta postga 5 tagacha rasm qo‘shiladi.', 'Включите, чтобы добавить до 5 фото в один пост.', 'Turn on to add up to 5 pictures to one post.']),
    s('next', ['Keyingi qadam', 'Следующий шаг', 'Next step'], ['Tanlab bo‘lgach «Keyingi»ni bosing.', 'Выбрав фото, нажмите «Далее».', 'When ready, tap “Next”.']),
    photoSafety,
  ],
  'create.pick.story': [
    s('gallery', ['Hikoya uchun rasm', 'Фото для истории', 'Story picture'], ['Bitta rasm tanlang, keyin «Keyingi».', 'Выберите одно фото и нажмите «Далее».', 'Pick one picture, then “Next”.']),
    s('mode', ['Post yoki hikoya', 'Пост или история', 'Post or story'], ['Bu yerda turini almashtirasiz.', 'Здесь переключается тип.', 'Switch the type here.']),
    photoSafety,
  ],
  'create.filter': [
    s('filters', ['Filtr tanlang', 'Выберите фильтр', 'Choose a filter'], ['Filtr rasm ranglarini o‘zgartiradi.', 'Фильтр меняет цвета фото.', 'A filter changes the colours.']),
    s('next', ['Davom eting', 'Дальше', 'Continue'], ['«Keyingi»ni bosing.', 'Нажмите «Далее».', 'Tap “Next”.']),
  ],
  'create.caption': [
    s('caption', ['Izoh yozing', 'Подпись', 'Caption'], ['Rasm haqida qisqacha yozing. Yozganingiz avtomatik saqlanadi.', 'Коротко расскажите о фото. Текст сохраняется автоматически.', 'Say something about the picture. It saves automatically.']),
    s('location', ['Joy', 'Место', 'Location'], ['Qayerda ekaningizni yozish shart emas. Uyingiz manzilini hech qachon yozmang!', 'Указывать место не обязательно. Никогда не пишите домашний адрес!', 'Location is optional. Never add your home address!']),
    s('audience', ['Kim ko‘radi?', 'Кто увидит?', 'Who will see it?'], ['Yopiq akkauntda postni faqat obunachilar ko‘radi.', 'В закрытом аккаунте посты видят только подписчики.', 'With a private account only followers see your posts.']),
    s('publish', ['Joylash', 'Публикация', 'Share it'], ['«Ulashish»ni bosing — post lentada paydo bo‘ladi!', 'Нажмите «Поделиться» — пост появится в ленте!', 'Tap “Share” and the post appears in your feed!']),
  ],
  'create.story': [
    s('storyText', ['Matn qo‘shing', 'Добавьте текст', 'Add text'], ['Xohlasangiz, rasm ustiga yozuv yozing.', 'При желании напишите что-нибудь поверх фото.', 'Write something on the picture if you like.']),
    s('publish', ['Hikoyani joylang', 'Опубликуйте историю', 'Share your story'], ['«Hikoyangiz» tugmasini bosing.', 'Нажмите «Ваша история».', 'Tap “Your story”.']),
  ],
  stories: [
    s('storyNext', ['Hikoya ko‘rish', 'Просмотр историй', 'Watching stories'], ['O‘ngga bossangiz keyingisi, chapga bossangiz oldingisi ochiladi. O‘rganish rejimida hikoya o‘zi almashmaydi.', 'Нажмите справа — следующая, слева — предыдущая. В режиме обучения истории не переключаются сами.', 'Tap right for next, left for previous. In learning mode stories don’t advance by themselves.']),
    s('storyReply', ['Javob yozing', 'Ответьте', 'Reply'], ['Javobingiz shaxsiy xabar bo‘lib boradi.', 'Ответ придёт автору личным сообщением.', 'Your reply goes as a private message.']),
    s('close', ['Yopish', 'Закрыть', 'Close'], ['«✕» bilan chiqasiz.', 'Нажмите «✕», чтобы выйти.', 'Tap “✕” to leave.']),
  ],
  myStory: [s('storyDelete', ['Sizning hikoyangiz', 'Ваша история', 'Your story'], ['Bu yerdan hikoyangizni o‘chirishingiz mumkin.', 'Здесь можно удалить свою историю.', 'You can delete your story here.'])],
  search: [
    s('searchField', ['Qidiruv', 'Поиск', 'Search'], ['Maydonni bosib do‘stingiz nomini yozing.', 'Нажмите на поле и введите имя друга.', 'Tap the field and type a friend’s name.']),
    s('exploreGrid', ['Tavsiyalar', 'Рекомендации', 'Explore'], ['Mashhur postlar. Birortasini bosib ko‘ring.', 'Популярные публикации. Нажмите на любую.', 'Popular posts. Tap any of them.']),
  ],
  'search.typing': [s('results', ['Natijalar', 'Результаты', 'Results'], ['Akkauntni bosib profiliga o‘ting va obuna bo‘ling. Faqat taniganlaringizga obuna bo‘lish yaxshi.', 'Откройте профиль и подпишитесь. Лучше подписываться на тех, кого знаете.', 'Open a profile and follow. It’s best to follow people you know.'])],
  reels: [
    s('reelMedia', ['Reels — qisqa videolar', 'Reels — короткие видео', 'Reels are short videos'], ['Tepaga surib keyingisiga o‘ting. Bir bosish — to‘xtatish, ikki bosish — layk.', 'Смахните вверх для следующего. Одно касание — пауза, два — лайк.', 'Swipe up for the next one. Tap to pause, double-tap to like.']),
    s(undefined, ['Vaqtni nazorat qiling', 'Следите за временем', 'Watch your time'], ['Qisqa videolarga berilib ketish oson. Ko‘rish vaqtini oldindan belgilang, masalan 15 daqiqa.', 'Короткие видео затягивают. Заранее решите, сколько смотреть, например 15 минут.', 'Short videos are easy to get lost in. Set a limit first, like 15 minutes.']),
  ],
  messages: [
    s('chatList', ['Suhbatlar', 'Чаты', 'Chats'], ['Ko‘k nuqta o‘qilmagan xabarni bildiradi. Suhbatni bosing.', 'Синяя точка — непрочитанное сообщение. Откройте чат.', 'A blue dot means unread. Tap a chat.']),
    s('compose', ['Yangi xabar', 'Новое сообщение', 'New message'], ['Bu tugma bilan yangi suhbat boshlaysiz.', 'Этой кнопкой начинают новый чат.', 'Start a new chat with this button.']),
  ],
  newMessage: [s(undefined, ['Kimga yozasiz?', 'Кому написать?', 'Who to message?'], ['Ro‘yxatdan do‘stingizni tanlang.', 'Выберите друга из списка.', 'Pick a friend from the list.'])],
  chat: [
    s('messageInput', ['Xabar yozing', 'Напишите сообщение', 'Write a message'], ['Matn yozib samolyotchani bosing. Do‘stingiz javob beradi.', 'Введите текст и нажмите на самолётик. Друг ответит.', 'Type and tap the paper plane. Your friend will reply.']),
    s(undefined, ['Maslahat', 'Совет', 'Tip'], ['Xabarni ikki marta bossangiz, unga ❤️ qo‘yiladi.', 'Дважды коснитесь сообщения, чтобы поставить ❤️.', 'Double-tap a message to add ❤️.']),
  ],
  'chat.stranger': [
    s('stranger', ['⚠️ Notanish odam!', '⚠️ Незнакомец!', '⚠️ A stranger!'], ['«Sovg‘a yutdingiz» degan xabarlar — firibgarlik. Manzil, telefon yoki parol HECH QACHON yuborilmaydi.', 'Сообщения «вы выиграли подарок» — это обман. НИКОГДА не отправляйте адрес, телефон или пароль.', '“You won a prize” messages are scams. NEVER send your address, phone number or password.']),
    s('block', ['Bloklang', 'Заблокируйте', 'Block them'], ['Javob yozmang. «Bloklash»ni bosing va ota-onangizga ayting.', 'Не отвечайте. Нажмите «Заблокировать» и расскажите родителям.', 'Don’t reply. Tap “Block” and tell a parent.']),
  ],
  notifications: [s('noticeList', ['Nima yangilik?', 'Что нового?', 'What’s new?'], ['Layk, izoh va yangi obunachilar shu yerda ko‘rinadi. «Javoban obuna» bilan do‘stingizga obuna bo‘lasiz.', 'Здесь лайки, комментарии и подписчики. «Подписаться в ответ» — подписка на друга.', 'Likes, comments and new followers show here. “Follow back” follows your friend.'])],
  'profile.me': [
    s('avatar', ['Profilingiz', 'Ваш профиль', 'Your profile'], ['Rasmni bossangiz avatar o‘zgaradi (hikoyangiz bo‘lsa, u ochiladi). «+» — yangi hikoya.', 'Нажмите на фото, чтобы сменить аватар (если есть история — она откроется). «+» — новая история.', 'Tap the picture to change it (if you have a story, it opens). “+” adds a story.']),
    s('stats', ['Raqamlar', 'Цифры', 'Numbers'], ['Postlar, obunachilar va siz obuna bo‘lganlar soni. Raqam ko‘pligi muhim emas!', 'Количество постов, подписчиков и подписок. Большие числа — не главное!', 'Posts, followers and following. Big numbers don’t matter!']),
    s('editProfile', ['Profilni to‘ldiring', 'Заполните профиль', 'Fill in your profile'], ['Ism va bio qo‘shing.', 'Добавьте имя и описание.', 'Add your name and bio.']),
    s('profileTabs', ['Bo‘limlar', 'Вкладки', 'Tabs'], ['Postlar, Reels, repostlar va siz belgilangan rasmlar.', 'Публикации, Reels, репосты и отметки.', 'Posts, reels, reposts and tagged photos.']),
    s('settings', ['Sozlamalar', 'Настройки', 'Settings'], ['Uch chiziq — maxfiylik sozlamalari shu yerda.', 'Три полоски — здесь настройки приватности.', 'The three lines open privacy settings.']),
  ],
  'profile.other': [
    s('follow', ['Obuna', 'Подписка', 'Follow'], ['Obuna bo‘lsangiz, ularning postlarini kuzatasiz.', 'Подписавшись, вы следите за их публикациями.', 'Following lets you keep up with their posts.']),
    s('message', ['Xabar', 'Сообщение', 'Message'], ['Shaxsiy xabar yozing.', 'Напишите личное сообщение.', 'Send a private message.']),
    s('profileMore', ['Himoya', 'Защита', 'Protection'], ['Kimdir bezovta qilsa, shu yerdan bloklang yoki shikoyat qiling.', 'Если кто-то обижает — заблокируйте или пожалуйтесь здесь.', 'If someone bothers you, block or report them here.']),
  ],
  'profile.stranger': [
    s('stats', ['Shubhali profil', 'Подозрительный профиль', 'Suspicious profile'], ['Belgilarga qarang: obunachisi juda kam, o‘zi minglab odamga obuna, «bepul sovg‘a» va’da qiladi, posti yo‘q.', 'Признаки: мало подписчиков, тысячи подписок, обещает «бесплатные подарки», нет постов.', 'Warning signs: few followers, follows thousands, promises “free gifts”, no posts.']),
    s('profileMore', ['Bloklash', 'Блокировка', 'Block'], ['«⋯» tugmasidan bloklang.', 'Заблокируйте через кнопку «⋯».', 'Block using the “⋯” button.']),
  ],
  editProfile: [
    s('changePhoto', ['Rasm', 'Фото', 'Picture'], ['Profil rasmini almashtiring.', 'Смените фото профиля.', 'Change your profile picture.']),
    s('field-name', ['Ism', 'Имя', 'Name'], ['Ismingizni yozing.', 'Напишите имя.', 'Write your name.']),
    s('field-bio', ['Bio', 'О себе', 'Bio'], ['O‘zingiz yoqtirgan narsalar haqida yozing. Maktab, manzil va telefon yozmang!', 'Напишите о своих увлечениях. Без школы, адреса и телефона!', 'Write about your hobbies. No school, address or phone!']),
    s('back', ['Saqlandi', 'Сохранено', 'Saved'], ['O‘zgarishlar o‘zi saqlanadi. Orqaga qayting.', 'Всё сохраняется само. Вернитесь назад.', 'Changes save automatically. Go back.']),
  ],
  follows: [s(undefined, ['Ro‘yxat', 'Список', 'The list'], ['Obunachilar — sizni kuzatadiganlar. Obunalar — siz kuzatadiganlar.', 'Подписчики — те, кто следит за вами. Подписки — за кем следите вы.', 'Followers follow you. Following are the ones you follow.'])],
  settings: [
    s('private', ['Yopiq akkaunt', 'Закрытый аккаунт', 'Private account'], ['Bolalar uchun eng muhim sozlama! Yoqing — postlaringizni faqat ruxsat berganlar ko‘radi.', 'Самая важная настройка для детей! Включите — посты увидят только одобренные люди.', 'The most important setting for kids! Turn it on so only approved people see your posts.']),
    s('savedRow', ['Saqlanganlar', 'Сохранённое', 'Saved'], ['Saqlagan postlaringiz shu yerda.', 'Здесь сохранённые посты.', 'Your saved posts are here.']),
    s('blockedRow', ['Bloklanganlar', 'Заблокированные', 'Blocked'], ['Bloklangan akkauntlar ro‘yxati.', 'Список заблокированных аккаунтов.', 'The list of blocked accounts.']),
    s('logout', ['Chiqish', 'Выход', 'Log out'], ['Birovning qurilmasidan foydalansangiz, albatta chiqib keting.', 'Если вы на чужом устройстве, обязательно выйдите.', 'Always log out on someone else’s device.']),
  ],
  blocked: [s(undefined, ['Bloklanganlar', 'Заблокированные', 'Blocked'], ['Fikringiz o‘zgarsa, shu yerdan blokdan chiqarasiz.', 'Если передумаете, здесь можно разблокировать.', 'Changed your mind? Unblock here.'])],
  saved: [s(undefined, ['Saqlanganlar', 'Сохранённое', 'Saved'], ['Bu ro‘yxatni faqat siz ko‘rasiz.', 'Этот список видите только вы.', 'Only you can see this list.'])],
  liked: [s(undefined, ['Layk bosilganlar', 'Понравившиеся', 'Liked'], ['Siz yoqtirgan postlar.', 'Публикации, которые вам понравились.', 'Posts you liked.'])],
  post: [
    s('like', ['Post', 'Публикация', 'Post'], ['Layk bosing, izoh yozing yoki saqlang.', 'Лайкайте, комментируйте или сохраняйте.', 'Like, comment or save it.']),
    s('back', ['Orqaga', 'Назад', 'Back'], ['Strelka oldingi ekranga qaytaradi.', 'Стрелка возвращает назад.', 'The arrow takes you back.']),
  ],
}
