import { motion } from 'framer-motion'
import styles from './ProgressBar.module.css'

interface ProgressBarProps {
  progress: number
  enrolledCount: number
}

export default function ProgressBar({ progress, enrolledCount }: ProgressBarProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.row}>
        <p className={styles.label}>{enrolledCount} de 6 materias matriculadas</p>
        <p className={styles.value}>{progress}%</p>
      </div>
      <div className={styles.track} aria-hidden="true">
        <motion.div
          className={styles.bar}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
