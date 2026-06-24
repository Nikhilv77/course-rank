import type { CourseSummary } from './course.types.js'

export const courses: CourseSummary[] = [
  {
    id: 'full-stack-development',
    title: 'Full Stack Development',
    provider: 'CourseRank Sample Provider',
    category: 'Software Engineering',
    feeInr: 75000,
    durationWeeks: 24,
    score: 92,
    risk: 'low',
    note: 'Strong demand, portfolio-friendly projects, and clear payback profile.',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    provider: 'CourseRank Sample Provider',
    category: 'Data',
    feeInr: 58000,
    durationWeeks: 18,
    score: 88,
    risk: 'medium',
    note: 'Good entry path with lower cost, but outcome proof varies by provider.',
  },
  {
    id: 'product-management',
    title: 'Product Management',
    provider: 'CourseRank Sample Provider',
    category: 'Business',
    feeInr: 120000,
    durationWeeks: 20,
    score: 76,
    risk: 'watch',
    note: 'Can work for candidates with prior experience; expensive options need review.',
  },
]
