/* GeneralUI: theme toggle. No dependencies. HTMX-safe (uses event delegation). */
(function () {
	"use strict";
	var KEY = "gui-theme";
	var root = document.documentElement;

	function stored() {
		try { return localStorage.getItem(KEY); } catch (e) { return null; }
	}

	function current() {
		var t = root.getAttribute("data-theme");
		if (t) return t;
		return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	}

	function setTheme(theme) {
		root.setAttribute("data-theme", theme);
		try { localStorage.setItem(KEY, theme); } catch (e) {}
	}

	// Apply saved choice immediately (load this script in <head> to avoid a flash)
	var saved = stored();
	if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

	// Any element with [data-theme-toggle] flips the theme, including HTMX-swapped ones
	document.addEventListener("click", function (e) {
		var el = e.target.closest("[data-theme-toggle]");
		if (!el) return;
		setTheme(current() === "dark" ? "light" : "dark");
	});

	window.GeneralUI = { setTheme: setTheme, getTheme: current };
})();
