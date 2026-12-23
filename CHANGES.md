## Version 8.0.0
### Update notes
This version changes the behaviour of existing websites. Please read the notes for every website before you update. Choices that visitors have already made remain valid.

#### Steps for every website
1. If you update from version 6 or older, read "Update from version 6 or older" below first.
2. Update the extension and the database structure ("Analyze Database Structure" in the backend or `typo3 extension:setup`). The cookie records have a new field.
3. Check the field "Cookie name" of all cookie records. Cookies that a visitor has not accepted are now deleted, but only if their exact names are entered here, separated by comma. "*" is a wildcard, e.g. "_ga, _ga_*" for Google Analytics. Names such as "ga_*" without the leading underscore, as shown in older versions of the documentation, do not match.
4. Check that a cookie is selected in all content elements "WCM Include external resource" and "WCM Include script in header". Without a selected cookie, their content was loaded before consent until now. It is now only loaded after "accept all".
5. Check that the pages for data protection and imprint are selected in the plugin "WCM Cookie - configuration". Without a page, the link is no longer displayed in the cookie box.
6. Check if your website uses jQuery, own scripts, own CSS or own templates for the cookie box, see below.
7. Clear all caches.

#### jQuery is no longer loaded
- The extension does not need jQuery any more. If other scripts of your website use the jQuery file of this extension, including scripts in the content elements of this extension, they stop working ("$ is not defined" or "jQuery is not defined" in the browser console).
- In this case, load jQuery in your own website or switch it on again with the TypoScript constant / site setting `plugin.tx_waconcookiemanagement_cookiefreigabe.settings.includeJQuery = 1`. This loads jQuery 3.8.0 instead of 3.6.0.
- If you have already set this value yourself, your value still applies.

#### Pages are cached completely
- The plugins of this extension no longer prevent pages from being cached, so that e.g. the extension staticfilecache can be used. The server delivers the same page to all visitors, and the new file consent.js checks the choice of the visitor in the browser.
- Scripts and content that need consent are now part of the source code of the page as inactive text, even if the visitor has not given consent. They are still only loaded and executed after consent.
- If you use a tool that delays or combines JavaScript files (e.g. Cloudflare Rocket Loader), exclude consent.js.
- If your website has its own TypoScript or PHP code that reads the cookie "waconcookiemanagement" on the server, this code must not be cached.
- Pages are still not cached statically if a content element that is displayed after consent adds its own CSS or JavaScript files to the page or is not cacheable itself.

#### Own scripts
- The functions in waconcookiemanagement.js are no longer global. Own scripts that used e.g. setCookie(), getCookie() or reloadCookies() of this extension must define these functions themselves.
- Own scripts that open the cookie box with jQuery, e.g. `$("a.cookie-set").trigger("click")`, no longer work for `<a>` elements, because jQuery does not trigger native clicks on links. Use `document.querySelector("a.cookie-set").click()` instead.

#### Own CSS
- In List.html, buttons, switches and "show/hide" links are now `<button>` elements instead of `<a>`, `<div>` and `<p>`, and the box is a `<dialog>` instead of a `<section>`. Adapt CSS with element selectors, e.g. "a.cookie-btn" or "p.cookie-acc".
- The id "data-cookie-accept" existed twice in List.html. The "save" button now has the id "data-cookie-save". Adapt CSS or scripts that use the old id for this button.
- On the second page of the cookie box, the links to data protection and imprint moved out of "cookie-fix" to the end of "box-cookie-management-in".

#### Own templates
Overridden templates of version 7 keep working, but some new functions are missing until you adopt the changes. The easiest way is to copy the new template and to apply your own changes again.

- List.html:
  - `data-cookienames`: without it, no cookies are deleted
  - `data-cookielifetime`: without it, the lifetime is always 365 days
  - `<div class="cookie-intro-buttons">` around the three buttons of the first page: without it, they scroll with the text
  - `role="heading"`, `aria-labelledby` and the ids: without them, screen readers do not read the headings and the names of the switches correctly
- Cookielist.html: the changed `<div class="cookie-id ...">`
- Show.html: the changed `aria-label` for blocked content
- The new template Consent.html is needed for all scripts and blocked content, and the new partial Cookie/Details.html for the cookie box and the list of cookies. If you have replaced `templateRootPaths.0` or `partialRootPaths.0` of the plugins in your TypoScript, add the paths of the extension again. Websites that use the constants or site settings for these paths do not need to change anything.

#### Google Tag Manager with Consent Mode v2 (optional)
Nothing changes on websites that do not use this new function. To use it, follow the steps in "Google Tag Manager with Consent Mode v2" in Documentation/Configuration/Index.rst. Remove your own integration of the Google Tag Manager first, otherwise it is loaded twice.

#### Own page TSconfig for the content element wizard
The content elements are now registered by TYPO3 itself. If your page TSconfig changes or hides them in the wizard for new content elements, use the names "waconcookiemanagement_cookiefreigabe", "waconcookiemanagement_cookielist", "waconcookiemanagement_script" and "waconcookiemanagement_headerscript" instead of "cookiefreigabe", "cookielist", "script" and "headerscript".

#### Update from version 6 or older
The plugins became separate content elements in version 7. Existing plugins must be migrated once with the upgrade wizard "Migrates WCM plugins".

### Changes
**Consent and cookies**
- [FEATURE] Delete cookies of cookie records the visitor has not accepted, based on the field "Cookie name"
- [FEATURE] The lifetime of the consent cookie can be configured in days, in the plugin "WCM Cookie - configuration" or with the TypoScript constant / site setting `plugin.tx_waconcookiemanagement_cookiefreigabe.settings.cookieLifetime` (default: 365). A value in the plugin takes precedence.
- [FEATURE] Load the Google Tag Manager with Consent Mode v2 after consent: new field "Google consent type" in the cookie records and new TypoScript constant / site setting `plugin.tx_waconcookiemanagement_cookiefreigabe.settings.googleTagManagerId`. Without consent, nothing is sent to Google.
- [BUGFIX] Scripts and header scripts without a selected cookie are no longer loaded before the visitor has given consent
- [BUGFIX] Show all switches as active after "accept all", so that saving the unchanged individual settings no longer withdraws the consent
- [BUGFIX] The date in the plugin "WCM Cookie - configuration" after which visitors are asked again also works if the visitor is on a subpage
- [BUGFIX] The extension no longer changes cookies of other scripts. Its global function setCookie() replaced functions of the same name on the website, so that their cookies got the value "setwcm...ts..." and a lifetime of one year.
- [BUGFIX] The upgrade wizard "Migrates WCM plugins" is also available in TYPO3 13.4 again, it was missing there in version 7.1.2
- [BUGFIX] Prevent errors if a script or header script included via TypoScript does not contain the setting "text" or "cookie"

**Caching and jQuery**
- [FEATURE] All plugins are cacheable, so that pages can be delivered by staticfilecache. Changed cookie records and header scripts clear the cache of the pages that use them.
- [FEATURE] The extension works without jQuery and no longer loads it by default
- [TASK] Update the included jQuery file, which is only loaded with "includeJQuery = 1", from version 3.6.0 to 3.8.0
- [BUGFIX] The plugin "WCM Cookie - list of cookies" no longer stores the choice of one visitor in the cache

**Keyboard and screen readers**
- [FEATURE] The cookie box can be fully operated by keyboard (issue #83): It is a native `<dialog>`, so the TAB key no longer reaches the page behind it. All buttons, switches and "show/hide" links react to ENTER and SPACE. ESC closes the box, except for the first visit, where a choice is required. Afterwards the focus returns to the link that opened the box. All switches have a name for screen readers.
- [BUGFIX] Screen readers announce the headings in the cookie box as headings and no longer read HTML tags of the text for blocked content
- [BUGFIX] Switched-off switches have a contrast of at least 3:1 to the background (#898989 instead of #ccc)
- [BUGFIX] The plugin "WCM Cookie - list of cookies" only displays the state of the cookies. The switches there had no function and can no longer be reached by TAB, screen readers read "On" or "Off". Necessary cookies are always shown as active.

**Layout of the cookie box**
- [FEATURE] Optional floating button that stays visible at the bottom of the screen and opens the cookie box again. It is switched off by default. Switch it on in the plugin "WCM Cookie - configuration" and choose the position (bottom right or bottom left) and the distances to the edges there. It also works with overridden templates.
- [FEATURE] The buttons on both pages of the cookie box stay visible at the bottom of the box while the content scrolls
- [BUGFIX] The cookie box no longer extends beyond the lower edge of the screen on websites without a global "box-sizing: border-box"
- [BUGFIX] Long headings of the cookie box are no longer cut off on narrow phones
- [BUGFIX] The links to data protection and imprint in the cookie box are only displayed if a page is selected in the plugin. Without a page, they led to the current page. Overridden List.html templates need the changed conditions `{dataprotection}` and `{imprint}`.
- [BUGFIX] The cookie box no longer closes when the arrow in a "show/hide" link is clicked

**Clean-up**
- [TASK] Correct typos in the English texts and complete the German texts in the backend. The plugin "WCM Include external ressource" is now called "WCM Include external resource".
- [TASK] Move the description of a cookie, which was repeated in List.html and Cookielist.html, to the partial Cookie/Details.html
- [TASK] Use a PHP attribute instead of an annotation for the default image of a cookie record, because TYPO3 14 no longer evaluates annotations
- [TASK] Remove CSS rules that were only needed for templates older than version 3.5
- [TASK] Remove unused code, language files, partials, outdated tests and template texts in the documentation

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
