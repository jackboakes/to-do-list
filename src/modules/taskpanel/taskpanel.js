import "./taskpanel.css";
import addIcon from "../../icons/add_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import { state, TASKPANEL_TASK } from "../state.js";
import PubSub from 'pubsub-js';

function createItem(item) {
    const itemTitle = document.createElement("h3");
    itemTitle.innerText = item.title;

    return itemTitle;
}

function createSubTask(subTask, onAdd) {
    const taskTitle = document.createElement("h2");
    taskTitle.innerText = subTask.title;
    taskTitle.classList.add("task-panel-task-title");

    const taskTitleRow = document.createElement("div");
    taskTitleRow.classList.add("task-panel-task-title-row");

    const icon = document.createElement("img");
    icon.src = addIcon;
    icon.alt = "";

    const add = document.createElement("button");
    add.classList.add("task-folder-add-btn", "hint--bottom", "hint--no-animate");
    add.dataset.hint = "Add Item...";
    add.setAttribute("aria-label", "Add Item");
    add.appendChild(icon);

    const newSubTask = document.createElement("div");
    newSubTask.classList.add("task-panel-task");

    add.addEventListener("click", () => onAdd(newSubTask));
    
    taskTitleRow.append(taskTitle, add);
    newSubTask.appendChild(taskTitleRow);

    return newSubTask;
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
        const newSubTask = createSubTask(subTask, () =>
            PubSub.publish(TASKPANEL_TASK, { task, subTask, newSubTask })
        );

        const itemContainer = document.createElement("div");
        itemContainer.classList.add("task-panel-item-container");
        itemContainer.append(...subTask.items.map(createItem));

        newSubTask.appendChild(itemContainer);
        taskView.appendChild(newSubTask);
    });

    document.querySelector(".main-panel").replaceChildren(taskView);
}

export { createTaskPanel };