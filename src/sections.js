// Independent Figma layers in source order. Coordinates use the unscaled frame.
const frames = [
  { width: 1200, height: 1165, background: "white", layers: [
    ["169:2732", "0e0feefb96a27e28.png", 234.0, -234.0, 1166.0, 1634.0, -90, ""],
    ["169:2733", "da0960f8374cdd91.svg", 73.6, 179.1965, 1190.0, 615.0, 43.55, "sec-crop-base"],
    ["169:2734", "heading-about.svg", 446.0, 48.0, 309.0, 269.0, 0.0, ""],
    ["169:2737", "88357431133cb73b.png", 30.0, 526.0, 554.0, 591.0, 0.0, "sec-portrait"],
    ["169:2738", "ed4fc9147c949f82.svg", 601.0, 69.0, 143.0, 74.0, 0.0, "sec-crop-base"],
    ["206:173", "b5fd1fe090ab318a.svg", 30.0, 347.0, 643.0, 148.0, 0.0, ""],
    ["206:178", "cb7f8fb431712516.svg", 601.0, 906.0, 415.0, 211.0, 0.0, ""],
    ["206:176", "a3950eec47316154.svg", 601.0, 756.0, 387.0, 120.0, 0.0, ""],
    ["207:252", "066bd46763f64bc0.svg", 351.9925, 559.003, 685.401, 134.0, 6.4, "sec-drop"],
  ] },
  { width: 320, height: 818, background: "#121212", layers: [
    ["208:477", "0e0feefb96a27e28.png", -132.0, 0.0, 584.0, 818.0, 0.0, ""],
    ["208:479", "9a827a8ddafe547e.svg", -261.854, 276.2485, 758.253, 391.87, -77.16, "sec-crop-base"],
    ["208:329", "heading-about.svg", 96.0, 20.0, 128.0, 111.0, 0.0, ""],
    ["206:174", "62e0bb05691081a4.svg", 20.0, 151.0, 262.0, 91.0, 0.0, ""],
    ["208:480", "88357431133cb73b.png", 20.0, 257.0, 280.0, 299.0, 0.0, "sec-portrait"],
    ["206:177", "1886e45ab9927609.svg", 20.0, 571.0, 247.0, 43.0, 0.0, ""],
    ["206:179", "2d1e099a85d8efcc.svg", 161.0, 629.0, 139.0, 169.0, 0.0, ""],
    ["208:483", "d872ecfd861fcb6b.svg", 58.192, 298.1015, 274.001, 54.0, 15.72, "sec-drop"],
    ["210:1187", "14a22077d47d959c.svg", 182.0, 31.0, 64.0, 33.0, 0.0, "sec-crop-base"],
  ] },
  { width: 1200, height: 700, background: "#281ce3", layers: [
    ["169:2751", "", 0.0, 0.0, 1200.0, 700.0, 0.0, "sec-blue"],
    ["169:2752", "88aaeae8d1f7dd72.svg", -1.0, 10.0, 1200.0, 679.0, 0.0, "sec-crop-base"],
    ["206:184", "014974170bf941d6.svg", 30.0, 164.0, 915.0, 187.0, 0.0, "sec-blog-heading"],
    ["169:2761", "914722464be4b93f.png", 70.0, 133.0, 115.0, 49.0, 0.0, "sec-photo"],
    ["169:2762", "6cc14d9206686e79.png", 565.0, 139.0, 116.0, 49.0, 0.0, "sec-photo"],
    ["169:2763", "4faa4dca001cfd96.png", 55.0, 331.0, 116.0, 48.0, 0.0, "sec-photo"],
    ["169:2764", "01d390cf12475cab.png", 355.0, 268.0, 116.0, 48.0, 0.0, "sec-photo"],
    ["169:2765", "cad08e5a05524c23.png", 924.0, 139.0, 114.0, 49.0, 0.0, "sec-trim sec-photo"],
    ["169:2766", "eca6bb1a5f434c17.png", 760.0, 265.0, 115.0, 49.0, 0.0, "sec-photo"],
    ["169:2767", "4cedc17a47b0da6b.svg", 163.0, 372.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2768", "1ada95082b05ad65.svg", 146.0, 355.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2769", "4cedc17a47b0da6b.svg", 453.0, 292.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2770", "1ada95082b05ad65.svg", 163.0, 114.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2771", "3d25d322d75539a8.svg", -127.0, -137.0, 56.444, 56.444, 0.0, "sec-orb"],
    ["169:2772", "1ada95082b05ad65.svg", 663.0, 129.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["186:772", "1ada95082b05ad65.svg", 471.0, 316.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2773", "1ada95082b05ad65.svg", 1038.0, 107.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2774", "eb0ae7acb46df157.svg", 857.0, 296.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2775", "4cedc17a47b0da6b.svg", 1018.0, 116.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["207:257", "67ff441f3d329b33.svg", 601.0, 474.0, 419.0, 132.0, 0.0, "sec-blog-note"],
  ] },
  { width: 320, height: 332, background: "#281ce3", layers: [
    ["208:519", "", 0.0, 0.0, 320.0, 486.0, 0.0, "sec-blue"],
    ["208:520", "e00f25b69e95728a.svg", -36.6345, 56.3035, 395.0, 224.0, 45.09, "sec-crop-base"],
    ["206:183", "6f7c3c5e805568f8.svg", 20.0, 64.0, 266.0, 75.0, 0.0, "sec-blog-heading"],
    ["208:521", "914722464be4b93f.png", 48.0, 46.0, 64.0, 27.0, 0.0, "sec-photo"],
    ["208:523", "4faa4dca001cfd96.png", 146.0, 126.0, 64.0, 26.0, 0.0, "sec-photo"],
    ["208:522", "6cc14d9206686e79.png", 245.0, 50.0, 64.0, 27.0, 0.0, "sec-photo"],
    ["208:524", "01d390cf12475cab.png", 11.0, 133.0, 63.0, 27.0, 0.0, "sec-photo"],
    ["208:526", "eca6bb1a5f434c17.png", 245.0, 102.0, 64.0, 27.0, 0.0, "sec-photo"],
    ["208:527", "fd38e37688bde511.svg", 69.0, 152.0, 22.0, 22.0, 0.0, "sec-orb"],
    ["208:528", "fd38e37688bde511.svg", 101.0, 28.0, 22.0, 22.0, 0.0, "sec-orb"],
    ["208:531", "fd38e37688bde511.svg", 234.0, 38.0, 22.0, 22.0, 0.0, "sec-orb"],
    ["208:532", "fd38e37688bde511.svg", 290.0, 118.0, 22.0, 22.0, 0.0, "sec-orb"],
    ["208:529", "13a6c188c523bf3b.svg", 118.0, 20.0, 22.0, 22.0, 0.0, "sec-orb"],
    ["208:530", "13a6c188c523bf3b.svg", 200.0, 144.0, 22.0, 22.0, 0.0, "sec-orb"],
    ["208:533", "13a6c188c523bf3b.svg", 189.0, 155.0, 22.0, 22.0, 0.0, "sec-orb"],
    ["208:541", "9a1998a1bb745610.svg", 160.0, 206.0, 126.0, 106.0, 0.0, "sec-blog-note"],
  ] },
  { width: 1200, height: 1302, background: "white", layers: [
    ["169:2881", "f5093acb5e379f33.png", 0.0, -1.0, 1201.0, 1707.0, 0.0, ""],
    ["169:2882", "471748dbc29111f3.png", -233.999, 0.0035, 641.0, 640.0, 6.8, "sec-people"],
    ["169:2883", "1743a903c40ff570.svg", -77.36, 448.7755, 1393.762, 406.182, -47.65, ""],
    ["169:2884", "heading-services.svg", 72.0, 72.0, 1056.829, 357.195, 0.0, ""],
    ["169:2901", "c6d56d0a7d720025.svg", 219.0, 77.0, 326.0, 95.0, 0.0, ""],
    ["169:2921", "471748dbc29111f3.png", 953.0005, 694.054, 641.0, 640.0, 5.86, "sec-people"],
    ["207:185", "547369c0b6a68afe.svg", 601.0, 374.0, 542.0, 55.0, 0.0, ""],
    ["207:260", "77713e934c046754.svg", 30.0, 489.0, 451.0, 235.0, 0.0, ""],
    ["207:263", "65092febacbfb61f.svg", 601.0, 489.0, 456.0, 236.0, 0.0, ""],
    ["207:265", "c1e41fe94cbdfc5d.svg", 30.0, 784.0, 361.0, 168.0, 0.0, ""],
    ["208:267", "52e929ed99b4c967.svg", 601.0, 784.0, 446.0, 168.0, 0.0, ""],
    ["208:270", "e32dfe1507a26377.svg", 30.0, 1000.0, 377.0, 234.0, 0.0, ""],
    ["208:273", "69a46bbe290eb225.svg", 601.0, 1000.0, 342.0, 235.0, 0.0, ""],
  ] },
  { width: 320, height: 765, background: "#121212", layers: [
    ["208:594", "f5093acb5e379f33.png", -110.0, 0.0, 539.0, 765.0, 0.0, ""],
    ["210:779", "3a9306d89b9a1e4b.svg", -327.454, 222.7095, 913.689, 266.275, -73.93, ""],
    ["210:767", "471748dbc29111f3.png", -92.715, -19.6945, 238.951, 238.626, 6.8, "sec-people sec-faint"],
    ["210:777", "471748dbc29111f3.png", 223.285, 369.3055, 238.951, 238.626, 6.8, "sec-people sec-faint"],
    ["208:331", "heading-services-top.svg", 69.0, 20.0, 182.071, 137.952, 0.0, ""],
    ["208:332", "heading-services-bottom.svg", 38.0, 89.0, 244.205, 111.315, 0.0, ""],
    ["210:756", "164a5e1661490067.svg", 160.0, 267.0, 86.0, 81.0, 0.0, ""],
    ["210:751", "c0015de55a514909.svg", 20.0, 220.0, 270.0, 27.0, 0.0, ""],
    ["207:188", "0b84659331be3914.svg", 20.0, 363.0, 128.0, 73.0, 0.0, ""],
    ["210:760", "043ebcccc0327876.svg", 20.0, 267.0, 108.0, 81.0, 0.0, ""],
    ["207:194", "55c759e03c505d22.svg", 160.0, 363.0, 118.0, 74.0, 0.0, ""],
    ["210:763", "dbc70d763cad801d.svg", 20.0, 456.0, 75.0, 54.0, 0.0, ""],
    ["207:195", "a98fad044d1db15b.svg", 20.0, 525.0, 130.0, 58.0, 0.0, ""],
    ["210:766", "a48b9c92a45c18a7.svg", 160.0, 456.0, 100.0, 54.0, 0.0, ""],
    ["207:196", "a71a03068588f429.svg", 160.0, 525.0, 113.0, 73.0, 0.0, ""],
    ["207:197", "070df300cd58c67d.svg", 20.0, 687.0, 129.0, 58.0, 0.0, ""],
    ["210:774", "", 160.0, 618.0, 140.0, 54.0, 0.0, "sec-pink"],
    ["210:776", "1d570ca60ac397ac.svg", 163.0, 621.0, 131.0, 45.0, 0.0, ""],
    ["210:773", "d00d60ea6db73023.svg", 20.0, 618.0, 122.0, 54.0, 0.0, ""],
    ["207:198", "64c6bb6657dadca3.svg", 160.0, 687.0, 109.0, 58.0, 0.0, ""],
    ["210:1188", "f9713dcb44b98c9f.svg", 148.0, 10.0, 146.0, 42.0, 0.0, ""],
  ] },
  { width: 1200, height: 700, background: "black", layers: [
    ["169:2857", "caa927f1ac916905.png", 0.0, -204.0, 1200.0, 1600.0, 0.0, "sec-lighten sec-faint"],
    ["169:2858", "0eb34560e9f8a929.svg", -0.003, 154.999, 1200.0, 390.0, -5.41, "sec-crop-top"],
    ["169:2859", "heading-process.svg", 243.0, 0.0, 714.0, 357.0, 0.0, ""],
    ["169:2860", "a8d2b3ff444097f0.svg", 157.0, 410.0, 127.0, 260.0, 0.0, "sec-digit"],
    ["169:2861", "23b2db482021aed8.svg", 400.0, 410.0, 137.0, 260.0, 0.0, "sec-digit"],
    ["169:2862", "48e06560424c92aa.svg", 653.0, 411.0, 137.0, 259.0, 0.0, "sec-digit"],
    ["169:2863", "b92e4a690e60385a.svg", 906.0, 411.0, 137.0, 259.0, 0.0, "sec-digit"],
    ["169:2874", "68382e6b23319b7d.svg", 815.0, 35.0, 221.0, 72.0, 0.0, "sec-crop-top"],
    ["208:277", "d86a4b90211a196d.svg", 111.0, 491.0, 220.0, 99.0, 0.0, ""],
    ["208:280", "892c70facae82b56.svg", 393.0, 507.0, 151.0, 66.0, 0.0, ""],
    ["208:285", "c070174b07d19bcf.svg", 646.0, 491.0, 151.0, 99.0, 0.0, ""],
    ["208:288", "33b43690e5857a20.svg", 863.0, 507.0, 224.0, 66.0, 0.0, ""],
  ] },
  { width: 320, height: 512, background: "#121212", layers: [
    ["210:869", "caa927f1ac916905.png", -33.0, 0.0, 384.0, 512.0, 0.0, "sec-lighten sec-faint"],
    ["210:870", "heading-process.svg", 12.0, 20.0, 295.0, 147.0, 0.0, ""],
    ["210:871", "41e2b234289bb941.svg", -130.6755, 141.6535, 580.895, 188.791, 64.88, "sec-crop-top"],
    ["210:872", "e350a54d3ac4b627.svg", 59.0, 187.0, 70.0, 143.0, 0.0, "sec-digit"],
    ["210:873", "3c7aadac00677925.svg", 39.0, 236.0, 109.0, 45.0, 0.0, ""],
    ["210:878", "a45b178a5705f9a9.svg", 56.0, 350.0, 76.0, 142.0, 0.0, "sec-digit"],
    ["210:879", "59f28b3f0728f859.svg", 187.0, 350.0, 75.0, 142.0, 0.0, "sec-digit"],
    ["210:880", "ce81c27352259384.svg", 189.0, 188.0, 75.0, 143.0, 0.0, "sec-digit"],
    ["210:881", "c65139fbd2c37bf8.svg", 187.0, 244.0, 80.0, 30.0, 0.0, ""],
    ["210:885", "2fd515e5dc3b453d.svg", 54.0, 398.0, 80.0, 45.0, 0.0, ""],
    ["210:890", "b76ff9f1fc4f733d.svg", 169.0, 405.0, 111.0, 31.0, 0.0, ""],
    ["210:1189", "c2db56f9d432ea74.svg", 80.0, 28.0, 98.0, 32.0, 0.0, "sec-crop-top"],
  ] },
]


const assets = './src/section-assets/'
const compact = matchMedia('(max-width:559px), (max-width:1024px) and (orientation:portrait)')
const sections = ['about','blog','services','process','contacts']
const links = [
  ['Telegram', 'https://t.me/metlyakovaa'],
  ['Instagram*', 'https://www.instagram.com/metlyakovaa/'],
  ['Портфолио', 'https://docs.google.com/presentation/d/1QLJ24vyprKnxMCOg9g2tbDp4oWtYr8tfs-xp2x--RI0/edit?usp=sharing'],
  ['Почта', 'mailto:dashylyadone@gmail.com'],
  ['Сайт сделала Вася Садакова', 'https://vasyasadakova.ru/']
]
const invitation = 'Ну что, сделаем что‑нибудь, что попадёт прям в сердце?'
const brief = 'Пишите в Telegram, что за задача и когда дедлайн. Можно одним сообщением, можно голосовым, я всё пойму!'
const note = '*Instagram принадлежит компании Meta, признанной экстремистской организацией и запрещённой в РФ'
const copies = [
  `<h2>Обо мне</h2><p>Пять лет я придумываю идеи для больших брендов. За это время я успела подарить кота к квартире (это было 1 апреля, расслабьтесь), отправить инкассаторов развозить мороженое вместо денег, придумать «ЗАПАЛ НА ЗАЛ» и заставить Алису озвучить нашу тендерную презентацию от первого до последнего слайда. Тендер, кстати, выиграли.</p><p>Я Даша, креатор из Перми. А пишу вам сейчас из Парижа!</p><p>Я из тех, кто не оставляет идею пылиться в презентации. Если мы её придумали, я её защищаю, пишу тексты, механику, бриф блогеру и веду до самого релиза.</p><p>Работала в креативном агентстве и в Самолете, сейчас беру проекты на фриланс. Учусь в магистратуре SKEMA в Париже, у меня есть сертификат LVMH и два L'Oréal Brandstorm за плечами. Говорю на русском, английском и французском (на французском пока с лёгкой паникой, но говорю!).</p>`,
  `<h2>Блог</h2><p>А ещё веду блог, где честно рассказываю, как пробиваюсь в люкс-маркетинг в Париже. С отказами и без глянца. За месяц мои ролики посмотрели 1,4 МИЛЛИОНА раз, так что любой хук я сначала тестирую на себе, а вам приношу то, что уже залетело.</p>`,
  `<h2>Чем я могу быть полезна?</h2><p>Можно отдать мне задачу целиком, а можно позвать на конкретный кусок. Придумаю спецпроект, концепт запуска.</p>
   <h3>Соберу креативную рамку</h3><p>Один сильный лайн, на котором держится вся кампания. Плюс слоганы, примеры для всех каналов и спецпроекты 360 сверху.</p>
   <h3>Помогу выиграть тендер</h3><p>Концепт, структура, тексты и подача, после которой жюри вас точно запомнит. Проверено на Ozon Travel и Яндекс Маркете.</p>
   <h3>Напишу тексты</h3><p>Лендинги, баннеры, механики, tone of voice с нуля. Чтобы дочитывали до конца, а не скроллили дальше.</p>
   <h3>Придумаю нейминг</h3><p>Или идею айдентики: метафора, мерч, постеры. Рисует дизайнер, а что рисовать, придумываю я.</p>
   <h3>Подружу вас с блогерами</h3><p>Идея интеграции и бриф, после которого блогер понимает, что снимать, и не говорит в кадре лишнего.</p>
   <h3>Возьму на себя контент</h3><p>Стратегия, контент-план, рилсы, карусели, Telegram. Как в своём блоге, только для вас.</p>`,
  `<h2>Как мы работаем</h2><ol><li>Вы пишете задачу. Можно голосовым, можно в три часа ночи.</li><li>Я приношу несколько идей.</li><li>Выбираем одну и докручиваем вместе.</li><li>Довожу её до релиза, а не бросаю на полпути.</li></ol>`,
  `<h2>${invitation}</h2><p>${brief}</p><p>${note}</p>`
]

function contacts(mobile) {
  const file = mobile ? '69f5be6125529c3c.svg' : '85466d0ff088bd4b.svg'
  // Figma exported the original group IDs as Latin-1 representations of UTF-8.
  const layer = (name, cls = '') => {
    const id = encodeURIComponent(String.fromCharCode(...new TextEncoder().encode(name)))
    return `<use class="${cls}" href="${assets}${file}#${id}" />`
  }
  // Ellipse 45 is outside the mobile frame (cy = -23).
  const dots = mobile
    ? [[41,71,86],[43,271,70],[44,160,31],[46,149,42],[42,82,97]]
    : [[14,296.5,52.5],[15,644.5,124.5],[17,268.5,62.5],[16,129.5,158.5],
       [18,662.5,148.5],[19,444.5,115.5],['15_2',147.5,176.5],[20,427.5,97.5]]
  const diameter = mobile ? 22 : 35
  const buttons = mobile ? [133,134,135,136] : [117,116,115,118]
  const areas = mobile ? [[20,191,86,27],[121,191,100,27],[20,233,106,27],[141,233,60,27],[20,273,130,24]]
                       : [[30,325,219,67],[279,325,254,67],[563,325,269,67],[862,325,155,67],[30,414,264,40]]
  const [width,height] = mobile ? [320,338] : [1200,522]
  const heading = layer(invitation,'sec-contact-heading')
  return `<svg viewBox="0 0 ${width} ${height}" fill="none" aria-hidden="true">
    ${layer(mobile ? 'Rectangle 23' : 'Rectangle 22')}
    ${mobile ? heading+layer('(contacts)') : layer('(contacts)')+heading}
    ${layer(brief,'sec-contact-brief')}${layer(note,'sec-contact-note')}</svg>` +
    links.map(([label,href],i) => {
      const [x,y,w,h] = areas[i]
      const name = i < 4 ? 'Group '+buttons[i] : label
      return `<a href="${href}" aria-label="${label}" style="${position(x,y,w,h,width,height)}">
        <svg aria-hidden="true" viewBox="${x} ${y} ${w} ${h}" fill="none">${layer(name)}</svg>
      </a>`
    }).join('') +
    `<div class="sec-dots" aria-hidden="true">${dots.map(([id,cx,cy])=>{
      const x=cx-diameter/2, y=cy-diameter/2
      const ink=[42,'15_2',20].includes(id)?'white':'#281ce3'
      return `<span class="sec-orb" data-ink="${ink}" style="${position(x,y,diameter,diameter,width,height)}">
        <svg viewBox="${x} ${y} ${diameter} ${diameter}" fill="none">${layer('Ellipse '+id)}</svg>
      </span>`
    }).join('')}</div><span class="orb-hint">Шарики можно двигать</span>`
}

function position(x,y,w,h,width,height) {
  return `left:${100*x/width}%;top:${100*y/height}%;width:${100*w/width}%;height:${100*h/height}%`
}

// The frame owns the clipping and the coordinate system for all interaction.
// Outside it only the paper layer can continue, never a photo or text layer.
function fitBand(section) {
  const band=section.parentElement
  const paper=section.querySelector('.sec-paper')
  if(!paper)return
  const source=paper.querySelector('img').getAttribute('src')
  const key=source && section.offsetWidth < band.clientWidth ? source : ''
  if((band.dataset.paper||'')===key)return
  band.dataset.paper=key
  for(const copy of band.querySelectorAll('.sec-edge'))copy.remove()
  if(!key)return
  for(const side of ['left','right']){
    const edge=document.createElement('div')
    edge.className='sec-edge sec-edge-'+side
    edge.setAttribute('aria-hidden','true')
    const layer=paper.cloneNode(true)
    layer.removeAttribute('data-layer')
    edge.append(layer)
    band.append(edge)
  }
}

function draw(section,i) {
  const mobile = compact.matches
  const {width,height,background,layers} = frames[2*i+Number(mobile)] || {
    width: mobile ? 320 : 1200, height: mobile ? 338 : 522, background:'#ff609f'
  }
  section.classList.add('sec-art')
  section.style.aspectRatio = width + '/' + height
  section.style.background = background
  section.parentElement.style.backgroundColor = background
  section.innerHTML = `<div class="sec-copy">${copies[i]}</div>` + (layers ?
    layers.map(([node,file,x,y,w,h,angle,cls],j) => {
      const style = position(x,y,w,h,width,height) + `;rotate:${angle}deg;--phase:${-j*.57}s`
      const attr = file.endsWith('.png') ? 'data-source' : 'src'
      const content = file ? `<img alt="" ${attr}="${assets}${file}" loading="lazy" decoding="async" draggable="false">` : ''
      const paper = !j && file.endsWith('.png') ? ' sec-paper' : ''
      return `<div aria-hidden="true" class="sec-item ${cls}${paper}" data-layer="${node}" style="${style}">${content}</div>`
    }).join('') : contacts(mobile))
}

// The four figures share a single source PNG. Follow its paper edges so each
// cutout can pivot around its feet without stretching the original drawing.
const cuts = [
  [[0,0],[0,420]],
  [[99,0],[107,116],[99,135],[91,174],[97,196],[108,198],[105,225],[108,242],[100,285],[112,420]],
  [[185,0],[186,120],[199,157],[201,188],[197,210],[195,244],[187,251],[193,270],[215,420]],
  [[295,0],[293,164],[296,188],[307,188],[302,228],[297,420]],
  [[420,0],[420,420]]
]
function cutPaper(group,side) {
  const source = group.querySelector('img')
  const pieces = []
  for(let i=0;i<4;i++){
    const paper = document.createElement('span')
    paper.className = 'sec-cut'
    const border = [...cuts[i],...cuts[i+1].slice().reverse()]
    paper.style.clipPath = 'polygon('+border.map(([x,y])=>x/4.2+'% '+y/4.2+'%').join(',')+')'
    paper.style.transformOrigin = [13,37,59,84][i]+'% 95%'
    paper.style.setProperty('--tilt',[.7,-.85,.56,-.68][i]+'deg')
    paper.style.setProperty('--cycle',([4.1,5.3,4.7,5.8][i]+side*.5)+'s')
    paper.style.setProperty('--offset',(-i*.94-side*1.67)+'s')
    paper.append(source.cloneNode())
    pieces.push(paper)
  }
  group.replaceChildren(...pieces)
}

// Layer order differs between the two layouts. Keep each label, backing and
// paragraph on the same timeline regardless of the Figma stacking order.
const serviceGroups = [
  ['207:260','207:263','210:756','207:188','210:760','207:194'],
  ['207:265','208:267','210:763','207:195','210:766','207:196'],
  ['208:270','208:273','207:197','210:774','210:776','210:773','207:198']
]
const digitOrder = [
  ['169:2860','169:2861','169:2862','169:2863'],
  ['210:872','210:880','210:878','210:879']
]

function prepareMotion(services,process,reveal,shownRows) {
  services.querySelectorAll('.sec-people').forEach(cutPaper)
  serviceGroups.forEach((ids,index)=>{
    const layers = ids.map(id=>services.querySelector('[data-layer="'+id+'"]')).filter(Boolean)
    const trigger = layers.reduce((first,item)=>item.offsetTop<first.offsetTop?item:first)
    for (const item of layers) item.dataset.row = index
    trigger.dataset.trigger = index
    if(shownRows.has(String(index))) {
      for (const item of layers) item.classList.add('sec-settled')
    } else reveal.observe(trigger)
  })
  const order = digitOrder[Number(compact.matches)]
  order.forEach((id,step)=>{
    const digit = process.querySelector('[data-layer="'+id+'"]')
    digit.style.setProperty('--step',step)
    if (!step && !process.classList.contains('sec-settled')) reveal.observe(digit)
  })
}

// Glyph bounds from the original .fig, desktop 206:184 and phone 206:183.
const blogChars = "Аещёведублог,гдечестнорассказываю,какпробиваюсьвлюкс-маркетингвПариже."
const blogBounds = [
  [
    [0,1.5,31.3,48.8], // А
    [42.4,12.8,66.5,49.6], // е
    [69.4,13.3,106.6,59], // щ
    [107.5,0,131.6,49.6], // ё
    [145.2,13.3,167,48.8], // в
    [168.6,12.8,192.7,49.6], // е
    [192.7,13.3,221.3,59], // д
    [221.3,13.3,245.7,62.1], // у
    [257.4,0,281.8,49.6], // б
    [282.3,13.3,306.6,48.8], // л
    [309.6,12.8,334.4,49.6], // о
    [337.4,13.3,354.2,48.8], // г
    [351.8,42.2,358.7,60], // ,
    [374.8,13.3,391.6,48.8], // г
    [389.2,13.3,417.8,59], // д
    [418.7,12.8,442.7,49.6], // е
    [456.3,13.2,477.4,48.8], // ч
    [480.4,12.8,504.4,49.6], // е
    [506.1,12.8,529.2,49.6], // с
    [528.6,13.3,550.7,48.8], // т
    [553.5,13.3,575,48.8], // н
    [578,12.8,602.8,49.6], // о
    [616.6,12.8,640.6,62.1], // р
    [642.3,12.8,664.1,49.6], // а
    [667.2,12.8,690.3,49.6], // с
    [691.9,12.8,715,49.6], // с
    [718,13.3,740.3,48.8], // к
    [740.1,12.8,762,49.6], // а
    [765.8,12.8,786.3,49.6], // з
    [787.7,13.3,817.5,48.8], // ы
    [821.9,13.3,843.6,48.8], // в
    [845.3,12.8,867.1,49.6], // а
    [869.5,12.8,905.3,49.6], // ю
    [908,42.2,915,60], // ,
    [2.6,75.7,24.9,111.3], // к
    [24.7,75.3,46.6,112.1], // а
    [50.9,75.7,73.2,111.3], // к
    [85.1,75.7,106.6,111.3], // п
    [110.9,75.3,134.9,124.5], // р
    [136.7,75.3,161.4,112], // о
    [163.2,62.5,187.6,112], // б
    [190.6,75.7,212.7,111.3], // и
    [217.1,75.7,238.8,111.3], // в
    [240.5,75.3,262.3,112.1], // а
    [264.7,75.3,300.5,112], // ю
    [302.7,75.3,325.8,112], // с
    [328.7,75.7,350,111.3], // ь
    [363.8,75.7,385.5,111.3], // в
    [396.8,75.7,421,111.3], // л
    [423.4,75.3,459.2,112], // ю
    [462.7,75.7,484.9,111.3], // к
    [483.7,75.3,506.8,112], // с
    [509.4,88.4,525.3,93.5], // -
    [529.3,75.7,559.1,111.3], // м
    [562.2,75.3,584,112.1], // а
    [588.4,75.3,612.4,124.5], // р
    [615.5,75.7,637.7,111.3], // к
    [636.5,75.3,660.5,112], // е
    [660.9,75.7,683,111.3], // т
    [685.9,75.7,708,111.3], // и
    [712.3,75.7,733.8,111.3], // н
    [738.2,75.7,754.9,111.3], // г
    [2.6,138.2,24.3,173.7], // в
    [38.7,126.4,65.8,173.7], // П
    [69.5,137.8,91.3,174.5], // а
    [95.7,137.8,119.7,187], // р
    [122.7,138.2,144.9,173.7], // и
    [147.5,138.2,184.6,173.7], // ж
    [184.8,137.8,208.8,174.5], // е
    [211.8,165.8,218.2,174.1], // .
  ],
  [
    [0,0.6,12.5,19.7], // А
    [17,5.2,26.6,20], // е
    [27.8,5.4,42.7,23.8], // щ
    [43,0,52.7,20], // ё
    [58.1,5.4,66.8,19.7], // в
    [67.5,5.2,77.1,20], // е
    [77.1,5.4,88.6,23.8], // д
    [88.6,5.4,98.4,25.1], // у
    [103,0,112.8,20], // б
    [113,5.4,122.7,19.7], // л
    [123.9,5.2,133.9,20], // о
    [135.1,5.4,141.8,19.7], // г
    [140.8,17,143.6,24.3], // ,
    [150,5.4,156.8,19.7], // г
    [155.8,5.4,167.2,23.8], // д
    [167.6,5.2,177.2,20], // е
    [182.7,5.3,191.1,19.7], // ч
    [192.3,5.2,201.9,20], // е
    [202.6,5.2,211.8,20], // с
    [211.6,5.4,220.5,19.7], // т
    [221.6,5.4,230.2,19.7], // н
    [231.4,5.2,241.3,20], // о
    [1,30.1,10.7,50], // р
    [11.3,30.1,20.1,45], // а
    [21.3,30.1,30.6,45], // с
    [31.2,30.1,40.5,45], // с
    [41.6,30.3,50.6,44.7], // к
    [50.5,30.1,59.2,45], // а
    [60.8,30.1,69,45], // з
    [69.5,30.3,81.5,44.7], // ы
    [83.2,30.3,91.9,44.7], // в
    [92.6,30.1,101.3,45], // а
    [102.3,30.1,116.6,45], // ю
    [117.7,42,120.5,49.2], // ,
    [126.9,30.3,135.8,44.7], // к
    [135.8,30.1,144.5,45], // а
    [146.3,30.3,155.2,44.7], // к
    [160,30.3,168.5,44.7], // п
    [170.3,30.1,179.9,50], // р
    [180.6,30.1,190.5,45], // о
    [191.2,25,201,45], // б
    [202.2,30.3,211,44.7], // и
    [212.8,30.3,221.5,44.7], // в
    [222.2,30.1,230.9,45], // а
    [231.8,30.1,246.2,45], // ю
    [247,30.1,256.3,45], // с
    [257.5,30.3,266,44.7], // ь
    [1,55.3,9.7,69.6], // в
    [14.3,55.3,23.9,69.6], // л
    [24.9,55.1,39.2,69.9], // ю
    [40.6,55.3,49.5,69.6], // к
    [49,55.1,58.3,69.9], // с
    [59.3,60.4,65.7,62.5], // -
    [67.3,55.3,79.2,69.6], // м
    [80.5,55.1,89.2,70], // а
    [91,55.1,100.6,75], // р
    [101.8,55.3,110.7,69.6], // к
    [110.2,55.1,119.8,69.9], // е
    [120,55.3,128.8,69.6], // т
    [130,55.3,138.8,69.6], // и
    [140.6,55.3,149.2,69.6], // н
    [150.9,55.3,157.6,69.6], // г
    [163,55.3,171.7,69.6], // в
    [177.5,50.5,188.3,69.6], // П
    [189.8,55.1,198.6,70], // а
    [200.3,55.1,209.9,75], // р
    [211.1,55.3,220,69.6], // и
    [221.1,55.3,235.9,69.6], // ж
    [236,55.1,245.6,69.9], // е
    [246.8,66.4,249.4,69.8], // .
  ]
]

// Glyph bounds from Figma, desktop 207:225 and phone 210:1164.
const contactBounds = [
  [
    [30.5,46.4,58.7,93.2], // Н
    [61.5,58.1,85.9,106.3], // у
    [98.8,58.1,119.8,93.2], // ч
    [120.5,58.1,142.7,93.2], // т
    [142.7,57.7,167.5,93.9], // о
    [169.8,86.7,176.8,104.3], // ,
    [191.5,57.7,214.6,93.9], // с
    [214.6,58.1,243.2,103.2], // д
    [244.1,57.7,268.1,93.9], // е
    [268.6,58.1,292.8,93.2], // л
    [295.9,57.7,317.7,94], // а
    [320.8,57.7,344.8,93.9], // е
    [347.7,58.1,377.5,93.2], // м
    [392.6,58.1,413.6,93.2], // ч
    [414.3,58.1,436.4,93.2], // т
    [436.5,57.7,461.3,93.9], // о
    [461.5,70.7,477.4,75.7], // ‑
    [478.9,58.1,500.3,93.2], // н
    [504.7,58.1,526.8,93.2], // и
    [529.9,45,554.3,93.9], // б
    [555.2,58.1,579.6,106.3], // у
    [576.6,58.1,605.2,103.2], // д
    [607.4,58.1,628.7,93.2], // ь
    [631,86.7,638,104.3], // ,
    [30,119.7,51,154.9], // ч
    [51.7,119.8,73.8,154.9], // т
    [73.9,119.4,98.7,155.6], // о
    [112.4,119.8,133.9,154.9], // п
    [136.9,119.4,161.7,155.6], // о
    [164.7,119.8,186.2,154.9], // п
    [189.2,119.4,211,155.7], // а
    [212.5,119.8,241,164.9], // д
    [242,106.7,266,155.6], // ё
    [266.4,119.8,288.5,154.9], // т
    [302,119.8,323.5,154.9], // п
    [327.8,119.4,351.9,168], // р
    [353.1,119.8,375.3,154.9], // я
    [379.7,119.8,409.4,154.9], // м
    [424.5,119.8,446.3,154.9], // в
    [458.7,119.4,481.8,155.6], // с
    [483.4,119.4,507.4,155.6], // е
    [510.4,119.4,534.4,168], // р
    [534.5,119.8,563.1,164.9], // д
    [565.3,119.8,590.6,166.2], // ц
    [591.5,119.4,615.5,155.6], // е
    [616.6,107.5,637.4,155.3], // ?
  ],
  [
    [20.2,35.6,31.5,53.9], // Н
    [32.6,40.1,42.3,59.1], // у
    [47.5,40.1,55.9,53.9], // ч
    [56.2,40.1,65,53.9], // т
    [65.1,40,74.9,54.2], // о
    [75.9,51.3,78.7,58.3], // ,
    [84.5,40,93.8,54.2], // с
    [93.8,40.1,105.2,57.8], // д
    [105.6,40,115.2,54.2], // е
    [115.4,40.1,125,53.9], // л
    [126.3,40,135,54.2], // а
    [136.2,40,145.8,54.2], // е
    [147,40.1,158.9,53.9], // м
    [164.9,40.1,173.3,53.9], // ч
    [173.6,40.1,182.4,53.9], // т
    [182.5,40,192.4,54.2], // о
    [192.4,45.1,198.8,47], // ‑
    [199.4,40.1,208,53.9], // н
    [209.7,40.1,218.6,53.9], // и
    [219.8,35,229.5,54.2], // б
    [229.9,40.1,239.6,59.1], // у
    [238.5,40.1,249.9,57.8], // д
    [250.8,40.1,259.3,53.9], // ь
    [260.2,51.3,263,58.3], // ,
    [20,64.1,28.4,77.9], // ч
    [28.7,64.1,37.5,77.9], // т
    [37.5,63.9,47.4,78.2], // о
    [52.9,64.1,61.5,77.9], // п
    [62.7,63.9,72.6,78.2], // о
    [73.8,64.1,82.4,77.9], // п
    [83.6,63.9,92.4,78.2], // а
    [92.9,64.1,104.3,81.8], // д
    [104.7,58.9,114.3,78.2], // ё
    [114.5,64.1,123.3,77.9], // т
    [128.7,64.1,137.3,77.9], // п
    [139,63.9,148.6,83], // р
    [149.1,64.1,158,77.9], // я
    [159.7,64.1,171.7,77.9], // м
    [177.7,64.1,186.4,77.9], // в
    [191.3,63.9,200.6,78.2], // с
    [201.2,63.9,210.8,78.2], // е
    [212,63.9,221.6,83], // р
    [221.6,64.1,233.1,81.8], // д
    [233.9,64.1,244.1,82.3], // ц
    [244.4,63.9,254,78.2], // е
    [254.4,59.3,262.8,78], // ?
  ]
]

// These are the movements of the revealing brush, in a 10×10 local box.
// Only the unmodified, original vector image is painted on the page.
const pen = {
  А:'M1 9L5 1L9 9M2 6H8', е:'M1 5H9C9 -1 1 -1 1 5S8 10 9 7',
  щ:'M1 1V7H5V1M5 7H8V1M8 7L9 10', ё:'M3 1H7M1 6H9C9 2 1 2 1 6S8 11 9 8',
  в:'M1 9V1Q15 1 2 5Q15 6 1 9', д:'M1 7L3 1H8V7M1 10V7H9V10',
  у:'M1 1L5 7L9 1Q5 10 1 9', б:'M9 1Q1 1 1 6C1 11 9 11 9 6S1 3 1 6',
  л:'M1 9Q3 9 3 1H9V9', о:'M5 1C-1 1 -1 9 5 9S11 1 5 1',
  г:'M1 9V1H9', ',':'M7 1L2 9', ч:'M1 1Q0 7 9 5M9 1V9',
  с:'M9 3C8 0 1 0 1 5S8 10 9 7', т:'M0 1H10M5 1V9',
  н:'M1 1V9M1 5H9M9 1V9', р:'M1 9V1M1 4C1 0 9 0 9 4S1 8 1 4',
  а:'M1 3Q9 -3 9 9M9 4Q1 4 1 7T9 7', к:'M1 1V9M9 1L1 5L9 9',
  з:'M1 2Q9 -1 9 3L5 5Q9 5 9 8T1 8', ы:'M1 1V9Q10 7 1 5M9 1V9',
  ю:'M1 1V9M1 5H4C4 0 9 0 9 5S4 10 4 5', п:'M1 9V1H9V9',
  и:'M1 1V9L9 1V9', ь:'M1 1V9Q17 7 1 5', '-':'M1 5H9',
  м:'M1 9V1L5 9L9 1V9', П:'M1 9V1H9V9', ж:'M1 1L5 5L1 9M5 1V9M9 1L5 5L9 9',
  '.':'M5 1V9', Н:'M1 1V9M1 5H9M9 1V9', '‑':'M1 5H9',
  я:'M9 9V1Q-6 2 9 5M5 5L1 9', ц:'M1 1V7H8V1M8 7H9V10',
  '?':'M1 3C1 0 9 0 9 3S5 4 5 7M5 9V10'
}

const quiet = matchMedia('(prefers-reduced-motion: reduce)')
const waitForMotion = animation => animation.finished.catch(()=>{})

function sectionAnimation(element,frames,timing) {
  const animation=element.animate(frames,timing)
  if (!element.closest('.sec-running')) animation.pause()
  return animation
}

// Each visible glyph consumes one slot. Spaces and line breaks are
// already present in Figma coordinates. Clip the brush so a wide stroke
// cannot expose the following character (especially a short hyphen).
function brushPaths(bounds,text) {
  const chars=Array.from(text.replace(/\s/gu,'').replace(/[‐‑‒–—−]/gu,'-'))
  return bounds.map(([x,y,r,b],i)=>{
    const d=pen[chars[i]] || pen['-']
    return `<svg x="${x}" y="${y}" width="${r-x}" height="${b-y}" viewBox="0 0 10 10"
      preserveAspectRatio="none" overflow="hidden"><path d="${d}" visibility="hidden"/></svg>`
  }).join('')
}

async function drawStrokes(mask) {
  const paths=Array.from(mask.querySelectorAll('path'))
  // Measure the short brush paths once. Avoid normalized dash lengths
  // on compound paths, which restart the dash pattern at each moveto.
  const lengths=paths.map(path=>path.getTotalLength())
  const step=30, sweep=55
  const clock=sectionAnimation(mask,[{opacity:1},{opacity:1}],{
    duration:(paths.length-1)*step+sweep
  })
  let first=0,frame
  function paint(){
    if(!mask.isConnected){clock.cancel();return}
    const time=clock.currentTime || 0
    for(let i=first;i<paths.length && time>=i*step;i++){
      const path=paths[i]
      const progress=Math.min(1,(time-i*step)/sweep)
      if(progress===1){
        // Finish the entire vector inside its own box before moving on.
        path.setAttribute('d','M0 5H10')
        path.setAttribute('stroke-width','11')
        path.removeAttribute('stroke-dasharray')
        first=i+1
      }else{
        path.setAttribute('stroke-dasharray',lengths[i]*progress+' '+(lengths[i]+1))
      }
      path.setAttribute('visibility','visible')
    }
    frame=requestAnimationFrame(paint)
  }
  const section=mask.closest('section')
  function syncPainting(){
    cancelAnimationFrame(frame)
    if(section.classList.contains('sec-running'))frame=requestAnimationFrame(paint)
  }
  const visibility=new MutationObserver(syncPainting)
  visibility.observe(section,{attributes:true,attributeFilter:['class']})
  syncPainting()
  await waitForMotion(clock)
  visibility.disconnect()
  cancelAnimationFrame(frame)
}

async function writeBlog(blog) {
  const title = blog.querySelector('.sec-blog-heading')
  const original = title.querySelector('img')
  if (quiet.matches) return
  await original.decode().catch(()=>{})
  if (!title.isConnected || quiet.matches) return
  const phone = compact.matches
  const [width,height] = phone ? [266,75] : [915,187]
  const strokes = brushPaths(blogBounds[Number(phone)],blogChars)
  title.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
    <mask maskUnits="userSpaceOnUse" id="blog-brush" x="0" y="0" width="${width}" height="${height}">
      <g fill="none" stroke="white" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round">${strokes}</g>
    </mask>
    <image width="${width}" height="${height}" preserveAspectRatio="none" href="${original.src}" mask="url(#blog-brush)"/>
  </svg>`)
  const mask = title.querySelector('svg')
  await drawStrokes(mask)
  mask.remove()
  if (!title.isConnected) return
  blog.classList.remove('sec-blog-pending')
  if (quiet.matches) return
  const pictures = blog.querySelectorAll('.sec-photo,.sec-orb')
  await Promise.all(Array.from(pictures,item=>waitForMotion(
    sectionAnimation(item,[{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'})
  )))
  if (!title.isConnected || quiet.matches) return
  const note = blog.querySelector('.sec-blog-note')
  blog.classList.remove('sec-blog-wait')
  sectionAnimation(note,[{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:400,easing:'ease-out'})
}

// Animate a mask on the original contact SVG. The underlying links and
// their hover transforms stay intact throughout the entrance.
function prepareContacts(section) {
  const title = section.querySelector('.sec-contact-heading')
  const svg = title.ownerSVGElement
  const dots = section.querySelector('.sec-dots')
  const brief = section.querySelector('.sec-contact-brief')
  const note = section.querySelector('.sec-contact-note')
  const links = [...section.querySelectorAll('a')]
  const items = [title,dots,brief,note,...links]
  const current = new Set()
  let finished = false
  let started = false
  let observer

  function finish() {
    if (finished) return
    finished = true
    observer?.disconnect()
    quiet.removeEventListener('change',finish)
    section.removeEventListener('focusin',focus)
    for (const animation of current) animation.cancel()
    links.forEach(link=>link.style.removeProperty('pointer-events'))
    title.removeAttribute('mask')
    svg.querySelector('#contact-brush')?.remove()
    items.forEach(item=>item.classList.remove('sec-await'))
    section.classList.remove('sec-contact-pending')
    section.classList.add('sec-contact-ready')
  }
  function focus(event) {
    if (event.target.matches('a:focus-visible')) finish()
  }
  async function fade(item,duration,delay=0) {
    item.classList.remove('sec-await')
    const animation = sectionAnimation(item,[{opacity:0},{opacity:1}],{
      duration,delay,easing:'ease-out',fill:'backwards'
    })
    current.add(animation)
    if (item.matches('a') && delay) {
      item.style.pointerEvents = 'none'
      animation.onfinish = () => item.style.removeProperty('pointer-events')
    }
    await waitForMotion(animation)
    current.delete(animation)
  }
  async function run() {
    const strokes = brushPaths(contactBounds[Number(compact.matches)],invitation)
    svg.insertAdjacentHTML('beforeend',`<mask id="contact-brush" maskUnits="userSpaceOnUse"
      x="0" y="0" width="${svg.viewBox.baseVal.width}" height="${svg.viewBox.baseVal.height}">
      <g fill="none" stroke="white" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round">${strokes}</g>
    </mask>`)
    const mask = svg.querySelector('#contact-brush')
    title.setAttribute('mask','url(#contact-brush)')
    title.classList.remove('sec-await')
    await drawStrokes(mask)
    if (finished) return
    title.removeAttribute('mask')
    mask.remove()
    dots.classList.remove('sec-await')
    await Promise.all([...dots.children].map((orb,i)=>fade(orb,260,i*58)))
    if (finished) return
    await fade(brief,400)
    if (finished) return
    await Promise.all([...links.map((link,i)=>fade(link,320,i*115)),fade(note,320,460)])
  }
  if (quiet.matches || section.classList.contains('sec-contact-ready')) {
    finish()
    return finish
  }
  section.classList.add('sec-contact-pending')
  items.forEach(item=>item.classList.add('sec-await'))
  section.addEventListener('focusin',focus)
  quiet.addEventListener('change',finish)
  observer = new IntersectionObserver(entries=>{
    if (finished || !entries.some(entry=>entry.isIntersecting)) return
    started = true
    observer.disconnect()
    run().finally(finish)
  })
  observer.observe(section)
  return () => {
    finish()
    // Crossing the mobile breakpoint before the section enters should
    // preserve its first entrance on the new layout.
    if (!started) section.classList.remove('sec-contact-ready')
  }
}

export function mountSections() {
  let clearContacts
  let blogStarted = false
  let nextServiceStart = 0
  const observer = new IntersectionObserver(entries => {
    for (const {target,intersectionRatio} of entries) {
      const isIntersecting = intersectionRatio >= .0001
      target.classList.toggle('sec-running',isIntersecting)
      if (target.id!=='blog' && target.id!=='contacts') continue
      for(const animation of target.getAnimations({subtree:true})) {
        if (animation.animationName || animation.transitionProperty || animation.effect?.target?.classList.contains('paint-drop') || animation.playState==='finished') continue
        if(isIntersecting && animation.playState==='paused') animation.play()
        if(!isIntersecting && animation.playState==='running') animation.pause()
      }
    }
  },{threshold:.0001})
  const nodes = sections.map(id=>document.getElementById(id))
  const edges=new ResizeObserver(entries=>{
    for(const {target} of entries)fitBand(target.firstElementChild)
  })
  for(const node of nodes){
    const band=document.createElement('div')
    band.className='sec-band'+(node.id==='contacts'?' sec-band-last':'')
    node.before(band)
    band.append(node)
    edges.observe(band)
  }
  const blog = nodes[1]
  const startBlog = new IntersectionObserver(entries=>{
    if (blogStarted || !entries.some(entry=>entry.isIntersecting)) return
    blogStarted = true
    startBlog.disconnect()
    writeBlog(blog).finally(()=>blog.classList.remove('sec-blog-pending','sec-blog-wait'))
  })
  const shownRows = new Set()
  const reveal = new IntersectionObserver(entries=>{
    const incoming = entries.filter(entry=>entry.isIntersecting && entry.target.isConnected)
      .sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)
    const now = performance.now()
    for (const {target} of incoming) {
      reveal.unobserve(target)
      if (target.classList.contains('sec-digit')) {
        nodes[3].classList.add('sec-turn')
      } else {
        const row = target.dataset.trigger
        shownRows.add(row)
        // Keep adjacent starts distinct even when a fast scroll fires several callbacks.
        const delay = Math.max(0,nextServiceStart-now)
        nextServiceStart = now + delay + 550
        for (const item of nodes[2].querySelectorAll('[data-row="'+row+'"]')) {
          item.style.setProperty('--delay',delay+'ms')
          item.classList.add('sec-show')
        }
      }
    }
  },{rootMargin:`0px 0px -${Math.round(innerHeight*.12)}px 0px`})
  // Read geometry on layout changes only. Scroll position alone determines
  // the offset, including on reverse scroll and after history restoration.
  const about = nodes[0]
  const nativeDrop = CSS.supports('animation-timeline:scroll(root block)') &&
    CSS.supports('animation-range:0px 100px')
  const phoneSpeed=1.55
  let drop, landing, distance, lastOffset
  function moveDrop() {
    // At 1:1, the page scroll cancels the translation on screen. On a
    // phone the extra unit of travel makes the sign visibly descend.
    const speed = compact.matches ? phoneSpeed : 1
    const offset = quiet.matches ? 0 : Math.min(distance, Math.max(0, (landing-scrollY)*speed))
    if (offset === lastOffset) return
    drop.style.translate = offset ? '0 '+(-offset)+'px' : 'none'
    lastOffset = offset
  }
  function measureDrop() {
    const rect = about.getBoundingClientRect()
    distance = rect.height
    // Use the stable height of the phone hero. Safari's toolbar can resize
    // the visual viewport multiple times during a single gesture.
    const height = compact.matches && hero ? hero.offsetHeight : innerHeight
    landing = rect.top + scrollY + distance*.56 - height*.78
    if (compact.matches && nativeDrop) {
      drop.style.setProperty('--drop-start', (landing-distance/phoneSpeed)+'px')
      drop.style.setProperty('--drop-end', landing+'px')
      drop.style.setProperty('--drop-y', -distance+'px')
      return
    }
    moveDrop()
  }
  const layout = new ResizeObserver(measureDrop)
  layout.observe(about)
  const hero = document.getElementById('hero')
  if (hero) layout.observe(hero)
  addEventListener('resize',()=>{ if(!compact.matches) measureDrop() })
  addEventListener('pageshow',measureDrop)
  quiet.addEventListener('change',measureDrop)
  function followDrop(){
    if (!quiet.matches && (lastOffset || scrollY < landing)) moveDrop()
  }

  // Withhold the actual raster URLs until both the intro and the proximity
  // check have completed. Browser-native lazy loading alone fetches too early.
  const warmup = new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries) {
      if(!isIntersecting) continue
      warmup.unobserve(target)
      for(const image of target.querySelectorAll('img[data-source]')) {
        image.loading='eager'
        const source=image.dataset.source
        if(source.endsWith('88357431133cb73b.png')){
          const base=source.slice(0,-4)
          image.sizes='(max-width:559px) 88vw, (max-width:1024px) and (orientation:portrait) min(88vw,560px), min(46vw,887px)'
          image.srcset=base+'900.webp 900w, '+base+'1800.webp 1800w, '+source+' 2316w'
          image.src=base+'900.webp'
        }else image.src=source.replace(/(0e0feefb96a27e28|471748dbc29111f3|caa927f1ac916905|f5093acb5e379f33)\.png$/,'$1.webp')
        image.removeAttribute('data-source')
      }
      fitBand(target)
    }
  },{rootMargin:'680px 0px'})
  function observeImages() {
    for(const section of nodes.slice(0,4)) warmup.observe(section)
  }
  let intro = document.querySelector('.intro-cover')
  if(intro) {
    const removal = new MutationObserver(()=>{
      if(intro.isConnected) return
      removal.disconnect()
      intro = null
      observeImages()
    })
    removal.observe(intro.parentNode,{childList:true})
  }
  let renderedMobile
  const render = () => {
    if(renderedMobile === compact.matches) return
    renderedMobile = compact.matches
    reveal.disconnect()
    if(nodes[3].classList.contains('sec-turn')) nodes[3].classList.add('sec-settled')
    nodes[3].classList.remove('sec-turn')
    clearContacts?.()
    warmup.disconnect()
    nodes.forEach(draw)
    nodes.forEach(fitBand)
    drop = about.querySelector('.sec-drop')
    lastOffset = undefined
    removeEventListener('scroll',followDrop)
    if (!compact.matches || !nativeDrop) addEventListener('scroll',followDrop,{passive:true})
    measureDrop()
    if(!intro?.isConnected) observeImages()
    clearContacts = prepareContacts(nodes[4])
    if (!blogStarted && !quiet.matches) {
      blog.classList.add('sec-blog-pending','sec-blog-wait')
      startBlog.observe(blog)
    } else blog.classList.remove('sec-blog-pending','sec-blog-wait')
    prepareMotion(nodes[2],nodes[3],reveal,shownRows)
  }
  render()
  nodes.forEach(section=>observer.observe(section))
  compact.addEventListener('change',render)
}
