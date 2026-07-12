import { useEffect, useMemo, useState } from 'react'
import type { Subject, ViewState } from '../types'

export function useEnrollmentFlow(subjects: Subject[]) {
  const [currentView, setCurrentView] = useState<ViewState>('home')
  const [enrolledIds, setEnrolledIds] = useState<number[]>([])
  const [processingMessages, setProcessingMessages] = useState<string[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const enrolledCount = enrolledIds.length
  const progress = useMemo(() => {
    if (!subjects.length) return 0
    return Math.round((enrolledCount / subjects.length) * 100)
  }, [enrolledCount, subjects.length])

  const startEnrollment = () => {
    setCurrentView('enrollment')
  }

  const enrollSubject = (id: number) => {
    if (enrolledIds.includes(id)) return
    setEnrolledIds((prev) => [...prev, id])
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  useEffect(() => {
    if (currentView !== 'enrollment' || enrolledCount < subjects.length) return

    const timer = window.setTimeout(() => {
      setCurrentView('processing')
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [currentView, enrolledCount, subjects.length])

  useEffect(() => {
    if (currentView !== 'processing') return

    const steps = [
      '✔ Validando prerrequisitos...',
      '✔ Consultando disponibilidad...',
      '✔ Generando horario...',
      '✔ Confirmando matrícula...',
      '✔ Finalizando...',
    ]

    let stepIndex = 0
    setProcessingMessages([])

    const interval = window.setInterval(() => {
      if (stepIndex >= steps.length) {
        window.clearInterval(interval)
        window.setTimeout(() => {
          setCurrentView('success')
          setIsModalOpen(true)
        }, 1000)
        return
      }

      setProcessingMessages((prev) => [...prev, steps[stepIndex]])
      stepIndex += 1
    }, 700)

    return () => window.clearInterval(interval)
  }, [currentView])

  return {
    currentView,
    enrolledIds,
    enrolledCount,
    progress,
    processingMessages,
    isModalOpen,
    startEnrollment,
    enrollSubject,
    closeModal,
  }
}
