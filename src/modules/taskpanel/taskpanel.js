import "./taskpanel.css";
import addIcon from "../../icons/add_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import removeIcon from "../../icons/remove_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import upIcon from "../../icons/keyboard_arrow_up_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import downIcon from "../../icons/keyboard_arrow_down_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import trashIcon from "../../icons/delete_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg";

import { EVENTS } from "../state.js";
import { createIconButton } from "../iconbutton/iconbutton.js";
import { createInlineTextInput, createInlineTextArea } from "../inlinefield/inlinefield.js";
import PubSub from 'pubsub-js';

function createItem(item) {
    const itemTitle = document.createElement("h3");
    itemTitle.textContent = item.title;

    return itemTitle;
}

function createSubTask(subTask, onAdd, onUp, onDown, onRemove) {
    const taskTitle = document.createElement("h2");
    taskTitle.textContent = subTask.title;
    taskTitle.classList.add("task-panel-task-title");

    const taskTitleRow = document.createElement("div");
    taskTitleRow.classList.add("task-panel-subtask-title-row");

    const add = createIconButton(addIcon, "Add Item", "Add Item...");
    const up = createIconButton(upIcon, "Move Up");
    const down = createIconButton(downIcon, "Move Down");
    const remove = createIconButton(removeIcon, "Remove Subtask");

    const iconList = document.createElement("div");
    iconList.classList.add("task-panel-icon-list");
    iconList.append(add, up, down, remove);

    const itemContainer = document.createElement("div");
    itemContainer.classList.add("task-panel-item-container");
    itemContainer.append(...subTask.items.map(createItem));

    const newSubTask = document.createElement("div");
    newSubTask.classList.add("task-panel-task");

    add.addEventListener("click", () => onAdd(itemContainer));
    up.addEventListener("click", onUp);
    down.addEventListener("click", onDown);
    remove.addEventListener("click", onRemove);

    taskTitleRow.append(taskTitle, iconList);
    newSubTask.append(taskTitleRow, itemContainer);

    return newSubTask;
}

function createTaskPanel(task) {
    const title = document.createElement("h1");
    title.textContent = task.title;

    const trash = createIconButton(trashIcon, "Delete Task");
    trash.addEventListener("click", () =>{
        PubSub.publish(EVENTS.TASK_REMOVE, { task });
    });

    const titleRow = document.createElement("div");
    titleRow.classList.add("task-panel-title-row");
    titleRow.append(title, trash);

    const taskPanel = document.createElement("div");
    taskPanel.classList.add("task-panel");
    taskPanel.append(titleRow);

    if (task.description === "") {
        createInlineTextArea({
            placeholder: "Add a description...",
            mount: form => taskPanel.appendChild(form),
            onSubmit: description => {
                PubSub.publish(EVENTS.TASK_DESCRIPTION_SET, { task, description });
            },
        });
    }
    else {
        const description = document.createElement("p");
        description.textContent = task.description;
        taskPanel.appendChild(description);
    }

    task.subTasks.forEach(subTask => {
        const newSubTask = createSubTask(
            subTask,
            itemContainer => {
                createInlineTextInput({
                    placeholder: "New Item...",
                    mount: form => itemContainer.appendChild(form),
                    onSubmit: itemTitle => {
                        PubSub.publish(EVENTS.SUBTASK_ITEM_ADD, { task, subTask, title: itemTitle });
                    },
                });
            },
            () => {
                const direction = "up";
                PubSub.publish(EVENTS.SUBTASK_MOVE, { direction, task, subTask });
            },
            () => {
                const direction = "down";
                PubSub.publish(EVENTS.SUBTASK_MOVE, { direction, task, subTask });
            },
            () => {
                PubSub.publish(EVENTS.SUBTASK_REMOVE, { task, subTask });
            }
        );

        taskPanel.appendChild(newSubTask);
    });

    return taskPanel;
}

export { createTaskPanel };