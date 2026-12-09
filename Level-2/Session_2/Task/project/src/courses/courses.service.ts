import { Injectable, NotFoundException } from '@nestjs/common';
import { create_course_DTO } from './DTOs/create-courses-dto.js';
import { update_course_DTO } from './DTOs/update-courses-dto.js';




export interface course {
    id:number;
    title:string;
    description:string;
    instructor:string;
    category:string;
    duration:number
}



@Injectable()
export class CoursesService {

    private courses : course[] = [
    {id:1,title:"OOP",description:"Object Oriented Programming",
        instructor:"dr:adel",category:"Difficult",duration:30},

    {id:2,title:"DB",description:"Data Base",
        instructor:"dr:dola",category:"Difficult",duration:45}
]

//create({title,description,instructor,category,duration}:create_course_DTO)

    create(body:create_course_DTO){
        const new_course : course ={
            id:this.courses.length + 1 ,
            title : body.title,
            description:body.description,
            instructor:body.instructor,
            category:body.category,
            duration:body.duration
        }
         this.courses.push(new_course);
         return new_course;
    }
   
    get_course(id : string){
        const course = this.courses.find ( course => course.id === parseInt(id));
        
        if (!course)
            throw new NotFoundException("Course not FOund");

        return course;
    }


    get_course_by_title(title?:string){
        if(!title)
        {
            return this.courses;
        }
        return this.courses.filter((course) =>
       course.title.toLowerCase().includes(title.toLowerCase()),
    );


    }

    //{title,description,instructor,category,duration}:update_course_DTO

    update_course(id:string ,body:update_course_DTO
     ){
        const course = this.get_course(id);//instead of writing the logic again.use the fuc get_course 

     if (body.title !== undefined) course.title = body.title;
     if (body.description !== undefined) course.description = body.description;
     if (body.instructor !== undefined) course.instructor = body.instructor;
     if (body.category !== undefined) course.category = body.category;
     if (body.duration !== undefined) course.duration = body.duration;

    return course;
        
     }



    delete(id:string){
        const index = this.courses.findIndex (course => course.id === parseInt(id))
//if findIndex doesn't find the course .it returns -1 
//if find doesn't find the course , it returns undefined
//there is no findOne in js but it in MongoDB
        if(index === -1)
            throw new NotFoundException("Course Not found");


        this.courses.splice(index,1);

        return {message:"course deleted "};
    }
}
