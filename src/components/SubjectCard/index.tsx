import { motion } from 'framer-motion'
import { CheckCircle2, Sparkles } from 'lucide-react'
import type { Subject } from '../../types'
import styles from './SubjectCard.module.css'

interface SubjectCardProps {
  subject: Subject
  isEnrolled: boolean
  onEnroll: (id: number) => void
}

export default function SubjectCard({ subject, isEnrolled, onEnroll }: SubjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`${styles.card} ${isEnrolled ? styles.enrolled : ''}`}
    >
      <div className={styles.header}>
        <div>
          <p className={styles.code}>{subject.code}</p>
          <h3 className={styles.title}>{subject.name}</h3>
        </div>
        {isEnrolled ? (
          <div className={styles.badge}>
            <CheckCircle2 size={16} />
            Matriculada
          </div>
        ) : (
          <div className={styles.badgeMuted}>
            <Sparkles size={14} /> Disponible
          </div>
        )}
      </div>

      <div className={styles.meta}>
        <span>{subject.credits} créditos</span>
        <span>{subject.schedule}</span>
      </div>

      <button
        type="button"
        className={styles.button}
        disabled={isEnrolled}
        onClick={() => onEnroll(subject.id)}
      >
        {isEnrolled ? '✔ Matriculada' : 'Matricular'}
      </button>
    </motion.article>
  )
}
