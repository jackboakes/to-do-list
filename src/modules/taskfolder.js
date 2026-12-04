class SubTaskItem {
    title;
    constructor(title) {
        this.id = crypto.randomUUID();
        this.title = title;
    }
}

class SubTask {
    title;
    checked = false;
    items = [];
    id;
    constructor(title) {
        this.id = crypto.randomUUID();
        this.title = title;
    }

    addItem(title) {
        const item = new SubTaskItem(title);
        this.items.push(item);
        return item;
    }
}

class Task {
    title;
    description;
    subTasks = [];
    date = "";
    constructor(title, description) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.description = description;
    }

    addSubTask(title) {
        const subTask = new SubTask(title);
        this.subTasks.push(subTask);
        return subTask;
    }

    removeSubTask(id) {
        this.subTasks = this.subTasks.filter(subTask => subTask.id !== id);
    }

    moveSubTask(id, direction) {
        const idx = this.subTasks.findIndex(subTask => subTask.id === id);
        if (idx !== -1) {
            const length = this.subTasks.length;
            const move = direction === "up" ? -1 : 1;
            const target = (idx + move + length) % length;

            [this.subTasks[idx], this.subTasks[target]] = [this.subTasks[target], this.subTasks[idx]];
        }
    }

    setDate(newDate) {
        this.date = newDate;
    }
}

class TaskFolder {
    tasks = [];
    title;
    constructor(title) {
        this.id = crypto.randomUUID();
        this.title = title;
    }

    addTask(title, description) {
        const task = new Task(title, description);
        this.tasks.push(task);
        return task;
    }

    removeTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }

    empty() {
        return (this.tasks.length < 1);
    }
}




export { TaskFolder };