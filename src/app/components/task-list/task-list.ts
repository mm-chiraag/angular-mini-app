import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { Task } from '../../services/task';

@Component({

selector:'app-task-list',

imports:[

CommonModule,
FormsModule,
RouterLink

],

templateUrl:'./task-list.html',

styleUrl:'./task-list.css'

})

export class TaskList {

tasks:any[]=[];

search='';

filter='All';

constructor(

private taskService:Task

){

this.tasks=this.taskService.getTasks();

}

get filteredTasks(){

return this.tasks.filter(task=>{

const matchesSearch=

task.name
.toLowerCase()
.includes(
this.search.toLowerCase()
);

const matchesFilter=

this.filter==='All'

||

task.status===this.filter;

return matchesSearch

&&

matchesFilter;

});

}

deleteTask(id:number){

const confirmDelete=

confirm(

'Are you sure you want to delete this task?'

);

if(confirmDelete){

this.taskService.deleteTask(id);

this.tasks=this.taskService.getTasks();

}

}

markComplete(task:any){

task.status='Completed';

this.taskService.updateTask(task);

}

}