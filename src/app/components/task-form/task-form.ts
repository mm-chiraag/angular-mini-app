import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../../services/task';

@Component({

selector:'app-task-form',

imports:[FormsModule],

templateUrl:'./task-form.html',

styleUrl:'./task-form.css'

})

export class TaskForm {

task:any={

name:'',

description:'',

dueDate:'',

status:'Pending'

};

editing=false;

constructor(

private taskService:Task,

private route:ActivatedRoute,

private router:Router

){

const id=this.route.snapshot.paramMap.get('id');

if(id){

this.editing=true;

const found=this.taskService
.getTasks()
.find(
(t:any)=>t.id==Number(id)
);

if(found){

this.task={...found};

}

}

}

saveTask(){

if(this.editing){

this.taskService.updateTask(this.task);

}

else{

this.taskService.addTask(this.task);

}

this.router.navigate(['/tasks']);

}

}