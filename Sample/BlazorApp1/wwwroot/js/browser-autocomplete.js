(() => {
    const formControls = "input, select, textarea";

    function enableAutocomplete(node) {
        if (!(node instanceof Element)) {
            return;
        }

        if (node.matches(formControls)) {
            node.setAttribute("autocomplete", "on");
        }

        for (const control of node.querySelectorAll(formControls)) {
            control.setAttribute("autocomplete", "on");
        }
    }

    enableAutocomplete(document.documentElement);

    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            for (const node of mutation.addedNodes) {
                enableAutocomplete(node);
            }
        }
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });
})();
