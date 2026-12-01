import "./sidebar.css";
import addIcon from "../../icons/add_18dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import userAvatar from "../../images/user-avatar.jpg";
import { state, SIDEBAR_ADD_FOLDER, SIDEBAR_FOLDER, SIDEBAR_TASK } from "../state.js";
import PubSub from 'pubsub-js';

function createTaskFolder(taskFolder) {
    const folderTitle = document.createElement("h2");
    folderTitle.innerText = taskFolder.title;
    folderTitle.classList.add("task-folder-title");

    const icon = document.createElement("img");
    icon.src = addIcon;
    icon.alt = "";

    const add = document.createElement("button");
    add.classList.add("task-folder-add-btn", "hint--bottom", "hint--no-animate");
    add.dataset.hint = "Add Task...";
    add.setAttribute("aria-label", "Add Task");
    add.appendChild(icon);
    add.addEventListener("click", e => {
        PubSub.publish(SIDEBAR_FOLDER, { folder, taskFolder });
    });

    const taskFolderRow = document.createElement("div");
    taskFolderRow.classList.add("task-folder-row");
    taskFolderRow.append(folderTitle, add);

    const folder = document.createElement("div");
    folder.classList.add("task-folder");
    folder.dataset.id = taskFolder.id;

    folder.appendChild(taskFolderRow);
    return folder;
}

function createTask(task) {
    const title = document.createElement("p");
    title.innerText = `- ${task.title}`;

    const sidebarTask = document.createElement("div");
    sidebarTask.classList.add("side-bar-task");
    sidebarTask.dataset.id = task.id;
    sidebarTask.addEventListener("click", e => {
        PubSub.publish(SIDEBAR_TASK, task);
    });

    sidebarTask.append(title);
    return sidebarTask;
}

function createSideBar() {
    const header = document.createElement("header");
    const title = document.createElement("p");
    title.classList.add("side-bar-title");
    title.innerText = "Jack Boakes";
    const avatar = document.createElement("img");
    avatar.classList.add("side-bar-avatar");
    avatar.src = userAvatar;
    avatar.width = "36";
    header.append(avatar, title);

    const addButton = document.createElement("button");
    addButton.classList.add("add-folder-btn");
    addButton.innerText = "Add Folder";
    addButton.addEventListener("click", e =>{
        PubSub.publish(SIDEBAR_ADD_FOLDER);
    });

    const sideBar = document.createElement("div");
    sideBar.classList.add("side-bar");
    sideBar.append(header, addButton);

    state.taskFolders.forEach((folder) => {
        const taskFolder = createTaskFolder(folder);
        folder.tasks.forEach((task) => {
            taskFolder.appendChild(createTask(task));
        });
        sideBar.appendChild(taskFolder);
    });
    
    return sideBar;
}

export { createSideBar };