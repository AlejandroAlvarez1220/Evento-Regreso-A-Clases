import { AnimatePresence } from 'framer-motion'
import { useMemo } from 'react'
import EventModal from './components/EventModal'
import LoadingScreen from './components/LoadingScreen'
import { subjects } from './data/subjects'
import { useEnrollmentFlow } from './hooks/useEnrollmentFlow'
import EnrollmentPage from './pages/Enrollment'
import HomePage from './pages/Home'
import type { StudentProfile } from './types'
import './App.css'

const student: StudentProfile = {
  name: 'Camila Flores',
  program: 'Ingeniería de Sistemas',
  semester: '7° Semestre',
  status: 'Estudiante activo',
}

function App() {
  const {
    currentView,
    enrolledIds,
    enrolledCount,
    progress,
    processingMessages,
    isModalOpen,
    startEnrollment,
    enrollSubject,
    closeModal,
  } = useEnrollmentFlow(subjects)

  const view = useMemo(() => {
    switch (currentView) {
      case 'enrollment':
        return (
          <EnrollmentPage
            subjects={subjects}
            enrolledIds={enrolledIds}
            enrolledCount={enrolledCount}
            progress={progress}
            onEnroll={enrollSubject}
          />
        )
      case 'processing':
        return <LoadingScreen messages={processingMessages} />
      case 'success':
        return (
          <EnrollmentPage
            subjects={subjects}
            enrolledIds={enrolledIds}
            enrolledCount={enrolledCount}
            progress={progress}
            onEnroll={enrollSubject}
          />
        )
      default:
        return <HomePage student={student} onStart={startEnrollment} />
    }
  }, [currentView, enrolledIds, enrolledCount, progress, processingMessages, startEnrollment, enrollSubject])

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">{view}</AnimatePresence>
      <EventModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  )
}

export default App
