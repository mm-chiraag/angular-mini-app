import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../../services/task';

@Component({

selector:'app-dashboard',

imports:[RouterLink],

templateUrl:'./dashboard.html',

styleUrl:'./dashboard.css'

})

export class Dashboard {

totalTasks=0;

completedTasks=0;

constructor(

private taskService:Task

){

const tasks=this.taskService.getTasks();

this.totalTasks=tasks.length;

this.completedTasks=

tasks.filter(

(t:any)=>

t.status==='Completed'

).length;

}

}