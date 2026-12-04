import "./inlinefield.css";

function createInlineField({ control, className, mount, onSubmit, keepOpenWhenEmpty }) {
    const form = document.createElement("form");
    if (className) form.classList.add(className);

    let closed = false;
    function close() {
        if (closed) return;
        closed = true;
        form.remove();
    }

    function submit() {
        if (closed) return;
        const value = control.value.trim();
        if (!value) return;
        close();
        onSubmit(value);
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        submit();
    });

    control.addEventListener("keydown", e => {
        if (e.key === "Escape") close();
    });

    control.addEventListener("blur", () => {
        if (control.value.trim()) submit();
        else if (!keepOpenWhenEmpty) close();
    });

    form.appendChild(control);
    mount(form);
    control.focus();

    return { form, submit, close };
}

function createInlineTextInput({ placeholder, className, mount, onSubmit }) {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = placeholder;

    return createInlineField({
        control: input,
        className,
        mount,
        onSubmit,
        keepOpenWhenEmpty: false,
    }).form;
}

function createInlineTextArea({ placeholder, className, mount, onSubmit }) {
    const textarea = document.createElement("textarea");
    textarea.placeholder = placeholder;
    textarea.rows = 1;

    const { form, submit } = createInlineField({
        control: textarea,
        className,
        mount,
        onSubmit,
        keepOpenWhenEmpty: true,
    });

    textarea.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
        }
    });

    return form;
}

function createInlineDateInput({ className, mount, onSubmit, min, max, value }) {
    const input = document.createElement("input");
    input.type = "date";
    if (min) input.min = min;
    if (max) input.max = max;
    if (value) input.value = value;

    const { form } = createInlineField({
        control: input,
        className,
        mount,
        onSubmit,
        keepOpenWhenEmpty: false,
    });

    input.showPicker();

    return form;
}

export { createInlineTextInput, createInlineTextArea, createInlineDateInput, };
