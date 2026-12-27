// Independent Figma layers in source order. Coordinates use the unscaled frame.
const frames = [
  { width: 1200, height: 1165, background: "white", layers: [
    ["169:2732", "0e0feefb96a27e28.png", 234.0, -234.0, 1166.0, 1634.0, -90, ""],
    ["169:2733", "da0960f8374cdd91.svg", 73.6, 179.1965, 1190.0, 615.0, 43.55, "sec-crop-base"],
    ["169:2734", "992908b277656ac5.svg", 446.0, 48.0, 309.0, 269.0, 0.0, ""],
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
    ["208:329", "6c81a2090b4ea08d.svg", 96.0, 20.0, 128.0, 111.0, 0.0, ""],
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
    ["206:184", "014974170bf941d6.svg", 30.0, 164.0, 915.0, 187.0, 0.0, ""],
    ["169:2761", "914722464be4b93f.png", 70.0, 133.0, 115.0, 49.0, 0.0, "sec-photo"],
    ["169:2762", "6cc14d9206686e79.png", 565.0, 139.0, 116.0, 49.0, 0.0, "sec-photo"],
    ["169:2763", "4faa4dca001cfd96.png", 55.0, 331.0, 116.0, 48.0, 0.0, "sec-photo"],
    ["169:2764", "01d390cf12475cab.png", 355.0, 268.0, 116.0, 48.0, 0.0, "sec-photo"],
    ["169:2765", "cad08e5a05524c23.png", 924.0, 139.0, 114.0, 49.0, 0.0, "sec-trim sec-photo"],
    ["169:2766", "eca6bb1a5f434c17.png", 760.0, 265.0, 115.0, 49.0, 0.0, "sec-photo"],
    ["169:2767", "b0208ef4e22651e7.svg", 163.0, 372.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2768", "1ada95082b05ad65.svg", 146.0, 355.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2769", "4cedc17a47b0da6b.svg", 453.0, 292.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2770", "1ada95082b05ad65.svg", 163.0, 114.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2771", "3d25d322d75539a8.svg", -127.0, -137.0, 56.444, 56.444, 0.0, "sec-orb"],
    ["169:2772", "1ada95082b05ad65.svg", 663.0, 129.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["186:772", "1ada95082b05ad65.svg", 471.0, 316.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2773", "1ada95082b05ad65.svg", 1038.0, 107.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2774", "eb0ae7acb46df157.svg", 857.0, 296.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["169:2775", "4cedc17a47b0da6b.svg", 1018.0, 116.0, 35.0, 35.0, 0.0, "sec-orb"],
    ["207:257", "67ff441f3d329b33.svg", 601.0, 474.0, 419.0, 132.0, 0.0, ""],
  ] },
  { width: 320, height: 332, background: "#281ce3", layers: [
    ["208:519", "", 0.0, 0.0, 320.0, 486.0, 0.0, "sec-blue"],
    ["208:520", "e00f25b69e95728a.svg", -36.6345, 56.3035, 395.0, 224.0, 45.09, "sec-crop-base"],
    ["206:183", "6f7c3c5e805568f8.svg", 20.0, 64.0, 266.0, 75.0, 0.0, ""],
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
    ["208:541", "9a1998a1bb745610.svg", 160.0, 206.0, 126.0, 106.0, 0.0, ""],
  ] },
  { width: 1200, height: 1302, background: "white", layers: [
    ["169:2881", "f5093acb5e379f33.png", 0.0, -1.0, 1201.0, 1707.0, 0.0, ""],
    ["169:2882", "471748dbc29111f3.png", -233.999, 0.0035, 641.0, 640.0, 6.8, "sec-people"],
    ["169:2883", "1743a903c40ff570.svg", -77.36, 448.7755, 1393.762, 406.182, -47.65, ""],
    ["169:2884", "1011bb0dbca40b27.svg", 72.0, 72.0, 1056.829, 357.195, 0.0, ""],
    ["169:2901", "c6d56d0a7d720025.svg", 175.0, 77.0, 326.0, 95.0, 0.0, ""],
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
    ["208:331", "d2599532787d17b7.svg", 69.0, 20.0, 182.071, 137.952, 0.0, ""],
    ["208:332", "e9d8dd259b044c7e.svg", 38.0, 89.0, 244.205, 111.315, 0.0, ""],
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
    ["210:774", "", 160.0, 618.0, 140.0, 27.0, 0.0, "sec-pink"],
    ["210:775", "", 160.0, 645.0, 75.0, 27.0, 0.0, "sec-pink"],
    ["210:776", "1d570ca60ac397ac.svg", 163.0, 621.0, 131.0, 45.0, 0.0, ""],
    ["210:773", "d00d60ea6db73023.svg", 20.0, 618.0, 122.0, 54.0, 0.0, ""],
    ["207:198", "64c6bb6657dadca3.svg", 160.0, 687.0, 109.0, 58.0, 0.0, ""],
    ["210:1188", "f9713dcb44b98c9f.svg", 148.0, 10.0, 146.0, 42.0, 0.0, ""],
  ] },
  { width: 1200, height: 700, background: "black", layers: [
    ["169:2857", "caa927f1ac916905.png", 0.0, -204.0, 1200.0, 1600.0, 0.0, "sec-lighten sec-faint"],
    ["169:2858", "0eb34560e9f8a929.svg", -0.003, 154.999, 1200.0, 390.0, -5.41, "sec-crop-top"],
    ["169:2859", "225da7b572ce59fc.svg", 243.0, 0.0, 714.0, 357.0, 0.0, ""],
    ["169:2860", "a8d2b3ff444097f0.svg", 157.0, 410.0, 127.0, 260.0, 0.0, "sec-digit"],
    ["169:2861", "23b2db482021aed8.svg", 400.0, 410.0, 137.0, 260.0, 0.0, "sec-digit"],
    ["169:2862", "48e06560424c92aa.svg", 653.0, 411.0, 137.0, 259.0, 0.0, "sec-digit"],
    ["169:2863", "b92e4a690e60385a.svg", 906.0, 411.0, 137.0, 259.0, 0.0, "sec-digit"],
    ["169:2874", "68382e6b23319b7d.svg", 815.0, 42.0, 221.0, 72.0, 0.0, "sec-crop-top"],
    ["208:277", "d86a4b90211a196d.svg", 111.0, 491.0, 220.0, 99.0, 0.0, ""],
    ["208:280", "892c70facae82b56.svg", 393.0, 507.0, 151.0, 66.0, 0.0, ""],
    ["208:285", "c070174b07d19bcf.svg", 646.0, 491.0, 151.0, 99.0, 0.0, ""],
    ["208:288", "33b43690e5857a20.svg", 863.0, 507.0, 224.0, 66.0, 0.0, ""],
  ] },
  { width: 320, height: 512, background: "#121212", layers: [
    ["210:869", "caa927f1ac916905.png", -33.0, 0.0, 384.0, 512.0, 0.0, "sec-lighten sec-faint"],
    ["210:870", "e4431f10b5b904ae.svg", 12.0, 20.0, 295.0, 147.0, 0.0, ""],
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
const compact = matchMedia('(max-width: 639px)')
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
  const dots = mobile ? [41,43,44,46,45,42] : [14,15,17,16,18,19,'15_2',20]
  const buttons = mobile ? [133,134,135,136] : [117,116,115,118]
  const areas = mobile ? [[20,191,86,27],[121,191,100,27],[20,233,106,27],[141,233,60,27],[20,273,130,24]]
                       : [[30,325,219,67],[279,325,254,67],[563,325,269,67],[862,325,155,67],[30,414,264,40]]
  const [width,height] = mobile ? [320,338] : [1200,522]
  return `<svg viewBox="0 0 ${width} ${height}" fill="none" aria-hidden="true">
    ${layer(mobile ? 'Rectangle 23' : 'Rectangle 22')}
    ${mobile ? layer(invitation)+layer('(contacts)') : layer('(contacts)')+layer(invitation)}
    ${layer(brief)}${layer(note)}</svg>` +
    links.map(([label,href],i) => {
      const [x,y,w,h] = areas[i]
      const name = i < 4 ? 'Group '+buttons[i] : label
      return `<a href="${href}" aria-label="${label}" style="${position(x,y,w,h,width,height)}">
        <svg aria-hidden="true" viewBox="${x} ${y} ${w} ${h}" fill="none">${layer(name)}</svg>
      </a>`
    }).join('') +
    `<svg class="sec-dots" viewBox="0 0 ${width} ${height}" fill="none" aria-hidden="true">
      ${dots.map(n => layer('Ellipse '+n,'sec-orb')).join('')}
    </svg>`
}

function position(x,y,w,h,width,height) {
  return `left:${100*x/width}%;top:${100*y/height}%;width:${100*w/width}%;height:${100*h/height}%`
}

function draw(section,i) {
  const mobile = compact.matches
  const {width,height,background,layers} = frames[2*i+Number(mobile)] || {
    width: mobile ? 320 : 1200, height: mobile ? 338 : 522, background:'#ff609f'
  }
  section.classList.add('sec-art')
  section.style.aspectRatio = width + '/' + height
  section.style.background = background
  section.innerHTML = `<div class="sec-copy">${copies[i]}</div>` + (layers ?
    layers.map(([node,file,x,y,w,h,angle,cls],j) => {
      const style = position(x,y,w,h,width,height) + `;rotate:${angle}deg;--phase:${-j*.57}s`
      const content = file ? `<img alt="" src="${assets}${file}" loading="lazy" decoding="async" draggable="false">` : ''
      return `<div aria-hidden="true" class="sec-item ${cls}" data-layer="${node}" style="${style}">${content}</div>`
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
  ['169:2884','169:2901','207:185','208:331','208:332','210:751','210:1188'],
  ['207:260','207:263','210:756','207:188','210:760','207:194'],
  ['207:265','208:267','210:763','207:195','210:766','207:196'],
  ['208:270','208:273','207:197','210:774','210:775','210:776','210:773','207:198']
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

export function mountSections() {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('sec-running',entry.isIntersecting)
  })
  const nodes = sections.map(id=>document.getElementById(id))
  const shownRows = new Set()
  const reveal = new IntersectionObserver(entries=>{
    const incoming = entries.filter(entry=>entry.isIntersecting && entry.target.isConnected)
      .sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)
    let delay=0
    for (const {target} of incoming) {
      reveal.unobserve(target)
      if (target.classList.contains('sec-digit')) {
        nodes[3].classList.add('sec-turn')
      } else {
        const row = target.dataset.trigger
        shownRows.add(row)
        for (const item of nodes[2].querySelectorAll('[data-row="'+row+'"]')) {
          item.style.setProperty('--delay',delay+'ms')
          item.classList.add('sec-show')
        }
        delay+=230
      }
    }
  },{rootMargin:`0px 0px -${Math.round(innerHeight*.12)}px 0px`})
  let renderedMobile
  const render = () => {
    if(renderedMobile === compact.matches) return
    renderedMobile = compact.matches
    reveal.disconnect()
    if(nodes[3].classList.contains('sec-turn')) nodes[3].classList.add('sec-settled')
    nodes[3].classList.remove('sec-turn')
    nodes.forEach(draw)
    prepareMotion(nodes[2],nodes[3],reveal,shownRows)
  }
  render()
  nodes.forEach(section=>observer.observe(section))
  compact.addEventListener('change',render)
  function fall() {
    const rect = nodes[0].getBoundingClientRect()
    const offset = Math.max(0,rect.top + rect.height*.56 - innerHeight*.78)
    nodes[0].style.setProperty('--drop',-Math.min(rect.height,offset)+'px')
  }
  addEventListener('scroll',fall,{passive:true})
  addEventListener('resize',fall)
  fall()
}
