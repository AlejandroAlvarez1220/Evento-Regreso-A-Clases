import { Sparkles } from 'lucide-react'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.iconWrap}>
          <Sparkles size={18} />
        </div>
        <div>
          <p className={styles.eyebrow}>Sistema académico</p>
          <h1 className={styles.title}>Universidad Norte</h1>
        </div>
      </div>
      <div className={styles.statusPill}>Matrícula en línea</div>
    </header>
  )
}
