import "./sidebar.css";
import addIcon from "../../icons/add_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import addFolderIcon from "../../icons/add_20dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import userAvatar from "../../images/user-avatar.jpg";
import { state, EVENTS } from "../state.js";
import { createIconButton } from "../iconbutton/iconbutton.js";
import { createInlineTextInput } from "../inlinefield/inlinefield.js";
import PubSub from 'pubsub-js';

function createTaskFolder(taskFolder) {
    const folderTitle = document.createElement("h2");
    folderTitle.textContent = taskFolder.title;
    folderTitle.classList.add("task-folder-title");

    const add = createIconButton({ iconSrc: addIcon, label: "Add Task", tooltip: "Add Task..." });

    const taskFolderRow = document.createElement("div");
    taskFolderRow.classList.add("task-folder-row");
    taskFolderRow.append(folderTitle, add);

    const taskList = document.createElement("div");
    taskList.classList.add("task-folder-tasks");
    taskList.append(...taskFolder.tasks.map(createTask));

    add.addEventListener("click", () => {
        createInlineTextInput({
            placeholder: "New Task...",
            mount: form => taskList.appendChild(form),
            onSubmit: title => {
                PubSub.publish(EVENTS.TASK_ADD, { taskFolder, title });
            },
        });
    });

    const folder = document.createElement("div");
    folder.classList.add("task-folder");
    folder.dataset.id = taskFolder.id;
    folder.append(taskFolderRow, taskList);

    return folder;
}

function createTask(task) {
    const sidebarTask = document.createElement("button");
    sidebarTask.type = "button";
    sidebarTask.classList.add("side-bar-task");
    sidebarTask.dataset.id = task.id;
    sidebarTask.textContent = task.title;
    sidebarTask.addEventListener("click", () => {
        PubSub.publish(EVENTS.TASK_SELECT, task);
    });

    return sidebarTask;
}

function createSideBar() {
    const header = document.createElement("header");
    const title = document.createElement("p");
    title.classList.add("side-bar-title");
    title.textContent = "Jack Boakes";
    const avatar = document.createElement("img");
    avatar.classList.add("side-bar-avatar");
    avatar.src = userAvatar;
    avatar.alt = "";
    avatar.width = 36;
    avatar.height = 36;
    header.append(avatar, title);

    const addFolderImg = document.createElement("img");
    addFolderImg.src = addFolderIcon;
    addFolderImg.alt = "";
    addFolderImg.width = 20;
    addFolderImg.height = 20;

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.classList.add("add-folder-btn");
    addButton.append(addFolderImg, "Add Folder");

    const sideBar = document.createElement("div");
    sideBar.classList.add("side-bar");
    sideBar.append(header, addButton);

    addButton.addEventListener("click", () => {
        createInlineTextInput({
            placeholder: "New Folder...",
            className: "task-folder",
            mount: form => sideBar.appendChild(form),
            onSubmit: title => {
                PubSub.publish(EVENTS.FOLDER_ADD, { title });
            },
        });
    });

    state.taskFolders.forEach((folder) => {
        sideBar.appendChild(createTaskFolder(folder));
    });

    return sideBar;
}

export { createSideBar };