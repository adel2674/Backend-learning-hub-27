import { Module } from '@nestjs/common';
import { LessonsController } from './lessons.controller.js';
import { LessonsService } from './lessons.service.js';
import { CoursesService } from '../courses/courses.service.js';
import { CoursesModule } from '../courses/courses.module.js';

@Module({
  imports:[CoursesModule],
  controllers: [LessonsController],
  providers: [LessonsService]
})
export class LessonsModule {}
