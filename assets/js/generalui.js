(function () {
    var menuToggle = document.getElementById("menuToggle");
    var drawer = document.getElementById("siteDrawer");
    var drawerClose = document.getElementById("drawerClose");
    var searchToggle = document.getElementById("searchToggle");
    var searchPanel = document.getElementById("siteSearchPanel");
    var searchInput = document.getElementById("siteSearchInput");

    if (menuToggle && drawer && drawerClose) {
        var drawerCloseTimer;

        var closeDrawer = function () {
            if (!drawer.open || drawer.classList.contains("is-closing")) {
                return;
            }

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                drawer.close();
                return;
            }

            drawer.classList.add("is-closing");
            drawerCloseTimer = window.setTimeout(function () {
                if (drawer.open) {
                    drawer.close();
                }
            }, 500);
        };

        menuToggle.addEventListener("click", function () {
            drawer.showModal();
            menuToggle.setAttribute("aria-expanded", "true");
            drawerClose.focus();
        });

        drawerClose.addEventListener("click", function () {
            closeDrawer();
        });

        drawer.addEventListener("close", function () {
            window.clearTimeout(drawerCloseTimer);
            drawer.classList.remove("is-closing");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.focus();
        });

        drawer.addEventListener("animationend", function (event) {
            if (event.target === drawer && event.animationName === "drawer-slide-out") {
                drawer.close();
            }
        });

        drawer.addEventListener("click", function (event) {
            if (event.target === drawer) {
                closeDrawer();
            }
        });

        drawer.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                event.preventDefault();
                closeDrawer();
            }
        });

        drawer.addEventListener("cancel", function (event) {
            event.preventDefault();
            closeDrawer();
        });
    }

    if (searchToggle && searchPanel && searchInput) {
        var closeSearch = function (restoreFocus) {
            searchToggle.setAttribute("aria-expanded", "false");
            searchToggle.setAttribute("aria-label", "Open site search");
            searchPanel.hidden = true;
            searchInput.blur();
            if (restoreFocus) {
                searchToggle.focus();
            }
        };

        searchToggle.addEventListener("click", function () {
            var isOpen = searchToggle.getAttribute("aria-expanded") === "true";
            if (!isOpen) {
                searchToggle.setAttribute("aria-expanded", "true");
                searchToggle.setAttribute("aria-label", "Close site search");
                searchPanel.hidden = false;
                searchInput.focus();
            } else {
                closeSearch(false);
            }
        });

        document.addEventListener("pointerdown", function (event) {
            if (
                searchToggle.getAttribute("aria-expanded") === "true"
                && !searchPanel.contains(event.target)
                && !searchToggle.contains(event.target)
            ) {
                closeSearch(false);
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && searchToggle.getAttribute("aria-expanded") === "true") {
                closeSearch(true);
            }
        });
    }

    document.querySelectorAll("[data-open-contact]").forEach(function (button) {
        button.addEventListener("click", function () {
            if (drawer && drawer.open) {
                drawer.close();
                if (menuToggle) {
                    menuToggle.focus();
                }
            }

            var contactTrigger = document.getElementById("contactTrigger");
            if (contactTrigger && contactTrigger !== button) {
                contactTrigger.click();
            }
        });
    });
}());
