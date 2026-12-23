/**
 * Included directly after each blocked content, see Consent.html. The page is cached and is the
 * same for all visitors, so check here if the visitor has accepted the cookie of this content.
 */
(function () {
    var script = document.currentScript;
    var cookie = script.getAttribute("data-cookie");
    var match = document.cookie.match(/(?:^|;\s*)waconcookiemanagement=([^;]*)/);
    var consent = match ? match[1].replace(/^setwcm/, "").split("ts")[0] : "";

    // Content without an assigned cookie (0) is only loaded after "accept all"
    if (consent !== "max" && (!(cookie > 0) || consent.split("c").indexOf(cookie) === -1)) {
        return;
    }

    // Remove the placeholder, i.e. everything between the <template> and this script
    var start = script.previousSibling;
    while (start && !(start.matches && start.matches("template.wcm-blocked"))) {
        start = start.previousSibling;
    }
    while (start && start !== script) {
        var next = start.nextSibling;
        start.parentNode.removeChild(start);
        start = next;
    }

    var content = script.getAttribute("data-content");
    if (document.readyState === "loading" && !script.async && !script.defer) {
        // Scripts run in the same order and at the same time as if they were part of the page,
        // so that e.g. handlers for DOMContentLoaded and document.write() work in them
        document.write(content);
    } else {
        // Inserted later, e.g. by AJAX or because a tool for optimization delays all scripts
        script.parentNode.insertBefore(document.createRange().createContextualFragment(content), script);
    }
})();
