export type ViewState = 'home' | 'enrollment' | 'processing' | 'success'

export interface Subject {
  id: number
  name: string
  code: string
  credits: number
  schedule: string
}

export interface StudentProfile {
  name: string
  program: string
  semester: string
  status: string
}
