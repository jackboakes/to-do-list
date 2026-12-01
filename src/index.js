import "./base.css";

import PubSub from 'pubsub-js';
import 'hint.css/hint.min.css';
import { state, SIDEBAR_ADD_FOLDER, SIDEBAR_FOLDER, SIDEBAR_TASK, TASKPANEL_TASK } from "./modules/state.js";
import { TaskFolder } from "./modules/taskfolder.js";
import { createSideBar } from "./modules/sidebar/sidebar.js";
import { createMainPanel } from "./modules/mainpanel/mainpanel.js";
import { createTaskPanel } from "./modules/taskpanel/taskpanel.js";

function initialise() {
    const today = new TaskFolder("Today");
    today.addTask("Partake in the day", "Keep today simple. Check in with yourself and take a moment to manage your stress.");

    const stringBow = today.addTask("String Odysseus Bow", "String the bow to win back your wife Penelope.");
    stringBow.addSubTask("Take the bow into your hands");
    stringBow.addSubTask("Inspect and prepare the bow");
    stringBow.addSubTask("Bend the bow with ease");
    stringBow.addSubTask("String the bow successfully");
    stringBow.addSubTask("Draw the bowstring back");

    today.addTask("Make Paper Crane", "");
    today.addTask("Throw Party for Camel", "");
    state.taskFolders.push(today);

    const hobbies = new TaskFolder("Hobbies");
    hobbies.addTask("Listen to Geese", "");
    hobbies.addTask("Degrease the Steering Wheel", "");
    hobbies.addTask("Clean Musket", "");
    state.taskFolders.push(hobbies);

    PubSub.subscribe(SIDEBAR_FOLDER, function(msg, data) {
        const taskNameInput = document.createElement("input");
        taskNameInput.type = "text";
        taskNameInput.placeholder = "New Task...";

        const taskNameForm = document.createElement("form");
        taskNameForm.addEventListener("submit", e =>
        {
            e.preventDefault();
            const name = taskNameInput.value.trim();
            taskNameForm.remove();

            if (name) {
                data.taskFolder.addTask(name, "");
                document.querySelector(".side-bar").replaceWith(createSideBar());
            }
        });

        taskNameForm.appendChild(taskNameInput);
        data.folder.appendChild(taskNameForm);
        taskNameInput.focus();
    });

    PubSub.subscribe(SIDEBAR_TASK, function(msg, data) {
        createTaskPanel(data);
    });

    PubSub.subscribe(TASKPANEL_TASK, function(msg, data) {
        const subTaskInput = document.createElement("input");
        subTaskInput.type = "text";
        subTaskInput.placeholder = "New Item...";

        const subTaskForm = document.createElement("form");
        subTaskForm.addEventListener("submit", e => {
            e.preventDefault();
            const name = subTaskInput.value.trim();
            subTaskForm.remove();

            if(name) {
                data.subTask.addItem(name);
                createTaskPanel(data.task);
            }
        });

        subTaskForm.appendChild(subTaskInput);
        data.newSubTask.insertAdjacentElement("afterend", subTaskForm);
        subTaskInput.focus();
    });

    PubSub.subscribe(SIDEBAR_ADD_FOLDER, function(msg) {
        const folderNameInput = document.createElement("input");
        folderNameInput.type = "text";
        folderNameInput.placeholder = "New Folder...";

        const folderNameForm = document.createElement("form");
        folderNameForm.classList.add("task-folder");
        folderNameForm.addEventListener("submit", e => {
            e.preventDefault();
            const name = folderNameInput.value.trim();
            folderNameForm.remove();

            if(name) {
                state.taskFolders.push(new TaskFolder(name));
                document.querySelector(".side-bar").replaceWith(createSideBar());
            }
        });

        folderNameForm.appendChild(folderNameInput);
        folderNameForm.focus();
        document.querySelector(".side-bar").appendChild(folderNameForm);
    });

    document.querySelector("#content").appendChild(createSideBar());
    createMainPanel();
    createTaskPanel(stringBow);
}

initialise();

