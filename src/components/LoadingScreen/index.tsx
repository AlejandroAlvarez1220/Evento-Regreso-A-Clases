import { motion } from 'framer-motion'
import styles from './LoadingScreen.module.css'

interface LoadingScreenProps {
  messages: string[]
}

export default function LoadingScreen({ messages }: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles.screen}
    >
      <div className={styles.spinner} aria-hidden="true" />
      <h2 className={styles.title}>Procesando matrícula...</h2>
      <div className={styles.list}>
        {messages.map((message, index) => (
          <motion.div
            key={`${message}-${index}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={styles.message}
          >
            {message}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
