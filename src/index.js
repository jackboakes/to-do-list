import "./base.css";

import PubSub from 'pubsub-js';
import 'hint.css/hint.min.css';
import { state, SIDEBAR_ADD_FOLDER, SIDEBAR_FOLDER, SIDEBAR_TASK, TASKPANEL_TASK } from "./modules/state.js";
import { TaskFolder } from "./modules/taskfolder.js";
import { createSideBar } from "./modules/sidebar/sidebar.js";
import { createMainPanel } from "./modules/mainpanel/mainpanel.js";
import { createTaskPanel } from "./modules/taskpanel/taskpanel.js";
import { createInlineForm } from "./modules/inlineform.js";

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

    PubSub.subscribe(SIDEBAR_TASK, function(msg, data) {
        document.querySelector(".main-panel").replaceChildren(createTaskPanel(data));
    });

    PubSub.subscribe(SIDEBAR_FOLDER, (msg, data) => {
        createInlineForm({
            placeholder: "New Task...",
            mount: form => data.folder.appendChild(form),
            onSubmit: name => {
                data.taskFolder.addTask(name, "");
                document.querySelector(".side-bar").replaceWith(createSideBar());
            },
        });
    });

    PubSub.subscribe(TASKPANEL_TASK, (msg, data) => {
        createInlineForm({
            placeholder: "New Item...",
            mount: form => data.itemContainer.appendChild(form),
            onSubmit: name => {
                data.subTask.addItem(name);
                createTaskPanel(data.task);
            },
        });
    });

    PubSub.subscribe(SIDEBAR_ADD_FOLDER, () => {
        createInlineForm({
            placeholder: "New Folder...",
            className: "task-folder",
            mount: form => document.querySelector(".side-bar").appendChild(form),
            onSubmit: name => {
                state.taskFolders.push(new TaskFolder(name));
                document.querySelector(".side-bar").replaceWith(createSideBar());
            },
        });
    });

    const content = document.querySelector("#content");
    const mainPanel = createMainPanel();
    mainPanel.replaceChildren(createTaskPanel(stringBow));
    content.append(createSideBar(), mainPanel);
}

initialise();

