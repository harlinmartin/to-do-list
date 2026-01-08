const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const deleteTaskBtn = document.getElementById("deleteTaskBtn");
const taskList = document.getElementById("taskList");

let selectedTask = null;

addTaskBtn.addEventListener('click', () => {
    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.className = "list-group-item d-flex mb-2 justify-content-between align-items-center";
    li.textContent = taskInput.value;

    li.addEventListener('click', () => {
        if(selectedTask) {
            selectedTask.classList.remove("selected")
        }

        selectedTask = li;
        li.classList.add("selected")
        li.classList.toggle("completed")
    });

    taskList.appendChild(li);
    taskInput.value = "";
});

deleteTaskBtn.addEventListener('click', () =>{
    if(!selectedTask){
        alert("Please select a task to delete");
        return;
    }

    selectedTask.remove();
    selectedTask = null;
});