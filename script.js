let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(){

    document.getElementById("todo").innerHTML="";
    document.getElementById("progress").innerHTML="";
    document.getElementById("done").innerHTML="";

    tasks.forEach(task=>{

        const card=document.createElement("div");

        card.className="task";
        card.draggable=true;
        card.id=task.id;

        card.innerHTML=`
            <p>${task.text}</p>
            <br>
            <button class="edit-btn"
            onclick="editTask(${task.id})">
            Edit
            </button>

            <button class="delete-btn"
            onclick="deleteTask(${task.id})">
            Delete
            </button>
        `;

        card.addEventListener("dragstart",dragStart);

        document
            .getElementById(task.status)
            .appendChild(card);
    });

    saveTasks();
}

function addTask(status){

    let text=prompt("Enter Task");

    if(!text) return;

    tasks.push({
        id:Date.now(),
        text:text,
        status:status
    });

    renderTasks();
}

function editTask(id){

    let task=tasks.find(t=>t.id===id);

    let newText=prompt(
        "Edit Task",
        task.text
    );

    if(newText){
        task.text=newText;
        renderTasks();
    }
}

function deleteTask(id){

    tasks=tasks.filter(
        task=>task.id!==id
    );

    renderTasks();
}

function dragStart(e){
    e.dataTransfer.setData(
        "id",
        e.target.id
    );
}

document
.querySelectorAll(".task-list")
.forEach(column=>{

    column.addEventListener(
        "dragover",
        e=>e.preventDefault()
    );

    column.addEventListener(
        "drop",
        e=>{

            e.preventDefault();

            let id=Number(
                e.dataTransfer.getData("id")
            );

            let task=tasks.find(
                t=>t.id===id
            );

            task.status=column.id;

            renderTasks();
        }
    );
});

renderTasks();