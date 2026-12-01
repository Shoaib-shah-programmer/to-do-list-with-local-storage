let input = document.getElementById("inp");
let container = document.getElementById("container")

let data = localStorage.getItem("task")
let task = []
if(data !== null){
   task = JSON.parse(data)
}

function showtask(){
    container.innerHTML = ""
    for(let i=0; i<task.length; i++){
       let li =document.createElement("li")
       li.innerHTML = task[i]
       let btn = document.createElement("button")
       btn.innerHTML = "delete"
       btn.onclick = function(){
        deleteTask(i)
       }
       li.appendChild(btn);
       container.appendChild(li);
    }
}

function addtask(){
    if(input.value === ""){
        alert("please enter a task")
        return;
    }
    task.push(input.value)
    localStorage.setItem("task" , JSON.stringify(task))
    input.value = ""
    showtask()

}
function deleteTask(index){
    task.splice(index, 1);
    localStorage.setItem("task", JSON.stringify(task));
    showtask();
}
showtask();
function clearAll() {
    localStorage.removeItem("task");
    task = [];
    showtask();
}