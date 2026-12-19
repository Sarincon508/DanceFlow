import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { BarChart3, BookOpen, Camera, ChevronRight, Compass, Home, Menu, Moon, Play, Plus, Settings, Sparkles, Trash2, User, X } from 'lucide-react'
import { BrowserRouter, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { CameraPanel } from './features/camera/CameraPanel'
import { clearLocalData, db } from './core/storage/database'
import { getPoseDetector } from './core/computer-vision/poseDetector'
import { compareSequences } from './core/motion-engine/motion'
import type { ComparisonResult, DanceRoutine, DanceStyle, PoseFrame } from './types'

const nav = [
  ['/', 'Inicio', Home], ['/explorar', 'Explorar', Compass], ['/coreografias', 'Mis coreografías', BookOpen],
  ['/entrenar', 'Entrenar', Camera], ['/progreso', 'Mi progreso', BarChart3], ['/perfil', 'Perfil', User], ['/configuracion', 'Configuración', Settings],
] as const

function Logo() { return <div className="logo"><span className="logo-mark">T</span><span><b>Bailando</b><small>con la Tía</small></span></div> }
function Empty({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) { return <div className="empty"><Sparkles/><h2>{title}</h2><p>{text}</p>{action}</div> }

function Layout() {
  const [open, setOpen] = useState(false)
  return <div className="app-shell">
    <aside className={open ? 'sidebar open' : 'sidebar'}><div className="side-top"><Logo/><button className="icon-button close" onClick={() => setOpen(false)} aria-label="Cerrar menú"><X/></button></div><nav>{nav.map(([to,label,Icon]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}><Icon size={20}/><span>{label}</span></NavLink>)}</nav><div className="privacy-note"><Sparkles size={18}/><span><b>Privado por diseño</b><small>Tus videos no salen de este dispositivo.</small></span></div></aside>
    {open && <button className="backdrop" onClick={() => setOpen(false)} aria-label="Cerrar menú"/>}
    <main><header><button className="icon-button menu" onClick={() => setOpen(true)} aria-label="Abrir menú"><Menu/></button><div className="mobile-logo"><Logo/></div><span className="local-pill">● Procesamiento local</span></header><Routes><Route path="/" element={<Dashboard/>}/><Route path="/explorar" element={<Explore/>}/><Route path="/coreografias" element={<Library/>}/><Route path="/entrenar" element={<Practice/>}/><Route path="/progreso" element={<Progress/>}/><Route path="/perfil" element={<Profile/>}/><Route path="/configuracion" element={<SettingsPage/>}/><Route path="*" element={<Empty title="Ese paso no estaba en la coreografía" text="Vuelve al inicio y seguimos bailando."/>}/></Routes></main>
  </div>
}

function Dashboard() {
  const routines = useLiveQuery(() => db.routines.orderBy('createdAt').reverse().limit(3).toArray(), [])
  const sessions = useLiveQuery(() => db.sessions.toArray(), [])
  const navigate = useNavigate()
  const totalMinutes = Math.round((sessions?.reduce((sum, s) => sum + s.duration, 0) ?? 0) / 60)
  const average = sessions?.length ? Math.round(sessions.reduce((sum,s) => sum+s.score,0)/sessions.length) : null
  return <div className="page"><section className="hero"><div><span className="eyebrow">TU ENTRENADORA LOCAL</span><h1>{sessions?.length ? 'Seguimos con el ritmo' : '¿Bailamos o qué?'}</h1><p>{sessions?.length ? 'Aquí está tu progreso medido. Escoge una coreografía y sigue.' : 'Importa tu primera coreografía. La Tía analiza el movimiento en tu navegador y te acompaña paso a paso.'}</p><button className="button primary" onClick={() => navigate('/coreografias')}><Plus size={18}/> Importar coreografía</button></div><div className="tia-orb"><span>♪</span><i>La Tía está lista</i></div></section>
    <div className="stats"><article><small>Tiempo practicado</small><strong>{totalMinutes} min</strong><span>Datos de este dispositivo</span></article><article><small>Sesiones</small><strong>{sessions?.length ?? 0}</strong><span>Entrenamientos guardados</span></article><article><small>Precisión promedio</small><strong>{average === null ? '—' : `${average}%`}</strong><span>{average === null ? 'Baila para obtenerla' : 'Basada en poses medidas'}</span></article></div>
    <section className="section-head"><div><span className="eyebrow">CONTINÚA APRENDIENDO</span><h2>Tus coreografías</h2></div><button className="text-button" onClick={() => navigate('/coreografias')}>Ver todas <ChevronRight size={16}/></button></section>
    {!routines?.length ? <Empty title="La pista está lista" text="Agrega un video local para comenzar. No lo subiremos a ningún servidor." action={<button className="button secondary" onClick={() => navigate('/coreografias')}>Elegir video</button>}/> : <div className="routine-grid">{routines.map((routine) => <RoutineCard key={routine.id} routine={routine}/>)}</div>}
  </div>
}

function RoutineCard({ routine, removable=false }: { routine: DanceRoutine; removable?: boolean }) {
  const navigate = useNavigate()
  return <article className="routine-card"><div className="routine-art"><Play/><span>{routine.style}</span></div><div><h3>{routine.name}</h3><p>{routine.difficulty} · {routine.duration ? `${Math.round(routine.duration)} s` : 'Duración al reproducir'}</p><div className="card-actions"><button className="button mini" onClick={() => navigate(`/entrenar?routine=${routine.id}`)}>Entrenar</button>{removable && <button className="icon-button danger" aria-label={`Eliminar ${routine.name}`} onClick={() => routine.id && db.routines.delete(routine.id)}><Trash2 size={17}/></button>}</div></div></article>
}

function Library() {
  const routines = useLiveQuery(() => db.routines.orderBy('createdAt').reverse().toArray(), [])
  const [error,setError] = useState('')
  const importVideo = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; event.target.value=''
    if (!file) return
    if (!file.type.startsWith('video/')) { setError('El archivo debe ser un video compatible con tu navegador.'); return }
    if (file.size > 500 * 1024 * 1024) { setError('El video supera 500 MB. Recorta el archivo antes de importarlo.'); return }
    setError('')
    await db.routines.add({ name: file.name.replace(/\.[^.]+$/, ''), style: 'Otros', difficulty: 'Inicial', duration: 0, video: file, createdAt: new Date(), analyzed: false })
  }
  return <div className="page"><div className="page-title"><div><span className="eyebrow">BIBLIOTECA LOCAL</span><h1>Mis coreografías</h1><p>Videos guardados únicamente en este navegador.</p></div><label className="button primary"><Plus size={18}/> Importar video<input type="file" accept="video/*" onChange={importVideo} hidden/></label></div>{error && <div className="alert">{error}</div>}{!routines?.length ? <Empty title="Todavía no hay coreografías" text="Importa MP4, WebM u otro formato que reproduzca tu navegador."/> : <div className="routine-grid">{routines.map(r => <RoutineCard key={r.id} routine={r} removable/>)}</div>}</div>
}

function Practice() {
  const routines = useLiveQuery(() => db.routines.toArray(), [])
  const queryId = Number(new URLSearchParams(useLocation().search).get('routine'))
  const [selected,setSelected] = useState(queryId || 0)
  const [reference,setReference] = useState<PoseFrame[]>([])
  const [capturing,setCapturing] = useState(false)
  const [result,setResult] = useState<ComparisonResult | null>(null)
  const [analysisStatus,setAnalysisStatus] = useState('Analiza el video antes de grabar tu intento.')
  const userFrames = useRef<PoseFrame[]>([])
  const videoRef = useRef<HTMLVideoElement>(null)
  const routine = routines?.find(r => r.id === selected)
  const url = useMemo(() => routine ? URL.createObjectURL(routine.video) : '', [routine])
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])
  const analyze = async () => {
    const video = videoRef.current
    if (!video || !routine) return
    setAnalysisStatus('Analizando poses de referencia…')
    try {
      if (!Number.isFinite(video.duration)) await new Promise<void>((resolve) => video.addEventListener('loadedmetadata', () => resolve(), { once: true }))
      const detector = await getPoseDetector()
      const frames: PoseFrame[] = []
      const duration = Math.min(video.duration, 60)
      for (let time = 0.01; time <= duration; time += 0.4) {
        video.currentTime = time
        await new Promise<void>((resolve) => video.addEventListener('seeked', () => resolve(), { once: true }))
        const detection = detector.detectForVideo(video, performance.now())
        const landmarks = detection.landmarks[0]
        if (landmarks) frames.push({ timestamp: time * 1000, landmarks: landmarks.map(({x,y,z,visibility}) => ({x,y,z,visibility})) })
      }
      setReference(frames)
      await db.routines.update(routine.id!, { analyzed: frames.length >= 3, duration: video.duration })
      setAnalysisStatus(frames.length >= 3 ? `${frames.length} poses listas. Activa la cámara y graba tu intento.` : 'No detecté suficientes poses. Usa un video con el cuerpo completo y buena luz.')
    } catch (error) { console.error(error); setAnalysisStatus('No pude analizar este video. Comprueba el formato y vuelve a intentar.') }
  }
  const receivePose = (frame: PoseFrame) => { if (capturing) userFrames.current.push(frame) }
  const toggleCapture = async () => {
    if (!capturing) { userFrames.current=[]; setResult(null); setCapturing(true); return }
    setCapturing(false)
    const comparison = compareSequences(reference, userFrames.current)
    setResult(comparison)
    if (comparison.reliable && routine?.id) await db.sessions.add({ routineId:routine.id, routineName:routine.name, startedAt:new Date(), duration:Math.round((userFrames.current.at(-1)!.timestamp-userFrames.current[0].timestamp)/1000), score:comparison.score, angularScore:comparison.angularScore, spatialScore:comparison.spatialScore, timingScore:comparison.timingScore })
  }
  return <div className="page"><div className="page-title"><div><span className="eyebrow">MODO PRÁCTICA</span><h1>Entrena con la Tía</h1><p>Analiza, baila y recibe una comparación basada en poses medidas.</p></div><select value={selected} onChange={e => {setSelected(Number(e.target.value));setReference([]);setResult(null)}}><option value={0}>Selecciona una coreografía</option>{routines?.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}</select></div><div className="practice-grid"><section className="video-card"><div className="card-label">VIDEO DE REFERENCIA</div>{url ? <><video ref={videoRef} src={url} controls playsInline/><button className="button secondary full" onClick={analyze}>Analizar coreografía</button><p className="analysis-status">{analysisStatus}</p></> : <Empty title="Escoge un baile" text="Primero importa o selecciona una coreografía."/>}</section><div><CameraPanel onPose={receivePose}/><button className={`button full ${capturing?'recording':'primary'}`} disabled={reference.length<3} onClick={toggleCapture}>{capturing?'Terminar y puntuar':'Grabar mi intento'}</button></div></div>{result && <div className={result.reliable?'score-card':'alert'}>{result.reliable?<><strong>{result.score}%</strong><div><b>Comparación orientativa</b><p>Ángulos {result.angularScore}% · Espacio {result.spatialScore}% · Tiempo {result.timingScore}%</p><span>{result.advice[0]}</span></div></>:result.advice[0]}</div>}<div className="coach"><span className="coach-avatar">T</span><div><b>Consejo de la Tía</b><p>La puntuación compara articulaciones normalizadas con DTW. No reemplaza una evaluación profesional y se descarta si la captura no es confiable.</p></div></div></div>
}

function Explore() { return <div className="page"><div className="page-title"><div><span className="eyebrow">SIN DESCARGAS EXTERNAS</span><h1>Explorar estilos</h1><p>Ideas para organizar tus videos locales.</p></div></div><div className="style-grid">{(['Hip-hop','K-pop','Pop','Reggaetón','Salsa','Bachata','Contemporáneo','Freestyle','Otros'] as DanceStyle[]).map((s,i)=><article key={s} style={{'--hue': `${260+i*12}`} as React.CSSProperties}><span>0{i+1}</span><h2>{s}</h2><p>Importa una coreografía de {s} y practícala a tu ritmo.</p></article>)}</div></div> }
function Progress() { const sessions=useLiveQuery(()=>db.sessions.orderBy('startedAt').reverse().toArray(),[]); return <div className="page"><div className="page-title"><div><span className="eyebrow">DATOS REALES</span><h1>Mi progreso</h1><p>Cada resultado aparecerá después de un entrenamiento medido.</p></div></div>{!sessions?.length?<Empty title="Tu historia empieza con un paso" text="Completa una sesión confiable para ver puntuaciones y evolución."/>:<div>{sessions.map(s=><article className="session" key={s.id}><b>{s.routineName}</b><span>{s.score}% · {s.duration}s</span></article>)}</div>}</div> }
function Profile() { const [name,setName]=useState(()=>localStorage.getItem('tia-profile-name') ?? 'Bailarín/a'); const [saved,setSaved]=useState(false); const save=()=>{localStorage.setItem('tia-profile-name',name);setSaved(true)}; return <div className="page narrow"><div className="page-title"><div><span className="eyebrow">TU ESPACIO</span><h1>Perfil</h1><p>Sin cuentas ni rastreo. El perfil vive en este dispositivo.</p></div></div><div className="panel"><label>Tu nombre<input value={name} onChange={e=>{setName(e.target.value);setSaved(false)}}/></label><button className="button primary" onClick={save}>Guardar en este dispositivo</button>{saved&&<small>Perfil guardado localmente.</small>}</div></div> }
function SettingsPage() { const [theme,setTheme]=useState(document.documentElement.classList.contains('dark')); const toggle=()=>{document.documentElement.classList.toggle('dark');setTheme(!theme)}; const erase=async()=>{if(window.confirm('¿Eliminar todas las coreografías y sesiones locales? Esta acción no se puede deshacer.')) await clearLocalData()}; return <div className="page narrow"><div className="page-title"><div><span className="eyebrow">CONTROL LOCAL</span><h1>Configuración</h1></div></div><div className="settings-list"><button onClick={toggle}><Moon/><span><b>Apariencia</b><small>{theme?'Modo oscuro':'Modo claro'}</small></span><ChevronRight/></button><button className="danger-row" onClick={erase}><Trash2/><span><b>Eliminar mis datos</b><small>Borra videos y sesiones de IndexedDB</small></span><ChevronRight/></button></div></div> }

export default function App(){ return <BrowserRouter><Layout/></BrowserRouter> }
