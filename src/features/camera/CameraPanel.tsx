import { useEffect, useRef, useState } from 'react'
import { Camera, CameraOff, LoaderCircle } from 'lucide-react'
import { drawPose, getPoseDetector } from '../../core/computer-vision/poseDetector'
import type { PoseFrame } from '../../types'

export function CameraPanel({ onPose }: { onPose?: (frame: PoseFrame) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const animationRef = useRef<number>(0)
  const onPoseRef = useRef(onPose)
  const [status, setStatus] = useState<'idle' | 'loading' | 'active' | 'error'>('idle')
  const [message, setMessage] = useState('La cámara se activa solo cuando tú lo decides.')

  const stop = () => {
    cancelAnimationFrame(animationRef.current)
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
    canvasRef.current?.getContext('2d')?.clearRect(0, 0, 1280, 720)
    setStatus('idle')
    setMessage('Cámara apagada. Nada salió de tu dispositivo.')
  }

  useEffect(() => { onPoseRef.current = onPose }, [onPose])
  useEffect(() => stop, [])

  const start = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('error'); setMessage('Tu navegador no permite cámara aquí. Usa HTTPS o localhost.'); return
    }
    setStatus('loading'); setMessage('La Tía está calentando el ojo clínico…')
    try {
      const [stream, detector] = await Promise.all([
        navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720, facingMode: 'user' }, audio: false }),
        getPoseDetector(),
      ])
      streamRef.current = stream
      const video = videoRef.current
      if (!video) return
      video.srcObject = stream
      await video.play()
      setStatus('active'); setMessage('Cuerpo detectado: ponte de pies a cabeza dentro del cuadro.')
      let lastTime = -1
      const detect = () => {
        if (!videoRef.current || !canvasRef.current || !streamRef.current) return
        if (video.currentTime !== lastTime && video.readyState >= 2) {
          lastTime = video.currentTime
          const result = detector.detectForVideo(video, performance.now())
          if (result.landmarks[0]) {
            drawPose(canvasRef.current, result.landmarks[0])
            onPoseRef.current?.({ timestamp: performance.now(), landmarks: result.landmarks[0].map(({ x, y, z, visibility }) => ({ x, y, z, visibility })) })
            const visible = result.landmarks[0].filter((point) => (point.visibility ?? 1) > 0.5).length
            setMessage(visible >= 25 ? '¡Ahí estás! Cuerpo visible y análisis activo.' : 'Aléjate un poco: necesito ver más articulaciones.')
          } else {
            canvasRef.current.getContext('2d')?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
            setMessage('No encuentro tu cuerpo. Revisa la luz y entra en el cuadro.')
          }
        }
        animationRef.current = requestAnimationFrame(detect)
      }
      detect()
    } catch (error) {
      console.error(error)
      setStatus('error'); setMessage('No pude iniciar la cámara. Revisa el permiso y vuelve a intentar.')
    }
  }

  return <section className="camera-card" aria-label="Cámara y detección corporal">
    <div className="camera-stage">
      <video ref={videoRef} muted playsInline className="camera-video" />
      <canvas ref={canvasRef} width={1280} height={720} className="pose-canvas" aria-hidden="true" />
      {status !== 'active' && <div className="camera-placeholder"><Camera size={40} /><span>Tu cámara aparecerá aquí</span></div>}
    </div>
    <div className="camera-status"><span className={`status-dot ${status}`} />{message}</div>
    {status === 'active' ? <button className="button secondary" onClick={stop}><CameraOff size={18}/> Apagar cámara</button> : <button className="button primary" onClick={start} disabled={status === 'loading'}>{status === 'loading' ? <LoaderCircle className="spin" size={18}/> : <Camera size={18}/>} {status === 'loading' ? 'Iniciando…' : 'Activar cámara'}</button>}
  </section>
}
