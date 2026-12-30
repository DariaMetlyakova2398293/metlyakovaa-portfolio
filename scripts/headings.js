// Run with node scripts/headings.js after editing the four approved masters.
// Keep every master intact, including the original misspelling in its filename.
import {readFileSync,writeFileSync} from 'node:fs'

const master=name=>readFileSync('new-headings/'+name+'.svg','utf8')
const write=(name,svg)=>writeFileSync('src/section-assets/heading-'+name+'.svg',svg)
const paths=svg=>svg.match(/<path\b[^>]+\/>/g)
const about=master('Обо мне')
write('about',about)
write('process',master('Как мы работаем').replaceAll('fill="black"','fill="white"'))
write('cases',master('Кейсы').replaceAll('fill="black"','fill="white"'))

const service=paths(master('Чем я могу быть полеза_'))
// Author-approved correction. Align the н from «Обо мне» to the x-height
// and baseline of п. Use one п advance before shifting the existing а?.
const scale=(221.117-88.2866)/(223.04-89.0548)
const letter=paths(about)[4]
const corrected=[
  ...service.slice(0,17),
  `<g transform="translate(622.66 88.2866) scale(${scale}) translate(-148.82 -89.0548)">${letter}</g>`,
  `<g transform="translate(35.5 0)">${service.slice(17).join('')}</g>`
]
function line(name,viewBox,glyphs){
  write(name,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">\n${glyphs.join('\n')}\n</svg>\n`)
}
line('services','0 0 711.5 295',corrected)
// The mobile master has a line break after «могу». Separate whole paths
// rather than cropping a single-line rendering or changing the font.
line('services-top','0 17.25 298.1 277.75',corrected.slice(0,8))
line('services-bottom','311.5 0 400 224.1',corrected.slice(8))
