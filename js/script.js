const taskInput=document.getElementById("taskInput");

const taskDate=document.getElementById("taskDate");

const addBtn=document.getElementById("addBtn");

const taskList=document.getElementById("taskList");


let tasks=[];




// ADD TASK

addBtn.addEventListener("click",()=>{


let text=taskInput.value.trim();

let date=taskDate.value;



if(text===""){

alert("Please enter task");

return;

}



if(date===""){

alert("Please select date");

return;

}



let task={


id:Date.now(),

name:text,

date:date,

completed:false


};



tasks.push(task);



displayTasks();



taskInput.value="";

taskDate.value="";


});







// DISPLAY TASKS


function displayTasks(filter="all"){


taskList.innerHTML="";



tasks.forEach(task=>{


if(filter==="completed" && !task.completed)
return;


if(filter==="pending" && task.completed)
return;




let li=document.createElement("li");


li.className="list-group-item";



if(task.completed){

li.classList.add("completed");

}




// LEFT SIDE


let info=document.createElement("div");

info.className="task-info";



let text=document.createElement("span");


text.className="task-text";


text.innerText=task.name;





let date=document.createElement("small");


date.className="task-date";


date.innerText="📅 "+task.date;





info.appendChild(text);

info.appendChild(date);








// CHECKBOX


let check=document.createElement("input");


check.type="checkbox";


check.checked=task.completed;


check.className="form-check-input me-3";



check.onchange=()=>{


task.completed=check.checked;


displayTasks();


};









// STATUS


let status=document.createElement("span");


status.className="badge me-2";



if(task.completed){


status.innerText="Completed";


status.classList.add("bg-success");


}

else{


status.innerText="Pending";


status.classList.add("bg-warning");


}








// EDIT


let edit=document.createElement("button");


edit.innerText="Edit";


edit.className="btn btn-info btn-sm me-2";



edit.onclick=()=>{


let updated=prompt(
"Edit task",
task.name
);



if(updated){


task.name=updated;


displayTasks();


}


};






// DELETE


let del=document.createElement("button");


del.innerText="Delete";


del.className="btn btn-danger btn-sm";



del.onclick=()=>{


tasks=tasks.filter(
item=>item.id!==task.id
);


displayTasks();


};







let actions=document.createElement("div");



actions.appendChild(status);


actions.appendChild(edit);


actions.appendChild(del);








let left=document.createElement("div");


left.className="d-flex align-items-center";



left.appendChild(check);


left.appendChild(info);





li.appendChild(left);


li.appendChild(actions);



taskList.appendChild(li);



});



}






// FILTER


document.querySelectorAll(".filter")
.forEach(button=>{


button.addEventListener("click",()=>{


displayTasks(button.dataset.filter);


});


});