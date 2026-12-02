import "./taskpanel.css";
import addIcon from "../../icons/add_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import removeIcon from "../../icons/remove_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import upIcon from "../../icons/keyboard_arrow_up_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import downIcon from "../../icons/keyboard_arrow_down_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";

import { state, TASKPANEL_TASK } from "../state.js";
import PubSub from 'pubsub-js';

function createItem(item) {
    const itemTitle = document.createElement("h3");
    itemTitle.innerText = item.title;

    return itemTitle;
}

function createIconButton(iconSrc, toolTipText) {
    const icon = document.createElement("img");
    icon.src = iconSrc;
    icon.alt = "";

    const button = document.createElement("button");
    button.classList.add("task-folder-add-btn", "hint--bottom", "hint--no-animate");
    button.dataset.hint = toolTipText;
    button.setAttribute("aria-label", "Add Item");
    button.appendChild(icon);

    return button;
}

function createSubTask(subTask, onAdd) {
    const taskTitle = document.createElement("h2");
    taskTitle.innerText = subTask.title;
    taskTitle.classList.add("task-panel-task-title");

    const taskTitleRow = document.createElement("div");
    taskTitleRow.classList.add("task-panel-task-title-row");

    const add = createIconButton(addIcon, "Add Item...");
    const up = createIconButton(upIcon, "Move Up");
    const down = createIconButton(downIcon, "Move Down");
    const remove = createIconButton(removeIcon, "Remove Item");
    

    const iconList = document.createElement("div");
    iconList.classList.add("task-panel-icon-list");

    iconList.append(add, up, down, remove);

    const newSubTask = document.createElement("div");
    newSubTask.classList.add("task-panel-task");

    add.addEventListener("click", () => onAdd(newSubTask));
    
    taskTitleRow.append(taskTitle, iconList);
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
        const itemContainer = document.createElement("div");
        itemContainer.classList.add("task-panel-item-container");
        itemContainer.append(...subTask.items.map(createItem));

        const newSubTask = createSubTask(subTask, () =>
            PubSub.publish(TASKPANEL_TASK, { task, subTask, itemContainer })
        );

        newSubTask.appendChild(itemContainer);
        taskView.appendChild(newSubTask);
    });

    document.querySelector(".main-panel").replaceChildren(taskView);
}

export { createTaskPanel };