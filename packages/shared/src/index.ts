export type CourseRankId = string

export type CourseRiskLevel = 'low' | 'medium' | 'watch'

export interface CourseSummary {
  id: CourseRankId
  title: string
  provider: string
  category: string
  feeInr: number
  durationWeeks: number
  score: number
  risk: CourseRiskLevel
}
