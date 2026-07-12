import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { CalendarDays, Clock3, MapPin, Music4, Sparkles, Ticket } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import styles from './EventModal.module.css'

interface EventModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function EventModal({ isOpen, onClose }: EventModalProps) {
  const eventDetails = useMemo(
    () => ({
      title: 'REGRESO A CLASES 2026',
      date: '12 de septiembre, 2026',
      place: 'Campus Central · Auditorio Norte',
      time: '19:30 hrs',
      dj: 'DJ Invitado · Nox & Vale',
      promos: 'Promociones especiales para estudiantes',
      preSale: 'Preventa abierta hasta el 30/08',
    }),
    [],
  )

  useEffect(() => {
    if (!isOpen) return

    const duration = 2200
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 25, spread: 360, ticks: 60, zIndex: 1000 }

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now()
      if (timeLeft <= 0) return window.clearInterval(interval)
      confetti({
        ...defaults,
        particleCount: 60,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
      })
    }, 250)

    return () => window.clearInterval(interval)
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
        >
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={styles.modal}
          >
            <button type="button" className={styles.closeButton} onClick={onClose}>
              ×
            </button>
            <div className={styles.badge}>
              <Sparkles size={14} />
              Confirmación especial
            </div>
            <h2 id="event-modal-title" className={styles.title}>🎉 ¡MATRÍCULA EXITOSA!</h2>
            <p className={styles.copy}>Solo te falta una última clase...</p>

            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <p className={styles.cardEyebrow}>Evento universitario</p>
                <h3 className={styles.eventTitle}>{eventDetails.title}</h3>
              </div>
              <div className={styles.details}>
                <div className={styles.detailItem}><CalendarDays size={16} />{eventDetails.date}</div>
                <div className={styles.detailItem}><MapPin size={16} />{eventDetails.place}</div>
                <div className={styles.detailItem}><Clock3 size={16} />{eventDetails.time}</div>
                <div className={styles.detailItem}><Music4 size={16} />{eventDetails.dj}</div>
                <div className={styles.detailItem}><Sparkles size={16} />{eventDetails.promos}</div>
                <div className={styles.detailItem}><Ticket size={16} />{eventDetails.preSale}</div>
              </div>
            </div>

            <button type="button" className={styles.cta} onClick={onClose}>
              Reservar mi cupo
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
