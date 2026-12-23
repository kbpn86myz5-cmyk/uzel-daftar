// Tom varaqlari uchun har qismning tasnifi va har o'lchamning sababi: [nima, qiymat, belgi, nega, manba]
// Hisoblardagi shartli yuk: 2 kN/m² gorizontal proyeksiyaga (cherepitsa va qor), stropila qadami 0,9 m, ya'ni 1,8 kN/m. test.js bu sonlarni qayta hisoblaydi
const S64T = 'СП 64.13330.2017', RIH = 'Ruxsat 12,9 MPa: 2-nav yog\'och 19,5 MPa, qor uchun uzoq yuk koeffitsiyenti 0,66';
const SUV = "Yopilish balandligi = ustma-ustlik × sin(nishab): shamol suvni shuncha tepaga hayday olmasligi kerak";
const NEGA = {
  tomqism: {
    'Umumiy kesim': { tur: "Osma (висячая): ichki tayanchsiz, kerilishni tortqi oladi. Tayanchli (наслонная): ichki devor yoki ustunga ham tayanadi, shu chizmadagi. Fermali: zavodda yig'ilgan uchburchaklar", d: [
      ['Nishab', '35°', 'O', "Sopol cherepitsa kamida 22° so'raydi, 60° dan tikda esa har donani mahkamlash kerak. 35° shu oraliqda, chordoqda odam yura oladi", 'СП 17.13330.2017, 4.1- va 6.1-jadval'],
      ['Konyok balandligi', '3,15 m', 'H', "Yarim oraliq × tan 35° = 4,5 × 0,70. Nishab tiklashsa shu balandlik, u bilan shamol yuzasi ham oshadi", 'geometriya'],
      ['Stropila uzunligi', '5,5 m', 'H', "4,5 / cos 35°. Yog'och odatda 6,5 m gacha bo'ladi, shuning uchun chiqig'i bilan 6,35 m bitta taxtadan chiqadi", MUN]] },
    'Mauerlat': { tur: "Yaxlit brus (g'isht va blok devor), stropila ostida bo'lak-bo'lak brus (faqat baquvvat devor), karkas devorda yuqori obvyazka uning vazifasini bajaradi", d: [
      ['Eni', '150 mm', 'H', "Stropiladan 5,3 kN tushadi. Kuch brus ichida 45° yoyilib, devorga 350 × 150 mm yuzada o'tadi: bosim 0,1 MPa. Brussiz 50 × 75 mm yuzada 1,4 MPa, ya'ni 14 barobar ko'p bo'lardi", 'hisob, shartli yuk 2 kN/m²'],
      ['Stropila tayanchi', '≥ 38 mm', 'M', "Yog'och tolasiga ko'ndalang oson eziladi, ruxsat 3 MPa. 5,3 kN ni 50 mm enli stropila orqali berish uchun hisobda 36 mm chiqadi, me'yorga juda yaqin. Chizmada 75 mm", IRC8 + ', R802.6; ' + S64T + ', 3-jadval'],
      ['Anker uzunligi', '≥ 0,5 m', 'O', "Shamol tomni yulqisa, anker ustidagi g'isht og'irligi ushlaydi. 0,38 × 0,5 × 1,5 m g'isht taxminan 5 kN. Kalta anker faqat bir-ikki qatorni ko'taradi", MUN],
      ['Anker qadami', '1,5–2 m', 'O', "Ankerlar orasidagi brus shamolda egiladi. Simli bog'lam zaifroq, u har 1,2–1,5 m da qo'yiladi", MUN],
      ['Gidroizolyatsiya', '1 qatlam', 'M', "G'isht yog'ochdan sovuqroq: chegarada suv tomchilaydi. Me'yor yog'och va tosh orasiga qatlam qo'yishni talab qiladi", S64T + ', 9.50']] },
    "Stropila oyog'i": { tur: "Yaxlit taxta (6,5 m gacha), uzunasiga ulangan (choki tirgak ustida), qo'shaloq (deraza va mo'ri yonida), kleyli yoki qo'shtavr (katta oraliq)", d: [
      ['Balandligi', '175 mm', 'H', "4,5 m ni tirgaksiz yopsa, egilish kuchlanishi 17,9 MPa: 12,9 dan katta, demak yaramaydi. Tirgak oraliqni 2,75 m ga tushirsa, 6,7 MPa bo'ladi. " + RIH, S64T + ', 3- va 4-jadval'],
      ["Tik qo'yish", '50 × 150', 'H', "O'sha taxta tik tursa, yotiqdagidan 3 barobar mustahkam va 9 barobar bikr: mustahkamlik balandlikning kvadratiga, bikrlik kubiga bog'liq", 'W = bh²/6, I = bh³/12'],
      ['Qadami', '0,6–1,2 m', 'O', "Qadam ikki barobar bo'lsa, har oyoqqa ikki barobar yuk tushadi va obreshyotka ham qalinlashadi. Mineral paxta 600 mm enli bo'lsa, 0,6 m qulay", JAD],
      ["O'yiq chuqurligi", '43 mm', 'H', "75 mm tayanch uchun 75 × sin 35° = 43 mm kesiladi, bu balandlikning choragi. Chuqurroq o'yiq tayanch oldida yoriq boshlaydi", 'geometriya']] },
    'Konyok progoni': { tur: "Yaxlit brus, qo'shaloq taxta, kleyli yog'och, po'lat qo'shtavr (6 m dan uzun oraliqda)", d: [
      ['Kesimi', '100 × 150', 'O', "Balandligi enidan katta: yuk tik tushadi. Ikki yondan stropila suyangani uchun yonga ag'darilmaydi", JAD],
      ['Qachon shart', 'i < 1:3', 'M', "Yotiq tomda kerilish kuchi keskin oshadi, uni tortqi bilan ushlash qiyin. Shuning uchun konyok to'singa tayanadi", S31 + ', 8.2.3.1'],
      ['Tayanchlar orasi', '3–6 m', 'O', "Eguvchi moment oraliq kvadratiga bog'liq: 6 m da 3 m dagidan 4 barobar katta. Uzun oraliqqa bo'ylama tirgak qo'shiladi", MUN]] },
    'Konyok taxtasi': { tur: "Taxta (tayanch emas), progon (tayanch), taxtasiz: stropilalar yarim yog'och o'yiqda yoki yon taxta bilan ulanadi", d: [
      ['Qalinligi', '≥ 19 mm', 'M', "Ikki yondan teng kuch siqadi va bir-birini yo'q qiladi, taxta egilmaydi. Shuning uchun ingichkasi yetadi, u asosan yig'ishda stropilalarni to'g'rilaydi", S31 + ', 8.2.2.2'],
      ['Balandligi', '≥ 214 mm', 'H', "Stropilaning qiya kesilgan uchi to'liq tiralishi kerak: 175 / cos 35° = 214 mm. Past taxtada uchning pasti havoda qoladi", 'geometriya'],
      ['Tortqidagi kuch', '5,8 kN', 'H', "q·l²/(8·f) = 1,8 × 9² / (8 × 3,15). Konyok ostida tayanch yo'q, shu kuchni shift to'sini tortilib oladi. Nishab yotiqlashsa f kichrayib, kuch o'sadi", S31 + ', 8.2.2.1; hisob']] },
    'Yon progon': { tur: "Bitta yon progon (bir nishabli tom), juft (mansarda), konyok progoni bilan birga uchta (keng bino)", d: [
      ['Kesimi', '100 × 150', 'O', "Stropilaning o'rtasini ko'taradi, u yerda yuk eng katta. Shuning uchun u konyok progonidan kichik bo'lmaydi", JAD],
      ["Devordan masofasi", '2,7 m', 'H', "Ichki devorlar o'qida turadi. Stropila oralig'i 4,5 dan 2,7 m ga tushadi, moment 2,8 barobar kamayadi", 'moment oraliq kvadratiga bog\'liq'],
      ['Ustunlar orasi', '3,6 m', 'O', "Mansarda xonasining eni shu. Tepasini sxvatka tortib turadi, aks holda ustunchalar bir-biriga og'adi", 'chizma o\'lchami']] },
    'Ustuncha': { tur: "Markaziy (konyok ostida), yon (mansarda devori), ferma ustunchasi (tortiladi, siqilmaydi)", d: [
      ['Kesimi', '100 × 100', 'H', "Balandligi 3,05 m, egiluvchanligi 3050 / 28,9 = 106. Me'yor ustunga 120 gacha ruxsat beradi. 75 × 75 da 141 chiqadi: qiyshayib sinishi mumkin", S64T + ', egiluvchanlik jadvali'],
      ['Qadami', '3–6 m', 'O', "Kattaroq qadamda progon og'irlashadi, kichigida esa chordoq to'siladi. Ustuncha doim ichki devor yoki lejen ustida turadi", MUN],
      ["Bo'ylama tirgak", '45° atrofida', 'O', "To'rtburchak rom shamolda parallelogrammga aylanadi, uchburchak esa shaklini saqlaydi", MUN]] },
    'Lejen': { tur: "Ichki devor ustida yaxlit, alohida g'isht tayanchlar ustida, orayopma ustida (faqat hisob ruxsat bersa)", d: [
      ['Eni', '150 mm', 'H', "Ustuncha lejen tolasini ko'ndalang ezadi. 100 × 100 mm yuza 3 MPa da 30 kN ko'taradi. Undan ortiqda ustuncha 150 × 150 yoki osti po'lat plastinali bo'ladi", S64T + ', 3-jadval'],
      ['Balandligi', '100 mm', 'O', "Yaxlit devorda yotgani uchun egilmaydi, balandlik faqat o'yiq va mix uchun kerak", JAD],
      ['Orayopmadan balandlik', '150–400 mm', 'O', "Pastki tugunlarni vaqti-vaqti bilan ko'zdan kechirish uchun: chirish aynan shu yerdan boshlanadi", MUN]] },
    'Qiya tirgak': { tur: "Stropila tekisligida (oraliqni qisqartiradi), ustunchalar tekisligida (tomni uzunasiga bikr qiladi)", d: [
      ['Burchagi', '≥ 45°', 'M', "Yuk P ni ko'tarish uchun tirgakda P / sin(burchak) kuch bo'ladi: 45° da 1,41 P, 30° da 2 P. Yotiq tirgak ko'proq siqiladi va ustunchani yonga itaradi", IRC8 + ', R802.4.5; hisob'],
      ['Uzunligi', '≤ 2,44 m', 'M', "Uzun ingichka taxta siqilganda qiyshayadi. Chizmada 2,43 m: 45° va 35° nishab kesishgan nuqta", IRC8 + ', R802.4.5'],
      ['Qalinligi', '100 mm', 'H', "2,43 m da egiluvchanlik 84. 50 mm taxtada 168 bo'ladi, bu ferma siqilgan elementlari uchun 150 chegarasidan oshadi: 50 mm bo'lsa, qo'shaloq qilinadi", S64T + ', egiluvchanlik jadvali']] },
    'Sxvatka': { tur: "Bitta taxta (bir yondan), juft (ikki yondan), konyok bog'lovchisi (yuqorida, shamolga), pastki tortqi (kerilishga)", d: [
      ['Kesimi', '50 × 150', 'O', "Siqilganda ham, tortilganda ham ishlaydi: qorda siqiladi, bir tomonlama shamolda cho'ziladi", JAD],
      ["Konyok bog'lovchisi", '≥ 25 × 102, har 1,2 m', 'M', "Shamol ikki nishabni bir-biridan ajratmoqchi bo'ladi. Shuning uchun u yuqori uchdan birda, konyokka yaqin turadi", IRC8 + ', R802.4.6'],
      ['Bolt', 'Ø 12 mm', 'O', "Bitta bolt sharnir bo'lib aylanadi, shuning uchun mix yoki ikkinchi bolt qo'shiladi", MUN]] },
    'Kobilka': { tur: "Stropila yoniga mixlangan (chizmadagi), stropila ustiga qo'yilgan (nishabni yotiqlatib, qorni sekinlatadi)", d: [
      ['Balandligi', '100 mm', 'H', "Cheti konsol: qor va qoplamadan 3,4 MPa, ustiga chiqqan ustadan yana 8,1 MPa. Jami 11,5, ruxsat 12,9 MPa", 'hisob, chiqishi 560 mm; ' + S64T + ', 9.16'],
      ['Chiqishi', '≥ 600 mm', 'M', "Nov bo'lmaganda tomchi devorga sachramasligi uchun. Nov bo'lsa, chizmadagidek 560 mm ham bo'ladi", S17 + ', 9.3'],
      ["Alohida bo'lishi", '—', 'O', "Karniz birinchi chiriydi: butun stropilani emas, faqat shu taxtani almashtirasiz", MUN]] },
    'Diagonal stropila': { tur: "Tashqi burchakda valma qirrasi (накосная), ichki burchakda endova oyog'i (ендовая)", d: [
      ['Balandligi', '+ 50 mm', 'M', "Narojniklarning qiya kesilgan uchi unga to'liq tiralishi kerak va yuk ham ko'p. Oddiysi 175 bo'lsa, diagonal 225 mm", S31 + ', 8.2.1.8'],
      ['Uzunligi', '1,29 barobar', 'H', "7 m enli uyda oddiy oyoq 4,27 m, diagonal 5,52 m: rejada u kvadrat diagonali bo'ylab yotadi", '√(2 × 3,5² + 2,45²)'],
      ['Eni', '≥ 38 mm', 'M', "Ikki yondan narojnik mixlanadi. Yupqa taxta yoriladi, shuning uchun amalda 100–150 mm", S31 + ', 8.2.1.8; ' + JAD]] },
    'Narojnik': { tur: "Valma narojnigi (mauerlatdan diagonalga), endova narojnigi (diagonaldan konyokka)", d: [
      ['Kesimi', 'stropiladek', 'O', "Kaltaroq bo'lsa ham, balandligi teng: aks holda obreshyotka bir tekislikda yotmaydi", JAD],
      ['Uzunlik farqi', '916 mm', 'H', "Qadam 750 mm, 45° li diagonal: har keyingisi 750 / cos 35° ga uzun. Bir shablon bilan hammasi kesiladi", 'geometriya'],
      ['Qadami', 'stropilaniki', 'O', "Obreshyotka oralig'i hamma joyda bir xil bo'lsin, qoplama burchakda cho'kmasin", MUN]] },
    'Kontrobreshyotka': { tur: "Bitta havo yo'li (diffuzion parda, isitgichga tegib yotadi), ikkita havo yo'li (oddiy suv pardasi)", d: [
      ['Balandligi', '≥ 50 mm', 'M', "Balandligi havo yo'li balandligiga teng bo'lishi shart. Yo'l tor bo'lsa, ishqalanish havoni to'xtatadi va parda usti ho'l qoladi", S17 + ', 4.5 va 6.1.4'],
      ['Cherepitsa ishlab chiqaruvchisida', '30 × 50', 'O', "BRAAS oddiy tomga 30 mm, uzun yoki murakkab tomga 50 mm deydi. Me'yor qattiqroq, loyihada kattasini oling", "BRAAS qo'llanmasi"],
      ["Yo'nalishi", 'stropila bo\'ylab', 'O', "Suv va havo pastdan tepaga erkin yurishi kerak. Faqat ko'ndalang reyka bo'lsa, suv har reyka orqasida to'planadi", 'fizika']] },
    'Obreshyotka': { tur: "Siyrak (cherepitsa, shifer, metall), yaxlit (bitum cherepitsa, slanets, rangli metall), siyraklashgan taxta (falts)", d: [
      ['Qadami', '312–345 mm', 'H', "Cherepitsa uzunligi 420 mm, ustma-ustligi 75–108 mm: 420 − 108 = 312, 420 − 75 = 345. Yotiq tomda ko'proq yopiladi, demak qadam kichrayadi", "BRAAS qo'llanmasi"],
      ['Kesimi', '50 × 50', 'H', "Usta og'irligi 1 kN × 1,2 bitta reykaning o'rtasida: 0,9 m qadamda 13 MPa. Shu sabab kichigi 24 × 48 mm faqat zich stropilada ishlatiladi", S64T + ', 9.16'],
      ['Shifer ostida', '60 va 63 mm', 'M', "Har juft reyka 3 mm baland: listlar ustma-ust kelgan joyda qalinlik oshadi, zich yotishi uchun farq kerak", S17 + ', 6.4.2.4']] },
  },
  tomashyo: {
    "To'lqinli cherepitsa": { tur: "Ashyosi: sopol yoki sement-qum. Shakli: to'lqinli va yassi, S-simon, «monax-monashka». Qulfi: bir yoki ikki pazli, pazsiz", d: [
      ['Nishab', '≥ 22°', 'M', SUV + ". Bu yerda 85 × sin 22° = 32 mm, bu 22–23 m/s shamol bosimiga teng", S41 + '; hisob'],
      ['Ustma-ustligi', '7,5–10,8 sm', 'M', "30° da 7,5 sm yetadi, 22° da 8,5 sm kerak: balandlik ikkalasida ham 32–37 mm chiqadi. 10–21° da 10 sm ham kam, shuning uchun ostiga parda qo'yiladi", S17 + ', 6.1-jadval; hisob'],
      ["Og'irligi", '45 kg/m²', 'H', "10 dona × 4,5 kg. Po'lat listdan 10 barobar og'ir: stropila qalinlashadi, lekin shamol tomni yulqishi qiyinlashadi", "BRAAS qo'llanmasi"],
      ['Mahkamlash', 'cheti va ≥ 60°', 'M', "Shamol so'rishi tom chetida eng kuchli. 60° dan tikda tirnoqning o'zi donani ushlab turolmaydi", S17 + ", 6.1.3; BRAAS qo'llanmasi"]] },
    'Yassi «qunduz dumi»': { tur: "Ikki qavat (har reykada bir qator), «venets» (har reykada ikki qator)", d: [
      ['Nishab', '≥ 30°', 'M', "Yonida pazi yo'q, suv yon chokdan o'tadi. Tik nishabda suv tez oqib ketadi va yonga yoyilmaydi", S17 + ', Ж ilova'],
      ['Siljishi', 'yarim en', 'M', "Yuqori qator choki pastki donaning o'rtasiga tushadi: chokdan o'tgan suv keyingi cherepitsaga tushadi", S17 + ', Ж ilova'],
      ['Reyka qadami', '155 mm', 'H', "Uzunligi 380 bo'lsa: (380 − 70) / 2. 70 mm da uch qavat yotadi, shunda hamma joy kamida ikki qavat", 'chizmadagi o\'lchamdan']] },
    'Metall cherepitsa': { tur: "Qoplamasi: rux, alyumorux, polimer. Shakli: to'lqin qadami va balandligiga qarab. Kompozit: tosh sepilgan, 0,45 mm dan", d: [
      ["Po'lat qalinligi", '≥ 0,5 mm', 'M', "Reykalar orasida odam bossa ezilmasligi kerak. Yupqa list to'lqini cho'kib, vint atrofida teshik ochiladi", S17 + ', 6.4.4.1; ГОСТ Р 58153-2018'],
      ['Reyka qadami', "= to'lqin", 'M', "List faqat to'lqin pastida reykaga tegadi. Qadam mos kelmasa, vint havoga tortiladi va listni buzadi", S17 + ', 6.4.4.6'],
      ["Og'irligi", '4 kg/m² dan', 'H', "7850 kg/m³ × 0,0005 m = 3,9 kg/m², to'lqini va ustma-ustligi bilan ko'proq. Yengil bo'lgani uchun shamolga qarshi vintlash muhim", 'hisob'],
      ['Nishab', '≥ 12°', 'M', "Yotiqroqda suv ko'ndalang zinada to'xtab, choklarga kiradi", S41]] },
    'Yumshoq (bitum) cherepitsa': { tur: "Yassi (yaxlit taxtaga), to'lqinli (22° dan tikda reykaga ham). Bir qavat va ko'p qavat turlari bor", d: [
      ['OSB yoki fanera', '9–12 mm', 'M', "Cherepitsaning o'zi yuk ko'tarmaydi, osti notekis bo'lsa u shaklini takrorlaydi. Ostidagi 100–150 mm taxtalar bilan birga ishlaydi", S17 + ', 6.2.1'],
      ['Listlar orasi', '≤ 3 mm', 'M', "Namlanganda taxta kengayadi: tirqishsiz bo'lsa bo'rtib chiqadi. Kengroq tirqish esa cherepitsada iz qoldiradi", S17 + ', 6.2.1'],
      ['Stropila qadami', '400 yoki 600 mm', 'M', "OSB listi cheti stropila ustiga to'g'ri kelishi kerak: 1200 mm list 400 ga ham, 600 ga ham bo'linadi", S17 + ', 6.2.3'],
      ["Qo'shimcha gidroizolyatsiya", '12–22° da', 'M', "Yotiq nishabda suv sekin oqadi, karnizda muz to'siq bo'ladi. Shuning uchun karniz, truba va endovada ikkinchi qatlam", S17 + ', 6.2.4']] },
    "Bitum to'lqinli list": { tur: "Nishabga qarab uch xil asos: 6–12° yaxlit taxta, 12–15° reyka 450 mm, 15° dan tik reyka 600 mm", d: [
      ['Reyka qadami', '≤ 450 mm', 'M', "Bitum issiqda yumshaydi va reykalar orasida osiladi. Tikroqda qor sirg'alib tushadi, yuk kamayadi, qadam 600 bo'ladi", S17 + ', 6.4.1.1'],
      ['Ustma-ustligi', '300 / 200 / 120 mm', 'M', "6° da 300, 12° da 200, 15° da 120 mm. " + SUV + ": uchalasida ham 30–40 mm chiqadi", S17 + ', 6.4.1.1; hisob'],
      ['Mahkamlash', "to'lqin tepasidan", 'M', "Suv to'lqin pastida oqadi, teshik tepada bo'lsa quruq qoladi. Yumshoq shayba teshikni yopadi", S17 + ', 6.4.1.3 va 6.4.1.4']] },
    'Shifer': { tur: "40/150: to'lqini simmetrik, yonma-yon bitta to'lqin yopadi. 51/177: chetlari har xil, yarim to'lqin yopadi", d: [
      ['Profil 40/150', '40 va 150 mm', 'M', "Birinchi son to'lqin balandligi, ikkinchisi qadami. Yassi list mo'rt, to'lqin esa balandligi hisobiga egilishga ishlaydi", S17 + ', 6.4.2.2'],
      ['Reyka qadami', '≤ 750 mm', 'M', "Ashyo cho'zilishga zaif: oraliq uzaysa, qor ostida to'satdan sinadi, egilib ogohlantirmaydi", S17 + ', 6.4.2.4'],
      ['Ustma-ustligi', '150–300 mm', 'M', "12° da 150 mm 31 mm balandlik beradi. 300 mm esa 62 mm: yotiq va shamolli joyda kattasi olinadi", S17 + ', 6.4.2.3; hisob'],
      ['Kengayish choki', '12 yoki 24 m', 'M', "List ho'llanib kengayadi, quriganda qisqaradi. Bo'yalgani suvni kam shimadi, shuning uchun choki ikki barobar siyrak. 25 m dan uzun binoda shart", S17 + ', 6.4.2.7']] },
    'Profnastil': { tur: "С: devor uchun, НС: devor va yopma, Н: ko'taruvchi yopma. Harfdan keyingi son gofr balandligi, mm", d: [
      ['Nishab', '≥ 12°', 'M', "Yotiqroqda qor suvi gofrni to'ldirib, yon chok ustidan oshadi", S41],
      ["Uzunasiga ustma-ustligi", '≥ 250 mm', 'M', SUV + ": 250 × sin 12° = 52 mm. Silliq po'latda suv yupqa tirqishga so'riladi, shuning uchun zaxira katta", S17 + ', 6.4.4.2; hisob'],
      ["Yonma-yon ustma-ustligi", '1 gofr', 'M', "Chok gofr tepasida qoladi, suv esa pastida oqadi", S17 + ', 6.4.4.2'],
      ['Shayba', 'elastik', 'M', "Po'lat kunda qizib kechasi soviydi, vint teshigi kengayadi. Yumshoq shayba shu harakatni yopadi", S17 + ', 6.4.4.4']] },
    "Faltsli po'lat": { tur: "Tik falts (nishab bo'ylab), yotiq falts (ko'ndalang). Bir qavat va qo'shaloq. Ashyosi: po'lat, mis, rux-titan, alyuminiy", d: [
      ['Falts balandligi', '25 mm', 'O', "Suv qatlami shundan baland ko'tarilmasa, chokka yetmaydi. 22° dan yotiqda me'yor chokka germetik ham qo'yishni so'raydi", 'RHEINZINK; ' + S17 + ', 7.13'],
      ['Qalinligi', '0,5–0,6 mm', 'M', "Qo'lda yoki mashinada ikki marta buklanadi: qalinrog'i yoriladi, yupqasi shamolda to'lqinlanadi", S17 + ', 7.1'],
      ['Karniz taxtasi', '≥ 700 mm', 'M', "Karnizda nov, qor va usta og'irligi birga tushadi, muz ham shu yerda to'planadi", S17 + ', 7.5'],
      ['Reyka qadami', '≤ 150 mm', 'M', "Yassi listda qovurg'a yo'q. 150 mm da oyoq kafti doim ikki reykaga tushadi va list ezilmaydi", S17 + ', 7.5; ' + S64T + ', 9.16'],
      ['Nishab uzunligi', '≤ 10 m', 'M', "Mis, alyuminiy va rux-titan ko'p kengayadi. 10 m gacha sirpanuvchi klyammer yetadi, undan uzunda kengayish choki kerak", S17 + ', 7.6']] },
    'Slanets plitka': { tur: "Tabiiy slanets, sement-tolali, xrizotil-sement, kompozit. Kichigi yaxlit taxtaga, yirigi reykaga", d: [
      ['Asosi', 'yaxlit taxta', 'M', "Har plitka o'z mixida turadi, mix istalgan joyga tushishi kerak. Yirik plitkada nuqtalar kam, reyka yetadi", S17 + ', 6.3.1 va 6.3.3'],
      ["Mix qalpog'i", '≥ 9 mm', 'M', "Toshdagi teshik mixdan keng qilinadi, yorilmasin deb. Kichik qalpoq shu teshikdan o'tib ketadi", S17 + ', 6.3.2'],
      ['Mix ashyosi', 'mis yoki ruxlangan', 'M', "Slanets o'nlab yil turadi, oddiy mix esa zanglab uziladi va butun plitka tushadi", S17 + ', 6.3.2'],
      ['Nishab', '≥ 22°', 'M', "Choklar ochiq, faqat ustma-ustlik himoya qiladi. Ostidagi gidroizolyatsiya ikkinchi himoya", S41]] },
  },
  tomdetal: {
    'Karniz havo tirqishi': { tur: "Uzluksiz tirqish, teshikli sofit, alohida panjaralar", d: [
      ['Kirish yuzasi', '≥ 200 sm²/m', 'M', "20 mm li uzluksiz tirqish. To'r yuzaning bir qismini yopadi, shuning uchun amalda tirqish kengroq olinadi", S17 + ', 4.5; hisob'],
      ["Havo yo'li", '≥ 50 mm', 'M', "Yo'lning o'zi 1 m da 500 sm², kirishdan keng. Eng tor joy karnizda qoladi, yo'l ichida havo to'silmaydi", S17 + ', 4.5']] },
    'Konyok havo tirqishi': { tur: "Konyok bo'ylab uzluksiz, nuqtali aerator, front devoridagi panjara", d: [
      ['Chiqish yuzasi', '≥ 100 sm²/m', 'M', "Kirishning yarmi. Karniz kattaroq ochiq bo'lsa, havo tashqaridan keladi, xonadagi nam havo chordoqqa so'rilmaydi", S17 + ', 4.5'],
      ['Balandlik farqi', '3,15 m', 'H', "Havoni aynan shu farq yurgizadi: iliq havo yengil, yuqoriga ko'tariladi. Yotiq tomda tortish kuchi kam, yo'l kengroq olinadi", 'chizma o\'lchami']] },
    'Nov va quvur': { tur: "Tashqi tartibli (nov va quvur), tashqi tartibsiz (karnizdan erkin), ichki (voronka, tekis tom)", d: [
      ['Quvur kesimi', '1,5 sm² / m²', 'M', "4,5 × 24 m nishab 108 m²: 162 sm² kerak, bu Ø 144 mm. Ikki quvurga bo'linsa, har biri Ø 102 mm", S17 + ', 9.7; hisob'],
      ['Quvurlar orasi', '≤ 24 m', 'M', "Nov quvurga qarab qiya osiladi. Oraliq uzaysa, nov uchi juda past tushadi yoki suv chetidan oshadi", S17 + ', 9.7']] },
    'Qor ushlagich': { tur: "Quvurli (uzluksiz), panjarali, nuqtali ilgak, plastinali burchak", d: [
      ['Chetdan masofasi', '0,6–1,0 m', 'M', "Shu yerda stropila ostida devor bor, yuk to'g'ri unga tushadi. Chetda tursa, karnizni sindiradi", S17 + ', 9.11'],
      ['Tushadigan kuch', '2,6 kN/m', 'H', "Qor 1 kN/m², yarim oraliq 4,5 m: 4,5 × sin 35°. Ishqalanish hisobga olinmagan, eng yomon holat", 'hisob, shartli qor yuki 1 kN/m²'],
      ['Ostidagi asos', 'yaxlit', 'M', "Kronshteyn kuchni bir nuqtada beradi, siyrak reyka orasida list ezilib teshiladi", S17 + ', 9.12']] },
    'Endova': { tur: "Ochiq (metall nov ko'rinadi), yopiq (qoplama ustidan o'tadi), o'rma (bitum cherepitsa)", d: [
      ['Yaxlit taxta', '700 mm', 'M', "Ikki nishab suvi, qori va barglari shu yerda to'planadi. Nov ostida bo'shliq bo'lsa, muz va oyoq uni ezadi", S17 + ', 6.4.1.2'],
      ["Taxta qalinligi", '= reyka', 'M', "Qoplama bir tekislikda qolishi uchun. Baland bo'lsa, qoplama endovada ko'tarilib qoladi", S17 + ', 6.4.4.9'],
      ["Nov bo'laklari", '≥ 150 mm', 'M', "Pastki bo'lak ustiga yuqorigisi yotadi. Endova nishabi tomnikidan yotiqroq: 35° li tomda u 26°, shuning uchun zaxira kerak", S17 + ', 6.4.4.9; hisob']] },
    'Devorga tutashish': { tur: "Yon tomondan (nishab bo'ylab), yuqoridan (nishab tepasi devorga tiraladi), truba atrofida", d: [
      ['Balandligi', '≥ 300 mm', 'M', "Devor oldida shamol qorni uyadi, u eriganda suv ko'tariladi. Yomg'ir ham devordan sachraydi", S17 + ", 7-bo'lim"],
      ['Yuqori cheti', 'planka va germetik', 'M', "Devor bo'ylab oqqan suv list orqasiga kirmasligi kerak. Germetik qariydi, planka uni quyoshdan yopadi", S17 + ", 7-bo'lim"]] },
    'Novsiz karniz': { tur: "Ochiq (stropila uchi ko'rinadi), tikilgan sofit, stropilaga perpendikulyar yoki gorizontal", d: [
      ['Chiqishi', '≥ 600 mm', 'M', "Yomg'ir shamolda qiya yog'adi, yerga urilib sachraydi. 600 mm devor va sokolni shu ikkalasidan uzoqlashtiradi", S17 + ', 9.3'],
      ['Chizmada', '616 mm', 'H', "Tomchi qoplama chetidan tushadi, stropila uchidan emas: masofa devor yuzidan qoplama chetigacha o'lchanadi", 'chizma geometriyasi']] },
  },
};
for (const a of ATLAS) if (NEGA[a.id]) for (const x of a.i) x[7] = NEGA[a.id][x[0]];
