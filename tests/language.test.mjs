import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const bytes = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
const source = bytes('static/locale.js')
const picks = JSON.parse(bytes('curation.json'))

function visit({preferred = ['en-US'], saved, link = '', blocked = false} = {}) {
  const store = new Map([['bird.locale.v1', saved]])
  const events = []
  const root = {}
  const label = {nodeValue:'  反馈意见 ',isConnected:true}
  const player = {nodeValue:'使用',isConnected:true}
  let chrome = [label]
  const context = {
    document: {
      documentElement:root,
      createTreeWalker: () => ({nextNode: () => chrome.shift()}),
      querySelectorAll: () => []
    },
    NodeFilter: {SHOW_TEXT:4},
    URL,
    CustomEvent: class {constructor(name, options){this.name=name;this.value=options.detail}},
    dispatchEvent: event => events.push([event.name, event.value]),
    requestAnimationFrame: callback => callback(),
    navigator:{languages:preferred},
    localStorage:{
      getItem(key){if(blocked) throw Error('Disabled');return store.get(key)},
      setItem(key, value){if(blocked) throw Error('Disabled');store.set(key,value)}
    },
    location:{href:'https://bird.test/'+link},
    history:{replaceState(_, __, url){context.location.href=url.href}}
  }
  context.window = context.parent = context
  runInNewContext(source, context)
  chrome = [player]
  return {store, events, root, label, player, lang:context.BirdLang, location:context.location}
}

test('first supported browser language, saved preference and shared link', () => {
  assert.equal(visit({preferred:['ko','zh-Hant','en']}).root.lang, 'zh-CN')
  assert.equal(visit({preferred:['fr','ja']}).root.lang, 'en')
  assert.equal(visit({saved:'zh'}).lang.current, 'zh')
  const state = visit({saved:'zh',link:'?lang=en&start=1#album'})
  assert.equal(state.root.lang, 'en')
  assert.equal(state.label.nodeValue, '  Feedback ')
  assert.equal(state.store.get('bird.locale.v1'), 'zh')
  state.lang.change('zh')
  assert.equal(state.label.nodeValue, '  反馈意见 ')
  assert.equal(state.location.href, 'https://bird.test/?lang=zh&start=1#album')
  state.lang.change('en')
  state.lang.change('en')
  assert.equal(state.store.get('bird.locale.v1'), 'en')
  assert.deepEqual(state.events, [['birdlanguage','zh'],['birdlanguage','en']])
  assert.equal(state.player.nodeValue, '使用')
})

test('language changes work with browser storage disabled', () => {
  const {lang, root} = visit({blocked:true})
  lang.change('zh')
  assert.equal(root.lang, 'zh-CN')
  lang.change('en')
  assert.equal(lang.tr('使用'), 'Use')
  assert.equal(lang.tr('toString'), 'toString')
})

test('localize each species while preserving all published titles', () => {
  const {lang} = visit()
  assert.equal(picks.length,29)
  for (const record of picks) {
    const original = {...record,official:true}
    const english = lang.print(original)
    assert.equal(english.title, record.title)
    assert.doesNotMatch(english.subject, /\p{Script=Han}/u, record.key)
    assert.equal(original.title,record.title)
    assert.equal(original.subject,record.subject)
    lang.change('zh')
    assert.equal(lang.print(original), original)
    lang.change('en')
  }
  assert.equal(lang.subject('欧亚雕鸮与银喉长尾山雀'), 'Eurasian Eagle-Owl and Long-tailed Tit')
})

test('leave original writing alone even when it resembles interface copy', () => {
  const {lang} = visit()
  for(const title of ['欧亚雕鸮','使用','你先说','观鸟模拟器','<img src=x>','__proto__']) {
    const record={title,author:'使用',subject:'欧亚雕鸮',note:'拍得真好'}
    const display=lang.print(record)
    assert.equal(display.title, title)
    assert.equal(display.author, record.author)
    assert.equal(display.note, record.note)
    assert.equal(display.subject, 'Eurasian Eagle-Owl')
  }
})
