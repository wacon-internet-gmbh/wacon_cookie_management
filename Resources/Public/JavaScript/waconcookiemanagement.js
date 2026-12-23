// Keeps all functions and variables private: names like setCookie() are common and
// must not replace functions of other scripts on the website (or be replaced by them)
(function () {

var wert = "";

/**
 * Returns all matching elements as array, inside of root if given
 */
function findAll(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
}

function show(element) {
    if (element.style.display === "none") {
        element.style.display = "";
    }
    // Hidden by the stylesheet
    if (window.getComputedStyle(element).display === "none") {
        element.style.display = "block";
    }
}

function hide(element) {
    element.style.display = "none";
}

/**
 * Sets the state of switches, both for the display and for screen readers
 */
function setSwitches(switches, isOn) {
    switches.forEach(function (element) {
        element.classList.remove(isOn ? "cookie-off" : "cookie-on");
        element.classList.add(isOn ? "cookie-on" : "cookie-off");
        element.setAttribute("aria-checked", isOn);
    });
}

function isSwitchedOn(element) {
    return element.classList.contains("cookie-on");
}

function onClick(selector, handler) {
    findAll(selector).forEach(function (element) {
        element.addEventListener("click", handler);
    });
}

/**
 * Stores the choice of the visitor. The lifetime in days comes from the plugin or
 * TypoScript, overridden templates without the attribute use the default of one year.
 */
function setConsentCookie(cvalue) {
    var box = document.querySelector(".waconcookiemanagement");
    var days = box ? parseInt(box.getAttribute("data-cookielifetime"), 10) : 0;
    if (!(days > 0)) {
        days = 365;
    }
    document.cookie = "waconcookiemanagement=setwcm" + cvalue + "ts" + Date.now() + ";max-age=" + days * 24 * 60 * 60 + ";path=/";
}

function getCookie(cname) {
    var name = cname + "=";
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}


function reloadCookies()
{
    history.go(0);
}

/**
 * Deletes the choice of the visitor if it was made before the date in the plugin,
 * so that the visitor is asked again
 */
function deleteOutdatedConsent() {
    var time = parseInt(getCookie("waconcookiemanagement").split("ts")[1], 10);
    findAll(".wcm-change").forEach(function (element) {
        if (time < element.getAttribute("data-change") * 1000) {
            deleteCookie("waconcookiemanagement");
        }
    });
}

function loadCookies()
{
    wert = getCookie("waconcookiemanagement").split("ts")[0];
    if (wert == "setwcmmax") {
        setSwitches(findAll(".cookiecat, .cookie-id"), true);
    } else {
        wert.split("c").forEach(function (val) {
            setSwitches(findAll(".cookie-id").filter(function (element) {
                return element.classList.contains("cookie" + val);
            }), true);
        });
        // A category is active as long as one of its cookies is
        findAll(".waconcookiemanagement .cookiecat").forEach(function (element) {
            setSwitches([element], findAll(".cookie-id", element.parentNode).some(isSwitchedOn));
        });
    }
    // The cookie list only displays the state, so it has a text instead of a switch
    findAll(".cookie-infolist .cookie-on[data-on]").forEach(function (element) {
        element.setAttribute("aria-label", element.getAttribute("data-on"));
        element.removeAttribute("aria-checked");
    });
}
/**
 * Splits the "Cookie name" field of a cookie record into patterns.
 * Names are separated by comma, semicolon or whitespace. "*" and placeholders
 * like <id> or [id] stand for any characters, e.g. "_ga, _ga_*, _gat_<id>".
 */
function getCookiePatterns(cookienames) {
    var patterns = [];
    (cookienames || "").replace(/<[^>]*>|\[[^\]]*\]/g, "*").split(/[,;\s]+/).forEach(function (name) {
        // Ignore entries that would match (nearly) every cookie
        if (name.replace(/\*/g, "").length < 2) {
            return;
        }
        var regex = name.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*+/g, ".*");
        patterns.push(new RegExp("^" + regex + "$"));
    });
    return patterns;
}

function matchesCookiePattern(cname, patterns) {
    return patterns.some(function (pattern) {
        return pattern.test(cname);
    });
}

/**
 * A cookie can only be deleted with the domain and path it was set with. Both
 * are not readable, so try all that are possible for the current page.
 */
function deleteCookie(cname) {
    var domains = [""];
    var hostparts = location.hostname.split(".");
    while (hostparts.length > 1) {
        domains.push(";domain=" + hostparts.join("."));
        hostparts.shift();
    }
    var paths = ["/"];
    var path = "";
    location.pathname.split("/").forEach(function (part) {
        if (part !== "") {
            path += "/" + part;
            paths.push(path, path + "/");
        }
    });
    domains.forEach(function (domain) {
        paths.forEach(function (path) {
            document.cookie = cname + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;max-age=0;path=" + path + domain;
        });
    });
}

/**
 * Deletes the cookies of all cookie records the visitor has not accepted.
 * Does nothing as long as the visitor has not made a choice.
 */
function deleteRefusedCookies() {
    var consent = getCookie("waconcookiemanagement").split("ts")[0];
    if (consent == "" || consent == "setwcmmax") {
        return;
    }
    var accepted = consent.split("c");
    var keep = [/^waconcookiemanagement$/];
    var refused = [];
    findAll(".waconcookiemanagement .cookie-info").forEach(function (info) {
        var uid = (info.className.match(/cookieinfo-(\d+)/) || [])[1];
        var patterns = getCookiePatterns(info.getAttribute("data-cookienames"));
        // Necessary cookies have no switch
        if (!info.querySelector(".cookie-id") || accepted.indexOf(uid) !== -1) {
            keep = keep.concat(patterns);
        } else {
            refused = refused.concat(patterns);
        }
    });
    document.cookie.split(";").forEach(function (cookie) {
        var cname = cookie.split("=")[0].trim();
        if (matchesCookiePattern(cname, refused) && !matchesCookiePattern(cname, keep)) {
            deleteCookie(cname);
        }
    });
}

/**
 * Loads the Google Tag Manager with Consent Mode v2, see renderGoogleTagManager() in
 * CookieController. Nothing is sent to Google until the visitor has accepted a cookie
 * with a Google consent type. The page is reloaded after each choice, so there is no
 * need to report a change on the same page.
 */
function loadGoogleTagManager() {
    var element = document.querySelector(".wcm-gtm");
    if (!element) {
        return;
    }
    var cookies = JSON.parse(element.getAttribute("data-consent"));
    var consent = getCookie("waconcookiemanagement").split("ts")[0];
    var accepted = consent.split("c");
    var denied = {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied"
    };
    var choice = Object.assign({}, denied);
    var isGranted = false;
    Object.keys(cookies).forEach(function (uid) {
        if (consent != "setwcmmax" && accepted.indexOf(uid) === -1) {
            return;
        }
        cookies[uid].forEach(function (type) {
            choice[type] = "granted";
            isGranted = true;
        });
    });
    if (!isGranted) {
        return;
    }

    window.dataLayer = window.dataLayer || [];
    // Google only accepts the "arguments" object here, not an array
    function gtag() {
        window.dataLayer.push(arguments);
    }
    gtag("consent", "default", denied);
    gtag("consent", "update", choice);
    window.dataLayer.push({"gtm.start": Date.now(), event: "gtm.js"});
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + element.getAttribute("data-id");
    document.head.appendChild(script);
}

/**
 * Returns the cookie box as native <dialog>, which keeps the keyboard focus inside
 * the box. Overridden templates may still use <section>, so replace that element.
 */
function getCookieDialog() {
    var box = document.querySelector(".waconcookiemanagement");
    if (!box || box.matches("dialog")) {
        return box;
    }
    var dialog = document.createElement("dialog");
    Array.prototype.forEach.call(box.attributes, function (attribute) {
        dialog.setAttribute(attribute.name, attribute.value);
    });
    while (box.firstChild) {
        dialog.appendChild(box.firstChild);
    }
    box.parentNode.replaceChild(dialog, box);
    findAll(".cookie-acc, .cookieclose", dialog).forEach(function (element) {
        if (!element.matches("button")) {
            element.setAttribute("role", "button");
        }
    });
    return dialog;
}

/**
 * Shows the floating button, see renderFloatingButton() in CookieController. It is moved to
 * the end of the page, because parent elements of the plugin may be hidden or transformed.
 */
function showFloatingButton() {
    findAll(".wcm-floating").forEach(function (button, index) {
        // Only one button if the page contains the plugin several times
        if (index > 0) {
            button.parentNode.removeChild(button);
            return;
        }
        button.style.setProperty("--wcm-side", button.getAttribute("data-side") + "px");
        button.style.setProperty("--wcm-bottom", button.getAttribute("data-bottom") + "px");
        document.body.appendChild(button);
        button.hidden = false;
    });
}

function init() {
    // Is null on pages that only contain links to the cookie box or blocked content
    var dialog = getCookieDialog();
    var menu = document.getElementById("CookieBox");
    var opener = null;
    // The first choice must not be skipped, neither by the close button nor by Escape
    var closable = true;

    function openDialog() {
        if (!dialog) {
            return;
        }
        show(dialog);
        // Browsers without support for <dialog> show the box without focus trap
        if (dialog.showModal && !dialog.open) {
            dialog.showModal();
        }
    }

    function closeDialog() {
        if (!dialog) {
            return;
        }
        hide(dialog);
        if (dialog.open) {
            dialog.close();
        }
        if (opener) {
            opener.focus();
            opener = null;
        }
    }

    // Shows the first page (".intro") or the individual settings (".box-cookie-management")
    function showPage(page) {
        if (!dialog) {
            return;
        }
        var isIntro = page == ".intro";
        findAll(".intro", dialog).forEach(isIntro ? show : hide);
        findAll(".box-cookie-management, .cookie-fix", dialog).forEach(isIntro ? hide : show);
        if (menu) {
            menu.scrollTop = 0;
        }
        var title = dialog.querySelector(page + " .h2");
        if (title && title.id) {
            dialog.setAttribute("aria-labelledby", title.id);
        }
    }

    function focusButton(selector) {
        var button = document.querySelector(".waconcookiemanagement " + selector);
        if (button) {
            button.focus();
        }
    }

    function focusSettingsTitle() {
        var title = dialog && dialog.querySelector(".box-cookie-management .h2");
        if (title) {
            title.setAttribute("tabindex", -1);
            title.focus();
        }
    }

    if (dialog) {
        document.body.insertBefore(dialog, document.body.firstChild);
    }
    showFloatingButton();
    deleteOutdatedConsent();
    loadCookies();
    deleteRefusedCookies();
    // After deleteOutdatedConsent(), so that an outdated choice does not count
    loadGoogleTagManager();
    if (wert == "" && !document.querySelector(".waconcookiemanagement.firsthidden")) {
        closable = false;
        findAll(".cookieclose").forEach(hide);
        openDialog();
        focusButton(".cookie-accept");
    }

    onClick(".cookie-set-direct", function (event) {
        event.preventDefault();
        wert = getCookie("waconcookiemanagement").split("ts")[0] + "c" + this.getAttribute("data-id");
        setConsentCookie(wert);
        reloadCookies();
    });

    onClick(".cookie-set, .wcm-floating", function (event) {
        event.preventDefault();
        var isContent = this.classList.contains("cookiecontent");
        showPage(isContent ? ".box-cookie-management" : ".intro");
        opener = this;
        openDialog();
        if (!isContent) {
            focusButton(".cookie-accept");
            return;
        }
        // Show the cookie of the blocked content and switch it on
        var infoClass = "cookieinfo-" + this.getAttribute("data-id");
        var switches = [];
        findAll(".waconcookiemanagement .box-cookie-management .cookie-info").forEach(function (info) {
            if (!info.classList.contains(infoClass)) {
                return;
            }
            show(info.parentNode);
            if (info.parentNode.previousElementSibling) {
                hide(info.parentNode.previousElementSibling);
            }
            switches = switches.concat(findAll(".cookie-id", info));
        });
        setSwitches(switches, true);
        if (switches.length) {
            switches[0].focus();
        } else {
            focusSettingsTitle();
        }
    });

    onClick(".cookie-save", function (event) {
        event.preventDefault();
        wert = "";
        findAll(".cookie-info").forEach(function (info) {
            if (findAll(".cookie-id", info).some(isSwitchedOn)) {
                wert += "c" + info.className.split("-")[2];
            }
        });
        if (wert == "") {
            wert = "min";
        }
        setConsentCookie(wert);
        reloadCookies();
    });

    onClick(".cookie-accept", function (event) {
        event.preventDefault();
        setConsentCookie("max");
        reloadCookies();
    });

    onClick(".cookie-refuse", function (event) {
        event.preventDefault();
        setConsentCookie("min");
        reloadCookies();
    });

    onClick(".cookie-management", function (event) {
        event.preventDefault();
        showPage(".box-cookie-management");
        focusSettingsTitle();
    });

    onClick(".cookieback", function (event) {
        event.preventDefault();
        showPage(".intro");
        focusButton(".cookie-management");
    });

    // Switch of a category, also changes all cookies of the category
    onClick(".cookiecat", function (event) {
        event.preventDefault();
        var isOn = !this.classList.contains("cookie-off");
        setSwitches(findAll(isOn ? ".cookie-on" : ".cookie-off", this.parentNode), !isOn);
    });

    // Switch of a single cookie, the category is active as long as one of its cookies is
    onClick(".cookie-info .cookie-id", function (event) {
        event.preventDefault();
        var list = this.parentNode.parentNode;
        var isOn = !this.classList.contains("cookie-off");
        setSwitches([this], !isOn);
        if (!isOn || !findAll(".cookie-id", list).some(isSwitchedOn)) {
            setSwitches(findAll(".cookiecat", list.parentNode), !isOn);
        }
    });

    onClick(".cookie-acc", function (event) {
        event.preventDefault();
        var isOpening = this.classList.contains("info-show");
        if (this.nextElementSibling) {
            (isOpening ? show : hide)(this.nextElementSibling);
        }
        this.classList.remove(isOpening ? "info-show" : "info-hide");
        this.classList.add(isOpening ? "info-hide" : "info-show");
        this.setAttribute("aria-expanded", isOpening);
        this.innerHTML = this.getAttribute(isOpening ? "data-hide" : "data-show") + '<span class="arrow ' + (isOpening ? "up" : "down") + '"></span>';
    });

    onClick(".cookieclose", closeDialog);

    // Click next to the box. Uses the path of the event, because the clicked element
    // may already be replaced, e.g. the arrow in the "show/hide" links
    onClick(".waconcookiemanagement", function (event) {
        if (getCookie("waconcookiemanagement") != "" && menu && menu.getClientRects().length && event.composedPath().indexOf(menu) === -1) {
            closeDialog();
        }
    });

    if (dialog) {
        // Also reached if the browser closes the dialog itself, e.g. with Escape
        dialog.addEventListener("close", closeDialog);

        dialog.addEventListener("cancel", function (event) {
            if (!closable) {
                event.preventDefault();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (!dialog || !dialog.open) {
            return;
        }
        // Chrome closes the dialog on the second Escape, even if "cancel" is prevented
        if (event.key === "Escape" && !closable) {
            event.preventDefault();
        }
        // Holding down Enter on the link to the cookie box must not press "accept all"
        if (event.key === "Enter" && event.repeat) {
            event.preventDefault();
        }
    });

    // Enter and Space for everything that acts as a button but is not a native one
    document.addEventListener("keydown", function (event) {
        var element = event.target;
        if ((event.key !== "Enter" && event.key !== " ") || !element.matches || element.matches("button")) {
            return;
        }
        if (!element.matches(".cookie-set, .cookie-set-direct, .waconcookiemanagement [role=button], .waconcookiemanagement [role=switch]")) {
            return;
        }
        event.preventDefault();
        if (!event.repeat) {
            element.click();
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}

})();
