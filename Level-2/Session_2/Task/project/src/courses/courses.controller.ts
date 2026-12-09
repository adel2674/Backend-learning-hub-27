import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { CoursesService } from './courses.service.js';
import { create_course_DTO } from './DTOs/create-courses-dto.js';
import { update_course_DTO } from './DTOs/update-courses-dto.js';

@Controller('courses')
export class CoursesController {
    constructor (private readonly courses_service: CoursesService){}

    @Post()
    create_course (@Body() body : create_course_DTO){
        return this.courses_service.create(body);
    }
    
    @Get()
    get_course_by_title (@Query ("search") title ?: string){
        return this.courses_service.get_course_by_title(title);
    }

    @Get(`/:id`)
    get_course (@Param("id") id : string){
        return this.courses_service.get_course(id);
        }

    @Patch(`/:id`)
    update_course (@Param("id") id : string, @Body() body : update_course_DTO){
        return this.courses_service.update_course(id,body);
    }

    @Delete(`/:id`)
    delete_course( @Param("id") id : string ){
        return this.courses_service.delete(id);
    }
}