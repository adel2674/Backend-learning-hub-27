import { Injectable, NotFoundException } from '@nestjs/common';

import { create_lesson_DTO } from './DTOs/create-lessons-dto.js';
import { CoursesService } from '../courses/courses.service.js';
import { update_lesson_DTO } from './DTOs/update-lessons-dto.js';

export interface lesson{
    course_id:number;
    lesson_id:number;
    title:string;
    content:string;
    order:number;


}
@Injectable()
export class LessonsService {
    constructor(private readonly courses_service:CoursesService){} // we will use it
   
    private lessons:lesson[] = [
        {course_id:1,lesson_id:1,title:"Difference between SP and OOP"
        ,content:"Too long",order:1},

        {course_id:1,lesson_id:2,title:"OverLoading"
        ,content:"long",order:2}
    ]
    private next_id : number = 3 ;

    create(course_id:string , body:create_lesson_DTO){
        this.courses_service.get_course(course_id);

        const new_lesson :lesson = {
            course_id:parseInt(course_id),
            lesson_id:this.next_id++,

            title:body.title,
            content:body.content,
            order:body.order
            
        }
        this.lessons.push(new_lesson);
        return new_lesson;
    }

    
    get_all_lessons (course_id:string){
        this.courses_service.get_course(course_id);
        const lessons_of_course = this.lessons.filter( (lesson) => lesson.course_id === parseInt(course_id) )
        .sort( (a,b) => a.order - b.order  );
        return lessons_of_course;
    }


    delete_lesson(id:string)
    {
        const index = this.lessons.findIndex( lesson => lesson.lesson_id === parseInt(id))
        if (index === -1){
            throw new NotFoundException("Lesson not Found")
        }
        this.lessons.splice(index,1);
        return {message:"Lesson deleted"}
    }

    reorder( courseId:string , body:update_lesson_DTO){
        this.courses_service.get_course(courseId);

        if(!body.lesson_IDs || body.lesson_IDs.length === 0){
            throw new NotFoundException(`Enter IDs of lessons`)
        }

        for (let i  =  0 ; i < body.lesson_IDs?.length; i ++){
            const lessonId = body.lesson_IDs[i];

            const found_lesson = this.lessons.find( 
                (lesson) => lesson.lesson_id === lessonId && 
                lesson.course_id === parseInt(courseId) );

                    if (!found_lesson) 
                         throw new NotFoundException(`Lesson not found`);
                
             found_lesson.order = i + 1;
             }//for
             return this.get_all_lessons(courseId);
    }
}