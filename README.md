# Konstruksiyalar daftari
Qurilish konstruksiyalari bo'yicha o'quv ilovasi: konstruksiya turlari va turli davlatlar yechimi. `umumiy.js` umumiy konstruksiyalar, `data.js` davlatlar bo'yicha uzellar (matn va chizmalar), `yangi.js`, `yangi2.js`, `yangi3.js` kengaytirilgan mavzular, `atlas1.js` ... `atlas4.js` tasniflangan masshtabli chizmalar (`chizma.js` vositasi bilan, o'lchamlar mm da), `atlas.js` ularning bo'limlari va savollari, `draw.js` chizma yordamchilari, `quiz.js` savollar. Tekshirish: `node test.js`.
`M` belgisi: me'yor yoki qo'llanma talabi. `O`: odatiy qiymat. `H`: hisoblangan (geometriya yoki statika). Atlas misoli: `[nomi, ruscha, qiymat, belgi, izoh, manba, chizma]`.

## Rasmlar
`img/` va `axon.js` ni `build/build.js` yasaydi (macOS: cc, sips): `node build/build.js` hammasi, `node build/build.js suv,muz` tanlangan mavzular. Hajmli sahnalar `build/scenes.js` va `build/scenes2.js` da, qolganlarini `build/auto.js` kesim yoki rejaning o'zidan yasaydi (`X` maydoni); materiallar `build/render.c` da. Rasm o'zgarsa, `sw.js` va `index.html` dagi `uzel-daftar-img-1` raqamini oshiring.
