function createInlineForm({ placeholder, className, mount, onSubmit }) {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = placeholder;

    const form = document.createElement("form");
    if (className) {
        form.classList.add(className);
    }

    let submitted = false;
    function submit() {
        if(!submitted) {
            submitted = true;
            const name = input.value.trim();
            form.remove();
            if(name) {
                onSubmit(name);
            }
        }
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        submit();
    });

    input.addEventListener("blur", submit);

    form.appendChild(input);
    mount(form);
    input.focus();

    return form;
}

export { createInlineForm };