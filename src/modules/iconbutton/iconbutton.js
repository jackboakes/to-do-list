import "./iconbutton.css";

function createIconButton({ iconSrc, size, label, tooltip = label}) {
    const icon = document.createElement("img");
    icon.src = iconSrc;
    icon.alt = "";

    const button = document.createElement("button");
    button.type = "button";
    button.classList.add("icon-btn", "hint--bottom", "hint--no-animate");
    button.dataset.hint = tooltip;
    button.setAttribute("aria-label", label);

    if(size === "large") {
        button.classList.add("icon-btn-large");
    }
    button.appendChild(icon);

    return button;
}

export { createIconButton };
