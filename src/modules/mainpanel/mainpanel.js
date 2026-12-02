import "./mainpanel.css";

function createMainPanel() {
    const mainPanel = document.createElement("div");
    mainPanel.classList.add("main-panel");
    return mainPanel;
}

export { createMainPanel };