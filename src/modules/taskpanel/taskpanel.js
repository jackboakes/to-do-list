import "./taskpanel.css";
import { state, TASKPANEL_TASK } from "../state.js";
import PubSub from 'pubsub-js';

function createItem(item) {
    const itemTitle = document.createElement("h3");
    itemTitle.innerHTML = item.title;

    return itemTitle;
}

function createTask(task) {
    const taskTitle = document.createElement("h2");
    taskTitle.innerText = task.title;
    taskTitle.classList.add("task-panel-task-title");

    const newTask = document.createElement("div");
    newTask.classList.add("task-panel-task");
    newTask.appendChild(taskTitle);
    return newTask;
}

function createTaskPanel(task) {
    const title = document.createElement("h1");
    title.innerText = task.title;
    const description = document.createElement("p");
    description.innerText = task.description;

    const taskView = document.createElement("div");
    taskView.classList.add("task-panel");
    taskView.append(title, description);

    task.subTasks.forEach((subTask) => {
        const newSubTask = createTask(subTask);
        newSubTask.addEventListener("click", e => {
            PubSub.publish(TASKPANEL_TASK, {task, subTask, newSubTask });
        });
        
        taskView.appendChild(newSubTask);
        newSubTask.after(...subTask.items.map(createItem));
    });

    document.querySelector(".main-panel").innerText = "";
    document.querySelector(".main-panel").appendChild(taskView);
}

export { createTaskPanel };