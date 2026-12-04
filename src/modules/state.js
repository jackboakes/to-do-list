const state = {
    taskFolders: [],
};

const EVENTS = {
    FOLDER_ADD: "folder:add",
    TASK_ADD: "task:add",
    TASK_REMOVE: "task:remove",
    TASK_SELECT: "task:select",
    TASK_DESCRIPTION_SET: "task-description:set",
    TASK_DATE_SET: "task-date:set",
    SUBKTASK_ADD: "subtask:add",
    SUBTASK_MOVE: "subtask:move",
    SUBTASK_REMOVE: "subtask:remove",
    SUBTASK_ITEM_ADD: "subtask-item:add",
};

export { state, EVENTS };
