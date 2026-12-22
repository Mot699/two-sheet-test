'use strict'
const el = id => document.getElementById(id)
for (const [i, numbers] of [[8,1],[2,7],[6,3],[4,5]].entries()) {
  const face = document.createElement('section')
  for (const n of numbers) {
    const panel = document.createElement('article')
    const labels = [
      ['strong','↑   TOP   ↑'],
      ['span',(i < 2 ? 'OUTER' : 'INNER') + '   /   ' + (i % 2 ? 'BACK' : 'FRONT')],
      ['b',n],
      ['span',['','Front cover','Left of 3','Right of 2','Center left','Center right','Left of 7','Right of 6','Back cover'][n]],
      ['span','Fold on the dashed line']
    ]
    for (const [tag, value] of labels) {
      const item = document.createElement(tag)
      item.textContent = value
      panel.append(item)
    }
    face.append(panel)
  }
  el('sheets').append(face)
}
function paper() {
  const a4 = el('size').value === 'A4'
  el('paper').textContent = '@page {size: ' + (a4 ? 'A4' : 'letter') + ' landscape; margin:0}'
  el('sheets').style.setProperty('--height',a4 ? '209mm' : '8.46in')
}
paper()
el('size').onchange = paper
el('print').disabled = false
el('print').onclick = () => window.print()
const tips = [
  el('advice').textContent,
  'Switch the duplex edge. For a manual tray, test a different refeed orientation on just the outer sheet first.',
  'This layout already includes two panels per face. Choose one page per side and turn off booklet mode.',
  'Check each pair before nesting. Outer front 8 and 1, back 2 and 7. Inner front 6 and 3, back 4 and 5. Put the fold with 4 and 5 in the middle.',
  'Match the selected paper size and landscape orientation. Save as a PDF with no extra margins first. Check for four pages, then use Fit when printing that PDF.',
  'Your test has the expected order and orientation. Keep the settings and verify one signature of your actual book separately.'
]
el('result').onchange = () => { el('advice').textContent = tips[el('result').selectedIndex] }
