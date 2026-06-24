import { Controller, Get, Param, Query } from '@nestjs/common'

import { CoursesService } from './courses.service.js'
import { ListCoursesQuery } from './dto/list-courses.query.js'

@Controller()
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get('courses')
  listCourses(@Query() query: ListCoursesQuery) {
    return this.coursesService.list(query)
  }

  @Get('courses/:id')
  getCourse(@Param('id') id: string) {
    return this.coursesService.getById(id)
  }

  @Get('rankings')
  getRankings() {
    return this.coursesService.rankings()
  }
}
