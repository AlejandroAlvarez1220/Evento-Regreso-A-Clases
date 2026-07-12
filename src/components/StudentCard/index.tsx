import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, Sparkles } from 'lucide-react'
import type { StudentProfile } from '../../types'
import styles from './StudentCard.module.css'

interface StudentCardProps {
  student: StudentProfile
  onStart: () => void
}

export default function StudentCard({ student, onStart }: StudentCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={styles.card}
      aria-labelledby="student-card-title"
    >
      <div className={styles.eyebrowRow}>
        <span className={styles.pill}><Sparkles size={14} /> Acceso directo</span>
      </div>
      <div className={styles.heroBlock}>
        <div>
          <p className={styles.label}>Matrícula Académica</p>
          <h2 id="student-card-title" className={styles.title}>Periodo Académico 2026-2</h2>
          <p className={styles.subtitle}>Gestiona tus materias con una experiencia premium y fluida.</p>
        </div>
        <div className={styles.avatar}>
          <GraduationCap size={24} />
        </div>
      </div>

      <div className={styles.infoGrid}>
        <div>
          <p className={styles.infoLabel}>Nombre</p>
          <p className={styles.infoValue}>{student.name}</p>
        </div>
        <div>
          <p className={styles.infoLabel}>Programa</p>
          <p className={styles.infoValue}>{student.program}</p>
        </div>
        <div>
          <p className={styles.infoLabel}>Semestre</p>
          <p className={styles.infoValue}>{student.semester}</p>
        </div>
        <div>
          <p className={styles.infoLabel}>Estado</p>
          <p className={styles.infoValue}>{student.status}</p>
        </div>
      </div>

      <button type="button" className={styles.button} onClick={onStart}>
        <BookOpen size={16} />
        Iniciar Matrícula
      </button>
    </motion.section>
  )
}
