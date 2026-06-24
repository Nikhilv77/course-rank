export type CourseRiskLevel = 'low' | 'medium' | 'watch'

export interface CourseSummary {
  id: string
  title: string
  provider: string
  category: string
  feeInr: number
  durationWeeks: number
  score: number
  risk: CourseRiskLevel
  note: string
}
