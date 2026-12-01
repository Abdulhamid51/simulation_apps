# Simulyatsiya ilovalari

Bolalarga ilova, web sayt va web app'lardan foydalanishni simulyatsiya orqali o'rgatuvchi loyiha.
Hozircha bitta simulyatsiya bor: **Instagram (mobil ilova)**.

## Ishga tushirish

```bash
npm install
npm run dev      # ishlab chiqish rejimi
npm run build    # tip tekshiruvi + tayyor versiya (dist/)
```

## Imkoniyatlar

- Uch til: O'zbek, Rus, Ingliz
- Yorug' / qorong'i mavzu
- 💡 O'rganish rejimi: har bir ekranni qadamma-qadam tushuntiradi, kerakli tugmani yoritadi, topshiriqlarni kuzatadi
- Ma'lumotlar faqat qurilmada saqlanadi (IndexedDB; til va mavzu — localStorage). Serverga hech narsa yuborilmaydi
- Tozalash: simulyatsiya sozlamalari (⚙️) → "Ma'lumotlarni tozalash"

## Tuzilishi

```
src/
  simulator/          barcha simulyatsiyalar uchun umumiy qobiq
    SimShell.tsx      telefon ramkasi, yuqori panel, sozlamalar
    guide.tsx         o'rganish rejimi
    settings.tsx      til, mavzu, rejim
    storage.ts        lokal kesh
  sims/instagram/
    screens/          ekranlar
    components/       umumiy qismlar
    data/             to'qima akkauntlar, postlar, rasmlar
    guide.ts          o'rganish rejimi matnlari
    i18n.ts           interfeys matnlari [UZ, RU, EN]
    store.tsx         ma'lumotlar va amallar
```

## Yangi simulyatsiya qo'shish

1. `src/sims/<nom>/` papkasida `Simulation` obyektini yarating (`id`, `title`, `App`, `guide`, `reset`).
2. Ilovada `useGuideScreen('ekran-nomi')` chaqiring, yoritiladigan elementlarga `data-guide="..."` bering.
3. Har bir matnni uch tilda yozing: `l(uz, ru, en)`.
4. `src/main.tsx` da uni `SimShell` ga uzating.

Hozirgi qobiq telefon ramkasiga mo'ljallangan; web sayt simulyatsiyasi uchun unga brauzer ramkasi qo'shiladi.
Barcha akkauntlar to'qima. Bu o'quv simulyatsiyasi, Instagram yoki Meta bilan bog'liq emas.
