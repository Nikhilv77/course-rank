import { Injectable, NotFoundException } from '@nestjs/common'

import type { CourseSummary } from './course.types.js'
import { courses } from './courses.data.js'
import type { ListCoursesQuery } from './dto/list-courses.query.js'

@Injectable()
export class CoursesService {
  list(query: ListCoursesQuery): CourseSummary[] {
    const search = query.query?.trim().toLowerCase()
    const category = query.category?.trim().toLowerCase()

    return courses
      .filter((course) => {
        if (!search) {
          return true
        }

        return [course.title, course.provider, course.category, course.note]
          .join(' ')
          .toLowerCase()
          .includes(search)
      })
      .filter((course) => !category || course.category.toLowerCase() === category)
      .filter((course) => query.maxFeeInr === undefined || course.feeInr <= query.maxFeeInr)
      .sort((a, b) => b.score - a.score)
  }

  getById(id: string): CourseSummary {
    const course = courses.find((item) => item.id === id)

    if (!course) {
      throw new NotFoundException(`Course "${id}" was not found.`)
    }

    return course
  }

  rankings(): CourseSummary[] {
    return [...courses].sort((a, b) => b.score - a.score)
  }
}
