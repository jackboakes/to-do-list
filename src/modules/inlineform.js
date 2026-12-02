function createInlineForm({ placeholder, className, mount, onSubmit }) {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = placeholder;

    const form = document.createElement("form");
    if (className) {
        form.classList.add(className);
    }

    let closed = false;
    function close() {
        if (closed) return;
        closed = true;
        form.remove();
    }

    function submit() {
        if (closed) return;
        const name = input.value.trim();
        close();
        if (name) {
            onSubmit(name);
        }
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        submit();
    });

    input.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            close();
        }
    });

    input.addEventListener("blur", close);

    form.appendChild(input);
    mount(form);
    input.focus();

    return form;
}

export { createInlineForm };