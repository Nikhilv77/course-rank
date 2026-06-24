import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Min } from 'class-validator'

export class ListCoursesQuery {
  @IsOptional()
  @IsString()
  query?: string

  @IsOptional()
  @IsString()
  category?: string

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxFeeInr?: number
}
