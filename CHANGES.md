## Next version
- [FEATURE] The cookie box can be fully operated by keyboard (issue #83): It is a native <dialog>, so the TAB key no longer reaches the page behind it. All buttons, switches and "show/hide" links react to ENTER and SPACE. ESC closes the box, except for the first visit, where a choice is required. Afterwards the focus returns to the link that opened the box. All switches have a name for screen readers.
- [IMPORTANT] In List.html, buttons, switches and "show/hide" links are now <button> elements instead of <a>, <div> and <p>. Own CSS with element selectors (e.g. "a.cookie-btn", "p.cookie-acc") must be adapted. Overridden List.html templates keep working by keyboard without changes, but need the new "aria-labelledby" attributes and ids for the switch names.
- [BUGFIX] Switched-off switches have a contrast of at least 3:1 to the background (#898989 instead of #ccc)
- [BUGFIX] The plugin "Cookielist" only displays the state of the cookies. The switches there had no function and can no longer be reached by TAB, screen readers read "On" or "Off". Necessary cookies are always shown as active. Overridden Cookielist.html templates need the changed <div class="cookie-id ...">.
- [FEATURE] The buttons on both pages of the cookie box stay visible at the bottom of the box while the content scrolls. Overridden List.html templates need the new wrapper <div class="cookie-intro-buttons"> around the three buttons of the first page. On the second page, the links to data protection and imprint moved out of "cookie-fix" to the end of "box-cookie-management-in".
- [BUGFIX] The cookie box no longer extends beyond the lower edge of the screen on websites without a global "box-sizing: border-box"
- [BUGFIX] Long headings of the cookie box are no longer cut off on narrow phones
- [FEATURE] Delete cookies of cookie records the visitor has not accepted, based on the field "Cookie name". Several names are separated by comma, "*" is a wildcard (e.g. "_ga, _ga_*"). Overridden List.html templates need the new attribute data-cookienames.
- [BUGFIX] Show all switches as active after "accept all", so that saving the unchanged individual settings no longer withdraws the consent

## Version 7.1.2
- [TASK] Remove outdated upgrade wizard WCMListTypeToCTypeUpdater, which failed with SQL error #1054 if the column list_type was already removed. Use WCMListTypeToCTypeUpdate instead.

## Version 7.0.4
- [BUGFIX] WCMListTypeToCTypeUpdater: Remove unused code lines which can break due null value in pi_flexform

## Version 7.0.3
- [BUGFIX] Accept all cookies compare new value setwcmmax, see https://github.com/wacon-internet-gmbh/wacon_cookie_management/issues/102

## Version 6.2.0
- [FEATURE] Show data protection page without popup
- [FEATURE] Equal color / size for buttons
- [FEATURE] Define role in consent settings

## Version 6.1.0
- [BUGFIX] Add site set configuration

## Version 6.0.3
- [BUGFIX] Sets fallback value for tt_content uid

## Version 6.0.2
- [BUGFIX] Styling Contentelements (if Cookie is not accepted)
- [FEATURE] Changes in Documentation

## Version 6.0.1
- [BUGFIX] Default for Headerscript-Storage

## Version 6.0.0
- [FEATURE] New plugin "headerscript" to avoid html-Tags
- [FEATURE] Better accessibility
- [BUGFIX] Avoid reload

## Version 5.1.0
- [FEATURE] New constant editor field: headerScriptStorage, which automaticall adds content elements on colPos 0 in the html head without any html wrapping, only pure settings.script from Flexform
- [BUGFIX] Add missing constant editor field for cookieStorage, which is read in setup

## Version 5.0.0
### misc
- [IMPORTANT] Initial create CHANGES.md
- [IMPORTANT] Support for TYPO3 12+13

# 5.0.1
- [BUGFIX] Change folder name Flexforms
