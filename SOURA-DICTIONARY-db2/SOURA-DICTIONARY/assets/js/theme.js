
/* =========================================================
   SOURA DICTIONARY
   File: assets/js/theme.js
   Purpose: Theme selection and persistence
   ========================================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "soura_dictionary_theme";

    const AVAILABLE_THEMES = [
        "forest",
        "royal",
        "light",
        "dark",
        "ocean",
        "purple",
        "rose"
    ];

    const DEFAULT_THEME = "forest";

    const root = document.documentElement;

    function isValidTheme(theme) {
        return AVAILABLE_THEMES.includes(theme);
    }

    function getSavedTheme() {
        try {
            const savedTheme = localStorage.getItem(STORAGE_KEY);

            return isValidTheme(savedTheme)
                ? savedTheme
                : DEFAULT_THEME;
        } catch (error) {
            return DEFAULT_THEME;
        }
    }

    function applyTheme(theme, save = true) {
        if (!isValidTheme(theme)) {
            theme = DEFAULT_THEME;
        }

        root.setAttribute("data-theme", theme);

        if (save) {
            try {
                localStorage.setItem(STORAGE_KEY, theme);
            } catch (error) {
                console.warn("Theme preference could not be saved.");
            }
        }

        const selector = document.getElementById("themeSelect");

        if (selector) {
            selector.value = theme;
        }

        document.dispatchEvent(
            new CustomEvent("soura:themechange", {
                detail: { theme }
            })
        );
    }

    function initializeTheme() {
        applyTheme(getSavedTheme(), false);

        const selector = document.getElementById("themeSelect");

        if (selector) {
            selector.value = getSavedTheme();

            selector.addEventListener("change", function () {
                applyTheme(selector.value);
            });
        }
    }

    window.SouraTheme = Object.freeze({
        apply: applyTheme,
        get: getSavedTheme,
        available: AVAILABLE_THEMES
    });

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeTheme,
            { once: true }
        );
    } else {
        initializeTheme();
    }
})();
