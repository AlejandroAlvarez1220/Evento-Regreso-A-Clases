import { motion } from 'framer-motion'
import Header from '../../components/Header'
import Layout from '../../components/Layout'
import ProgressBar from '../../components/ProgressBar'
import SubjectCard from '../../components/SubjectCard'
import type { Subject } from '../../types'
import styles from './Enrollment.module.css'

interface EnrollmentPageProps {
  subjects: Subject[]
  enrolledIds: number[]
  enrolledCount: number
  progress: number
  onEnroll: (id: number) => void
}

export default function EnrollmentPage({
  subjects,
  enrolledIds,
  enrolledCount,
  progress,
  onEnroll,
}: EnrollmentPageProps) {
  return (
    <Layout>
      <motion.main
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={styles.page}
      >
        <Header />
        <div className={styles.panel}>
          <div className={styles.breadcrumb}>
            <span>Inicio</span>
            <span>/</span>
            <span>Matrícula</span>
            <span>/</span>
            <span className={styles.current}>Materias disponibles</span>
          </div>
          <div className={styles.content}>
            <div className={styles.headerSection}>
              <div>
                <p className={styles.eyebrow}>Panel de matrícula</p>
                <h2 className={styles.title}>Materias Disponibles</h2>
              </div>
              <ProgressBar progress={progress} enrolledCount={enrolledCount} />
            </div>
            <div className={styles.grid}>
              {subjects.map((subject) => (
                <SubjectCard
                  key={subject.id}
                  subject={subject}
                  isEnrolled={enrolledIds.includes(subject.id)}
                  onEnroll={onEnroll}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.main>
    </Layout>
  )
}
