function setCookie(cname, cvalue, exdays) {
    var d = new Date();
    var maxage = "max-age=" + 24 * 60 * 60 * 365;
    document.cookie = cname + "=setwcm" + cvalue + "ts" + Date.now() + ";" + maxage + ";path=/";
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

function loadCookies()
{
    var res = getCookie("waconcookiemanagement");
    resc = res.split("ts");
    wert = resc[0];
    params = [];
    if (wert == "setwcmmax") {
        $(".cookiecat, .cookie-id").addClass('cookie-on').removeClass('cookie-off').attr('aria-checked', true);
        params['max'] =1;
    } else {
        res = wert.split("c");
        jQuery.each(res, function (i, val) {
            if (val == 'max') {
            } else {
                $(".cookie-id.cookie" + val).addClass('cookie-on');
                $(".cookie-id.cookie" + val).removeClass('cookie-off').attr('aria-checked', true);
                params[val] =1;
            }
        });
    }
    // The cookie list only displays the state, so it has a text instead of a switch
    $(".cookie-infolist .cookie-on[data-on]").each(function () {
        $(this).attr("aria-label", $(this).attr("data-on")).removeAttr("aria-checked");
    });
}
/**
 * Splits the "Cookie name" field of a cookie record into patterns.
 * Names are separated by comma, semicolon or whitespace. "*" and placeholders
 * like <id> or [id] stand for any characters, e.g. "_ga, _ga_*, _gat_<id>".
 */
function getCookiePatterns(cookienames) {
    var patterns = [];
    jQuery.each((cookienames || "").replace(/<[^>]*>|\[[^\]]*\]/g, "*").split(/[,;\s]+/), function (i, name) {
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
    jQuery.each(location.pathname.split("/"), function (i, part) {
        if (part !== "") {
            path += "/" + part;
            paths.push(path, path + "/");
        }
    });
    jQuery.each(domains, function (i, domain) {
        jQuery.each(paths, function (j, path) {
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
    $(".waconcookiemanagement .cookie-info").each(function () {
        var uid = ($(this).attr("class").match(/cookieinfo-(\d+)/) || [])[1];
        var patterns = getCookiePatterns($(this).attr("data-cookienames"));
        // Necessary cookies have no switch
        if ($(this).find(".cookie-id").length == 0 || accepted.indexOf(uid) !== -1) {
            keep = keep.concat(patterns);
        } else {
            refused = refused.concat(patterns);
        }
    });
    jQuery.each(document.cookie.split(";"), function (i, cookie) {
        var cname = cookie.split("=")[0].trim();
        if (matchesCookiePattern(cname, refused) && !matchesCookiePattern(cname, keep)) {
            deleteCookie(cname);
        }
    });
}

/**
 * Returns the cookie box as native <dialog>, which keeps the keyboard focus inside
 * the box. Overridden templates may still use <section>, so replace that element.
 */
function getCookieDialog() {
    var $box = $(".waconcookiemanagement").first();
    if ($box.length && !$box.is("dialog")) {
        var dialog = document.createElement("dialog");
        jQuery.each($box[0].attributes, function (i, attribute) {
            dialog.setAttribute(attribute.name, attribute.value);
        });
        $(dialog).append($box.contents());
        $box.replaceWith(dialog);
        $box = $(dialog);
        $box.find(".cookie-acc, .cookieclose").not("button").attr("role", "button");
    }
    return $box;
}

$(document).ready(function () {
    var $dialog = getCookieDialog();
    var dialog = $dialog[0];
    var opener = null;
    // The first choice must not be skipped, neither by the close button nor by Escape
    var closable = true;

    function openDialog() {
        $dialog.show();
        // Browsers without support for <dialog> show the box without focus trap
        if (dialog && dialog.showModal && !dialog.open) {
            dialog.showModal();
        }
    }

    function closeDialog() {
        $dialog.hide();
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
        var isIntro = page == ".intro";
        $dialog.find(".intro").toggle(isIntro);
        $dialog.find(".box-cookie-management, .cookie-fix").toggle(!isIntro);
        $("#CookieBox").scrollTop(0);
        var titleId = $dialog.find(page + " .h2").attr("id");
        if (titleId) {
            $dialog.attr("aria-labelledby", titleId);
        }
    }

    function focusSettingsTitle() {
        $dialog.find(".box-cookie-management .h2").first().attr("tabindex", -1).focus();
    }

    $dialog.prependTo("body");
    loadCookies();
    deleteRefusedCookies();
    if (wert == "") {
        if (!$(".waconcookiemanagement").hasClass("firsthidden")) {
            closable = false;
            $(".cookieclose").hide();
            openDialog();
            $(".waconcookiemanagement .cookie-accept").focus();
        }
    }
    $(".cookie-set-direct").click(function (event) {
        event.preventDefault();
        var res = getCookie("waconcookiemanagement");
        resc = res.split("ts");
        wert = resc[0];
        params = [];
        res = wert.split("c");
        var id = $(this).attr('data-id');
        wert += "c" + id;
        setCookie("waconcookiemanagement", wert, Date.now());
        reloadCookies();
    });

    $(".cookie-set").click(function (event) {
        event.preventDefault();
        var isContent = $(this).hasClass('cookiecontent');
        showPage(isContent ? ".box-cookie-management" : ".intro");
        opener = this;
        openDialog();
        if (!isContent) {
            $(".waconcookiemanagement .cookie-accept").focus();
        } else {
            var cid = $(this).attr("data-id");
            var child= $(".waconcookiemanagement .box-cookie-management").find('.cookieinfo-' + cid);
            child.parent().show();
            child.parent().prev().hide();
            var cookieSwitch = child.find(".cookie-id");
            cookieSwitch.removeClass('cookie-off').addClass('cookie-on').attr('aria-checked',true);
            if (cookieSwitch.length) {
                cookieSwitch.first().focus();
            } else {
                focusSettingsTitle();
            }
        }
    });

    $(".cookie-save").click(function (event) {
        event.preventDefault();
        wert = "";

        $('.cookie-info').each(function () {
            if ($(this).find(".cookie-id").hasClass("cookie-on")) {
                var className = $(this).attr('class');
                var classarray = className.split("-");
    
                wert += "c" + classarray['2'];
            }
        });
        if (wert == "") {
            wert = "min";
        }
        setCookie("waconcookiemanagement", wert, Date.now());
        reloadCookies();
       
    });

    $(".cookie-accept").click(function (event) {
        event.preventDefault();
        setCookie("waconcookiemanagement", "max", Date.now());
        reloadCookies();
    });

    $(".cookie-refuse").click(function (event) {
        event.preventDefault();
        setCookie("waconcookiemanagement", "min", Date.now());
        reloadCookies();
    });

    $(".cookie-management").click(function (event) {
        event.preventDefault();
        showPage(".box-cookie-management");
        focusSettingsTitle();
    });

    $(".cookieback").click(function (event) {
        event.preventDefault();
        showPage(".intro");
        $(".waconcookiemanagement .cookie-management").focus();
    });

    $(".cookiecat").click(function (event) {
        event.preventDefault();
        //alert($(this).attr('class'));
        if($(this).hasClass('cookie-off')) $(this).parent().find(".cookie-off").removeClass('cookie-off').addClass('cookie-on').attr('aria-checked',true);
        else $(this).parent().find(".cookie-on").removeClass('cookie-on').addClass('cookie-off').attr('aria-checked',false);
    });

    $(".cookie-info .cookie-id").click(function (event) {
        event.preventDefault();
        if($(this).hasClass('cookie-off')) {
            $(this).removeClass('cookie-off').addClass('cookie-on').attr('aria-checked',true);
            $(this).parent().parent().parent().find(".cookiecat").removeClass('cookie-off').addClass('cookie-on').attr('aria-checked',true);
        }
        else { 
            $(this).removeClass('cookie-on').addClass('cookie-off').attr('aria-checked',false);
            var children = $(this).parent().parent().children();
            var cookieon = 0;
            for (var i = 0; i < children.length; i++) {
                if (children.eq(i).find(".cookie-id").hasClass('cookie-on')) {
                    cookieon += 1;
                }
            }
            if (cookieon == 0) {
                $(this).parent().parent().parent().find(".cookiecat").removeClass('cookie-on').addClass('cookie-off').attr('aria-checked',false);
            }
        }
    });

    $(".cookie-acc").click(function (event) {
        event.preventDefault();
        if($(this).hasClass('info-show')){
        $(this).next().show();
        $(this).removeClass('info-show').addClass('info-hide');
         $(this).attr('aria-expanded', true);
        $(this).html($(this).attr('data-hide') + '<span class="arrow up"></span>');
        }
        else{
            $(this).next().hide();
        $(this).removeClass('info-hide').addClass('info-show');
        $(this).attr('aria-expanded', false);
        $(this).html($(this).attr('data-show') + '<span class="arrow down"></span>');
        }
    });

    $(".cookieclose").click(function () {
        closeDialog();
    });

    // Also reached if the browser closes the dialog itself, e.g. with Escape
    $dialog.on("close", closeDialog);

    $dialog.on("cancel", function (event) {
        if (!closable) {
            event.preventDefault();
        }
    });

    $(document).on("keydown", function (event) {
        if (!dialog || !dialog.open) {
            return;
        }
        // Chrome closes the dialog on the second Escape, even if "cancel" is prevented
        if (event.key === "Escape" && !closable) {
            event.preventDefault();
        }
        // Holding down Enter on the link to the cookie box must not press "accept all"
        if (event.key === "Enter" && event.originalEvent.repeat) {
            event.preventDefault();
        }
    });

    // Enter and Space for everything that acts as a button but is not a native one
    $(document).on("keydown", ".cookie-set, .cookie-set-direct, .waconcookiemanagement [role=button], .waconcookiemanagement [role=switch]", function (event) {
        if (event.target !== this || $(this).is("button") || (event.key !== "Enter" && event.key !== " ")) {
            return;
        }
        event.preventDefault();
        if (!event.originalEvent.repeat) {
            this.click();
        }
    });

    var $menu = $('#CookieBox');
    $(".waconcookiemanagement").on('click', function (e) {
        var wert = getCookie("waconcookiemanagement");
        if (wert != "") {
            // If element is opened and click target is outside it, hide it
            if ($menu.is(':visible') && !$menu.is(e.target) && !$menu.has(e.target).length) {
                closeDialog();
            }
        }
    });

});
