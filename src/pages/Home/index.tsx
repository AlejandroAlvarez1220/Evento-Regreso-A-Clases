import { motion } from 'framer-motion'
import StudentCard from '../../components/StudentCard'
import Layout from '../../components/Layout'
import type { StudentProfile } from '../../types'
import styles from './Home.module.css'

interface HomePageProps {
  student: StudentProfile
  onStart: () => void
}

export default function HomePage({ student, onStart }: HomePageProps) {
  return (
    <Layout>
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className={styles.page}
      >
        <div className={styles.content}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Portal de matrícula</p>
            <h1 className={styles.heroTitle}>Matrícula Académica</h1>
            <p className={styles.heroText}>Una experiencia de matrícula diseñada para sentirse real, rápida y premium.</p>
          </div>
          <StudentCard student={student} onStart={onStart} />
        </div>
      </motion.main>
    </Layout>
  )
}
