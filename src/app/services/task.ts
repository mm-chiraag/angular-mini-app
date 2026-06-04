import { Injectable } from '@angular/core';

@Injectable({

providedIn:'root'

})

export class Task {

tasks:any[]=[];

constructor(){

const saved=

localStorage.getItem(

'tasks'

);

this.tasks=

saved

?

JSON.parse(saved)

:

[

{

id:1,

name:'Angular Assignment',

description:'Complete UI',

status:'Pending',

dueDate:'2026-06-10'

}

];

}

save(){

localStorage.setItem(

'tasks',

JSON.stringify(

this.tasks

)

);

}

getTasks(){

return this.tasks;

}

addTask(task:any){

task.id=Date.now();

this.tasks.push(task);

this.save();

}

deleteTask(id:number){

this.tasks=

this.tasks.filter(

t=>t.id!==id

);

this.save();

}

updateTask(task:any){

const index=

this.tasks.findIndex(

t=>t.id===task.id

);

if(index>-1){

this.tasks[index]=task;

}

this.save();

}

}