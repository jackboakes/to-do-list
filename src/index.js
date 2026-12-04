import "./base.css";

import PubSub from 'pubsub-js';
import 'hint.css/hint.min.css';
import { state, EVENTS } from "./modules/state.js";
import { TaskFolder } from "./modules/taskfolder.js";
import { createSideBar } from "./modules/sidebar/sidebar.js";
import { createMainPanel } from "./modules/mainpanel/mainpanel.js";
import { createTaskPanel } from "./modules/taskpanel/taskpanel.js";

function initialise() {
    const today = new TaskFolder("Today");
    today.addTask("Partake in the day", "Keep today simple. Check in with yourself and take a moment to manage your stress.");

    const stringBow = today.addTask("String Odysseus Bow", "");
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

    const content = document.querySelector("#content");
    const mainPanel = createMainPanel();
    mainPanel.replaceChildren(createTaskPanel(stringBow));
    content.append(createSideBar(), mainPanel);

    PubSub.subscribe(EVENTS.TASK_SELECT, (msg, task) => {
        mainPanel.replaceChildren(createTaskPanel(task));
    });

    PubSub.subscribe(EVENTS.TASK_ADD, (msg, { taskFolder, title }) => {
        taskFolder.addTask(title, "");
        document.querySelector(".side-bar").replaceWith(createSideBar());
    });

    PubSub.subscribe(EVENTS.SUBTASK_ITEM_ADD, (msg, { task, subTask, title }) => {
        subTask.addItem(title);
        mainPanel.replaceChildren(createTaskPanel(task));
    });

    PubSub.subscribe(EVENTS.FOLDER_ADD, (msg, { title }) => {
        state.taskFolders.push(new TaskFolder(title));
        document.querySelector(".side-bar").replaceWith(createSideBar());
    });

    PubSub.subscribe(EVENTS.SUBTASK_REMOVE, (msg, { task, subTask}) => {
        task.removeSubTask(subTask.id);
        mainPanel.replaceChildren(createTaskPanel(task));
    });

    PubSub.subscribe(EVENTS.TASK_DESCRIPTION_SET, (msg, { task, description }) => {
        task.description = description;
        mainPanel.replaceChildren(createTaskPanel(task));
    });

    PubSub.subscribe(EVENTS.SUBTASK_MOVE, (msg, { direction, task, subTask }) => {
        task.moveSubTask(subTask.id, direction);
        mainPanel.replaceChildren(createTaskPanel(task));
    });

    PubSub.subscribe(EVENTS.TASK_REMOVE, (msg, { task }) => {
        let nextTask = null;

        state.taskFolders.forEach(folder => {
            if (folder.tasks.includes(task)) {
                folder.removeTask(task.id);
                nextTask = folder.tasks[0] || null;
            }
        });

        if (!nextTask) {
            const nextFolder = state.taskFolders.find(folder => !folder.empty());
            nextTask = nextFolder?.tasks[0] || null;
        }

        document.querySelector(".side-bar").replaceWith(createSideBar());
        if (nextTask) {
            mainPanel.replaceChildren(createTaskPanel(nextTask));
        } else {
            mainPanel.replaceChildren();
        }
    });

    PubSub.subscribe(EVENTS.SUBKTASK_ADD, (msg, { task, title }) => {
        task.addSubTask(title);
        mainPanel.replaceChildren(createTaskPanel(task));
        document.querySelector(".side-bar").replaceWith(createSideBar());
    });

    PubSub.subscribe(EVENTS.TASK_DATE_SET, (msg, { task, date }) => {
        task.setDate(date);
        mainPanel.replaceChildren(createTaskPanel(task));
    });
}

initialise();

