import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'framer-motion'
import RAW from './library.json'

const LIB = RAW.map((i) => ({ ...i, tg: i.tags.map((t) => { const p = t.split('|'); return { c: p[0], s: p[1] } }) }))
const SECS = [
  ['all', 'الكل'], ['fav', 'المفضلة'], ['hymns', 'الألحان والترانيم'], ['sermons', 'العظات'],
  ['liturgies', 'القداسات'], ['saints', 'أفلام القديسين'], ['bible', 'الكتاب المقدس'],
]
const STATS = [['hymns', 'ألحان وترانيم'], ['sermons', 'عظات'], ['liturgies', 'قداسات'], ['saints', 'أفلام قديسين'], ['bible', 'الكتاب المقدس']]
const SPEEDS = [1, 1.25, 1.5, 0.75]
const SL = [0, 15, 30, 60]
const norm = (s) => String(s).toLowerCase().replace(/[\u064b-\u065f\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
const count = (s) => LIB.filter((i) => i.tg.some((t) => t.c === s)).length
const byId = (id) => LIB.find((i) => i.id === id)
const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); let m = Math.floor(s / 60); const h = Math.floor(m / 60); m = m % 60; const ss = ('0' + (s % 60)).slice(-2); return h ? h + ':' + ('0' + m).slice(-2) + ':' + ss : m + ':' + ss }
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)) } catch (e) { return null } }

const Icon = ({ d, size = 22 }) => <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={d} /></svg>
const P = {
  play: 'M8 5v14l11-7z', pause: 'M6 5h4v14H6zm8 0h4v14h-4z',
  prev: 'M6 6h2v12H6zm3.5 6L18 18V6z', next: 'M16 6h2v12h-2zM6 18l8.5-6L6 6z',
  rep: 'M7 7h10v3l4-4-4-4v3H5v6h2zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2z',
  shuf: 'M17 3l4 4-4 4V8h-2.6l-3.1 4.4L8.7 8.9A5 5 0 0 0 4.6 7H3V5h1.6a7 7 0 0 1 5.7 3L12 10.4 13.3 8.6A5 5 0 0 1 14.4 6H17zM3 17h1.6a7 7 0 0 0 5.7-3l.6-.8 1.5 2-.1.2A5 5 0 0 1 4.6 19H3zm14-2.5V12l4 4-4 4v-3h-2.6a7 7 0 0 1-5.7-3l1.5-2A5 5 0 0 0 14.4 15z',
}

function Hero() {
  const reduce = useReducedMotion()
  const dots = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ x: (i * 37) % 100, d: 6 + (i % 5) * 2, s: 2 + (i % 3) * 2, t: i * 0.7 })), [])
  return (
    <header className="hero">
      <div className="glow g1" /><div className="glow g2" />
      {!reduce && dots.map((d, i) => (
        <motion.span key={i} className="dot" style={{ left: d.x + '%', width: d.s, height: d.s }}
          initial={{ y: 260, opacity: 0 }} animate={{ y: -40, opacity: [0, 0.8, 0] }}
          transition={{ duration: d.d, delay: d.t, repeat: Infinity, ease: 'linear' }} />
      ))}
      <motion.svg className="cross" viewBox="0 0 100 100" aria-hidden="true"
        initial={{ scale: 0, rotate: -90, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 12 }}>
        <motion.path d="M42 8h16v34h34v16H58v34H42V58H8V42h34z" fill="#d9b45a"
          animate={reduce ? {} : { y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.svg>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}>
        مكتبة الصوتيات القبطية الأرثوذكسية
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
        ألحان وترانيم، عظات، قداسات، أفلام قديسين، والكتاب المقدس مسموع، كله في مكان واحد. اضغط تشغيل وكمّل سماع من غير ما تختار كل مرة.
      </motion.p>
      <motion.p className="by" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        تم عمل المكتبة بواسطة مينا عادل
      </motion.p>
      <div className="stats">
        {STATS.map((s, i) => (
          <motion.span className="stat" key={s[0]} initial={{ opacity: 0, y: 14, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.09, type: 'spring', stiffness: 200, damping: 16 }}>
            <b>{count(s[0])}</b> {s[1]}
          </motion.span>
        ))}
      </div>
    </header>
  )
}


function Intro({ onDone }) {
  const reduce = useReducedMotion()
  useEffect(() => { const t = setTimeout(onDone, 9000); return () => clearTimeout(t) }, [onDone])
  const words = ['ألحان وترانيم', 'عظات', 'قداسات', 'أفلام قديسين', 'الكتاب المقدس']
  const rays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: 0.6 }}>
      <div className="glow g1" /><div className="glow g2" />
      <div className="intro-in">
        <div className="intro-cross">
          {!reduce && rays.map((a) => (
            <motion.span key={a} className="ray" style={{ rotate: a }} initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: [0, 0.7, 0.25] }} transition={{ delay: 0.9 + a / 600, duration: 1.2 }} />
          ))}
          <svg viewBox="0 0 100 100" width="110" height="110" aria-hidden="true">
            <motion.path d="M42 8h16v34h34v16H58v34H42V58H8V42h34z" fill="none" stroke="#d9b45a" strokeWidth="2.5" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
            <motion.path d="M42 8h16v34h34v16H58v34H42V58H8V42h34z" fill="#d9b45a"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }} />
          </svg>
        </div>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }}>مكتبة الصوتيات القبطية الأرثوذكسية</motion.h1>
        <div className="intro-words">
          {words.map((w, i) => (
            <motion.span key={w} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.1 + i * 0.25 }}>{w}</motion.span>
          ))}
        </div>
        <motion.button className="intro-btn" type="button" onClick={onDone} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.4 }} whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.04 }}>
          ادخل المكتبة
        </motion.button>
        <motion.p className="intro-by" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.8 }}>تم عمل المكتبة بواسطة مينا عادل</motion.p>
      </div>
      <button className="intro-skip" type="button" onClick={onDone}>تخطي</button>
    </motion.div>
  )
}

function Eq({ on }) {
  return <span className="eq" aria-hidden="true">{[0, 1, 2].map((i) => (
    <motion.i key={i} animate={on ? { height: [4, 16, 6, 14, 4] } : { height: 4 }} transition={on ? { duration: 0.9, repeat: Infinity, delay: i * 0.18 } : { duration: 0.2 }} />
  ))}</span>
}

function Card({ it, k, section, isCur, playing, isFav, onPlay, onFav }) {
  const tags = it.tg.filter((t) => section === 'all' || section === 'fav' || t.c === section).map((t) => t.s).join('، ')
  return (
    <motion.li layout="position" className={'card' + (isCur ? ' playing' : '')} data-id={it.id}
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: Math.min(k, 10) * 0.03, type: 'spring', stiffness: 260, damping: 26 }}
      whileHover={{ y: -2 }}>
      <motion.button className="play" type="button" aria-label="تشغيل" onClick={onPlay} whileTap={{ scale: 0.88 }} whileHover={{ scale: 1.07 }}>
        <Icon d={isCur && playing ? P.pause : P.play} size={20} />
      </motion.button>
      <div className="info" onClick={onPlay}>
        <div className="t">{it.title}</div>
        <div className="m">{it.channel}{tags ? ' · ' + tags : ''}{isCur && <Eq on={playing} />}</div>
      </div>
      <motion.button className="fav" type="button" aria-label="مفضلة" aria-pressed={isFav} onClick={(e) => { e.stopPropagation(); onFav() }} whileTap={{ scale: 1.5 }}>
        {isFav ? '★' : '☆'}
      </motion.button>
    </motion.li>
  )
}

function Chips({ items, value, onPick, id }) {
  const box = useRef(null)
  useEffect(() => {
    const b = box.current && box.current.querySelector('[aria-pressed=true]')
    if (b && b.scrollIntoView) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [value])
  return (
    <LayoutGroup id={id}>
      <div className="chips" role="group" ref={box}>
        {items.map(([k, label, n]) => (
          <button key={k} className="chip" type="button" aria-pressed={value === k} onClick={() => onPick(k)}>
            {value === k && <motion.span layoutId={'bg-' + id} className="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="chip-t">{label}<small>{n}</small></span>
          </button>
        ))}
      </div>
    </LayoutGroup>
  )
}

export default function App() {
  const [favs, setFavs] = useState(() => store('fav.v1') || [])
  const [section, setSection] = useState('all')
  const [speaker, setSpeaker] = useState('الكل')
  const [query, setQuery] = useState('')
  const [curId, setCurId] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(0)
  const [speedI, setSpeedI] = useState(0)
  const [sli, setSli] = useState(0)
  const [big, setBig] = useState(false)
  const [cur, setCur] = useState(0)
  const [dur, setDur] = useState(0)
  const [toastMsg, setToastMsg] = useState('')
  const [started, setStarted] = useState(false)
  const [intro, setIntro] = useState(() => { try { return !sessionStorage.getItem('intro.seen') } catch (e) { return true } })
  const closeIntro = React.useCallback(() => { try { sessionStorage.setItem('intro.seen', '1') } catch (e) { /* ignore */ } setIntro(false) }, [])

  const R = useRef({ queue: [], qi: -1, player: null, ready: false, pending: null, seeking: false, fails: 0, sleepAt: 0 })
  const api = useRef({})
  const toastT = useRef(0)
  const toast = (m) => { setToastMsg(m); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToastMsg(''), 3200) }

  const filtered = useMemo(() => {
    const n = norm(query.trim())
    return LIB.filter((i) => {
      if (section === 'fav') { if (!favs.includes(i.id)) return false }
      else if (section !== 'all') { if (!i.tg.some((t) => t.c === section && (speaker === 'الكل' || t.s === speaker))) return false }
      return !n || norm(i.title + ' ' + i.channel + ' ' + i.tg.map((t) => t.s).join(' ')).includes(n)
    })
  }, [query, section, speaker, favs])

  const subNames = useMemo(() => {
    if (section === 'all' || section === 'fav') return []
    const names = ['الكل']
    LIB.forEach((i) => i.tg.forEach((t) => { if (t.c === section && !names.includes(t.s)) names.push(t.s) }))
    return names.map((n) => [n, n, n === 'الكل' ? count(section) : LIB.filter((i) => i.tg.some((t) => t.c === section && t.s === n)).length])
  }, [section])

  // ---- player logic (kept in a ref-held api so YouTube/MediaSession callbacks always see fresh state)
  api.current.load = (id) => {
    const r = R.current
    setCurId(id); setStarted(true); store('last.v1', id)
    if (!r.ready) { r.pending = id; return }
    r.pending = null
    r.player.loadVideoById(id); r.player.setPlaybackRate(SPEEDS[api.current.speedI])
    api.current.mediaSession(byId(id))
  }
  api.current.startQueue = (items, k) => { R.current.queue = items.map((i) => i.id); R.current.qi = k; api.current.load(R.current.queue[k]) }
  api.current.step = (d, auto) => {
    const r = R.current
    if (!r.queue.length) return
    if (auto && api.current.repeat === 2) { r.player.seekTo(0); r.player.playVideo(); return }
    let n
    if (api.current.shuffle && r.queue.length > 1) { do { n = Math.floor(Math.random() * r.queue.length) } while (n === r.qi) } else n = r.qi + d
    if (n >= r.queue.length) { if (api.current.repeat === 1 || !auto) n = 0; else { setPlaying(false); return } }
    if (n < 0) n = r.queue.length - 1
    r.qi = n; api.current.load(r.queue[n])
  }
  api.current.speedI = speedI; api.current.shuffle = shuffle; api.current.repeat = repeat; api.current.playing = playing

  api.current.msPos = () => {
    try {
      const p = R.current.player; const d = p.getDuration() || 0
      if (navigator.mediaSession && navigator.mediaSession.setPositionState && d > 0)
        navigator.mediaSession.setPositionState({ duration: d, position: Math.min(p.getCurrentTime() || 0, d), playbackRate: SPEEDS[api.current.speedI] })
    } catch (e) { /* ignore */ }
  }
  api.current.mediaSession = (it) => {
    const ms = navigator.mediaSession; if (!ms || !it) return
    try { ms.metadata = new MediaMetadata({ title: it.title, artist: it.channel, album: 'مكتبة الصوتيات القبطية', artwork: [{ src: 'https://i.ytimg.com/vi/' + it.id + '/hqdefault.jpg', sizes: '480x360', type: 'image/jpeg' }] }) } catch (e) { /* ignore */ }
    const h = (a, f) => { try { ms.setActionHandler(a, f) } catch (e) { /* ignore */ } }
    const p = () => R.current.player
    h('play', () => p().playVideo()); h('pause', () => p().pauseVideo())
    h('previoustrack', () => api.current.step(-1, false)); h('nexttrack', () => api.current.step(1, false))
    h('seekbackward', (d) => { p().seekTo(Math.max(0, p().getCurrentTime() - ((d && d.seekOffset) || 10)), true); api.current.msPos() })
    h('seekforward', (d) => { p().seekTo(Math.min(p().getDuration() || 1e9, p().getCurrentTime() + ((d && d.seekOffset) || 10)), true); api.current.msPos() })
    h('seekto', (d) => { if (d && typeof d.seekTime === 'number') { p().seekTo(d.seekTime, true); api.current.msPos() } })
    h('stop', () => p().pauseVideo())
    try { ms.playbackState = api.current.playing ? 'playing' : 'paused' } catch (e) { /* ignore */ }
  }
  useEffect(() => { try { if (navigator.mediaSession) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused' } catch (e) { /* ignore */ } }, [playing])

  useEffect(() => {
    const r = R.current
    const create = () => {
      r.player = new window.YT.Player('yt', {
        width: 200, height: 200,
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 0, iv_load_policy: 3, fs: 0, disablekb: 1 },
        events: {
          onReady: () => { r.ready = true; if (r.pending) api.current.load(r.pending); else { const last = store('last.v1'); if (last && byId(last)) setCurId(last) } },
          onStateChange: (e) => {
            const S = window.YT.PlayerState
            const pl = e.data === S.PLAYING || e.data === S.BUFFERING
            setPlaying(pl); api.current.playing = pl
            if (e.data === S.ENDED) api.current.step(1, true)
            if (e.data === S.PLAYING) { const it = byId(api.current.curId); if (it) api.current.mediaSession(it); setTimeout(api.current.msPos, 800); setDur(r.player.getDuration()) }
          },
          onError: (e) => {
            r.fails++
            toast(e.data === 101 || e.data === 150 ? 'صاحب الفيديو منع تشغيله هنا، هنكمل على اللي بعده.' : 'الفيديو مش متاح حاليًا، هنكمل على اللي بعده.')
            if (r.fails < 5 && r.queue.length > 1) setTimeout(() => api.current.step(1, true), 1200); else { r.fails = 0; setPlaying(false) }
          },
        },
      })
      const f = r.player.getIframe && r.player.getIframe()
      if (f) { f.setAttribute('allowfullscreen', ''); f.setAttribute('allow', 'autoplay; fullscreen; encrypted-media') }
    }
    if (window.YT && window.YT.Player) create()
    else {
      window.onYouTubeIframeAPIReady = create
      const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'
      s.onerror = () => toast('تعذّر تحميل مشغّل يوتيوب. تأكد من الاتصال بالإنترنت.')
      document.head.appendChild(s)
    }
    const t = setInterval(() => {
      if (!r.ready || !r.player || !r.player.getCurrentTime) return
      const c = r.player.getCurrentTime(), d = r.player.getDuration() || 0
      if (!r.seeking) { setCur(c); setDur(d) }
      if (api.current.playing) r.fails = 0
      if (r.sleepAt && Date.now() >= r.sleepAt) { r.sleepAt = 0; setSli(0); r.player.pauseVideo(); toast('وقف التشغيل بمؤقت النوم.') }
    }, 500)
    return () => clearInterval(t)
  }, [])
  api.current.curId = curId

  useEffect(() => { if (R.current.ready) R.current.player.setPlaybackRate(SPEEDS[speedI]) }, [speedI])
  useEffect(() => { R.current.sleepAt = SL[sli] ? Date.now() + SL[sli] * 60000 : 0 }, [sli])

  useEffect(() => {
    const f = R.current.player && R.current.player.getIframe && R.current.player.getIframe()
    if (f) { f.setAttribute('allowfullscreen', ''); f.setAttribute('allow', 'autoplay; fullscreen; encrypted-media') }
    const de = document.documentElement
    if (big && de.requestFullscreen) de.requestFullscreen().catch(() => {})
    else if (!big && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen()
  }, [big])
  useEffect(() => {
    const h = () => { if (!document.fullscreenElement) setBig(false) }
    document.addEventListener('fullscreenchange', h); return () => document.removeEventListener('fullscreenchange', h)
  }, [])
  useEffect(() => { document.body.classList.toggle('isbig', big) }, [big])

  const toggleFav = (id) => setFavs((f) => { const n = f.includes(id) ? f.filter((x) => x !== id) : [...f, id]; store('fav.v1', n); return n })
  const pp = () => {
    const r = R.current; if (!r.ready) return
    if (!curId) { if (filtered.length) api.current.startQueue(filtered, 0); return }
    playing ? r.player.pauseVideo() : r.player.playVideo()
  }
  const prev = () => { const r = R.current; if (r.ready && r.player.getCurrentTime && r.player.getCurrentTime() > 4) r.player.seekTo(0, true); else api.current.step(-1, false) }
  const cit = curId ? byId(curId) : null
  const pct = dur ? Math.min(100, (cur / dur) * 100) : 0
  const secLabel = SECS.find((s) => s[0] === section)[1]
  const secItems = SECS.map(([k, l]) => [k, l, k === 'all' ? LIB.length : k === 'fav' ? favs.length : count(k)])

  return (
    <>
      <AnimatePresence>{intro && <Intro key="intro" onDone={closeIntro} />}</AnimatePresence>
      <Hero />
      <main>
        <section className="panel">
          <input className="search" type="search" placeholder="ابحث بالعنوان أو اسم المتحدث أو القناة" aria-label="بحث" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Chips id="sec" items={secItems} value={section} onPick={(k) => { setSection(k); setSpeaker('الكل') }} />
          <AnimatePresence initial={false}>
            {subNames.length > 0 && (
              <motion.div key={section} className="subwrap" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                <Chips id={'sub-' + section} items={subNames} value={speaker} onPick={setSpeaker} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
        <div className="toolbar">
          <h2>{secLabel}{speaker !== 'الكل' && section !== 'all' && section !== 'fav' ? ' · ' + speaker : ''}</h2>
          <span className="count">{filtered.length} من {LIB.length}</span>
          {filtered.length > 0 && (
            <motion.button className="btn" type="button" whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.03 }}
              onClick={() => api.current.startQueue(filtered, shuffle ? Math.floor(Math.random() * filtered.length) : 0)}>▶ شغّل الكل بالترتيب</motion.button>
          )}
        </div>
        <ul className="list">
          <AnimatePresence mode="popLayout" initial={true}>
            {filtered.map((it, k) => (
              <Card key={it.id} it={it} k={k} section={section} isCur={it.id === curId} playing={playing} isFav={favs.includes(it.id)}
                onPlay={() => api.current.startQueue(filtered, k)} onFav={() => toggleFav(it.id)} />
            ))}
          </AnimatePresence>
        </ul>
        {filtered.length === 0 && <div className="empty">{section === 'fav' ? 'لسه ما ضفتش حاجة للمفضلة. اضغط النجمة جنب أي عنصر.' : 'مفيش نتائج. جرّب كلمة تانية.'}</div>}
        <footer>
          <div>تم عمل المكتبة بواسطة مينا عادل</div>
          <div>كل المقاطع بتتشغّل من مشغّل يوتيوب الرسمي داخل الصفحة، ولا يتم تحميل أو حفظ أي ملف صوتي. المشغّل بيفضل ظاهر بحجم صغير لأن يوتيوب بيشترط كده. المفضلة محفوظة على جهازك فقط. أفلام القديسين فيديو كامل بيتسمع زي الصوت، والكتاب المقدس مسموع ومقروء على الشاشة.</div>
        </footer>
      </main>

      <div className={'bigbar' + (big ? ' show' : '')}>
        <button type="button" onClick={() => api.current.step(-1, false)}>السابق</button>
        <button type="button" onClick={pp}>تشغيل / إيقاف</button>
        <button type="button" onClick={() => api.current.step(1, false)}>التالي</button>
        <button type="button" onClick={() => setBig(false)}>رجوع للمشغّل الصغير</button>
      </div>

      <motion.div className={'dock' + (started ? '' : ' idle')} id="dock" aria-label="مشغّل الصوت"
        initial={{ y: 260 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 140, damping: 20, delay: 0.6 }}>
        <div className="dock-in">
          <div className={'pbox' + (big ? ' big' : '')}>
            <div id="yt" />
            {!started && <div className="ph">اختر أي عنصر واضغط تشغيل</div>}
          </div>
          <div className="side">
            <div className="now">{cit ? cit.title : 'لم يبدأ تشغيل بعد'}</div>
            <div className="sub2">{cit ? cit.channel : '\u00a0'}</div>
            <div className="seek">
              <span>{fmt(cur)}</span>
              <div className="bar"><div className="fill" style={{ width: pct + '%' }} />
                <input type="range" min="0" max="1000" value={dur ? Math.round((cur / dur) * 1000) : 0} aria-label="موضع التشغيل"
                  onChange={(e) => { R.current.seeking = true; setCur((dur * e.target.value) / 1000) }}
                  onPointerUp={(e) => { const r = R.current; r.seeking = false; if (r.ready) r.player.seekTo((r.player.getDuration() || 0) * e.target.value / 1000, true) }}
                  onKeyUp={(e) => { const r = R.current; r.seeking = false; if (r.ready) r.player.seekTo((r.player.getDuration() || 0) * e.target.value / 1000, true) }} /></div>
              <span>{fmt(dur)}</span>
            </div>
            <div className="ctl">
              <motion.button whileTap={{ scale: 0.85 }} className={'ib' + (shuffle ? ' on' : '')} type="button" aria-label="عشوائي" onClick={() => { setShuffle(!shuffle); toast(!shuffle ? 'التشغيل العشوائي شغّال.' : 'التشغيل بالترتيب.') }}><Icon d={P.shuf} /></motion.button>
              <motion.button whileTap={{ scale: 0.85 }} className="ib" type="button" aria-label="السابق" onClick={prev}><Icon d={P.prev} /></motion.button>
              <motion.button whileTap={{ scale: 0.88 }} className="ib main" type="button" aria-label="تشغيل / إيقاف" onClick={pp}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={playing ? 'p' : 'q'} initial={{ scale: 0.4, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.14 }} style={{ display: 'grid' }}>
                    <Icon d={playing ? P.pause : P.play} />
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <motion.button whileTap={{ scale: 0.85 }} className="ib" type="button" aria-label="التالي" onClick={() => api.current.step(1, false)}><Icon d={P.next} /></motion.button>
              <motion.button whileTap={{ scale: 0.85 }} className={'ib' + (repeat > 0 ? ' on' : '')} type="button" aria-label="تكرار" onClick={() => { const n = (repeat + 1) % 3; setRepeat(n); toast(['من غير تكرار.', 'تكرار القائمة كلها.', 'تكرار المقطع الحالي.'][n]) }}>
                <Icon d={P.rep} />{repeat === 2 && <span className="tag">1</span>}</motion.button>
            </div>
            <div className="opts">
              <button className="opt" type="button" onClick={() => setBig(!big)}>{big ? 'تصغير' : 'تكبير الفيديو'}</button>
              <button className={'opt' + (speedI > 0 ? ' on' : '')} type="button" onClick={() => setSpeedI((speedI + 1) % SPEEDS.length)}>السرعة {SPEEDS[speedI]}×</button>
              <button className={'opt' + (sli > 0 ? ' on' : '')} type="button" onClick={() => setSli((sli + 1) % SL.length)}>مؤقت النوم: {SL[sli] ? SL[sli] + ' دقيقة' : 'لا'}</button>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {toastMsg && <motion.div className="toast" role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>{toastMsg}</motion.div>}
      </AnimatePresence>
    </>
  )
}
