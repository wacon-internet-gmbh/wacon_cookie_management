==================================================
Wacon Cookie Management(WCM)
==================================================

.. image:: Documentation/Images/wcm_screenshot1.jpg
   :alt: Wacon Cookie Management(WCM)

WCM is a TYPO3 extension that enables website visitors to control and manage the usage of cookies on the website(commonly known as "cookie consent box"). Thus it helps website owner to be in line with the rules of the General Data Protection Regulation (GDPR) which took effect on 25 May 2018.

Minimal Dependencies
====================
* TYPO3 CMS 13.4 or 14 for Wacon Cookie Management(WCM) 8.x
* TYPO3 CMS 13.4 or 14 for Wacon Cookie Management(WCM) 7.x
* TYPO3 CMS 12.4 or 13.4 for Wacon Cookie Management(WCM) 6.x
* TYPO3 CMS 12.4 or 13.4 for Wacon Cookie Management(WCM) 5.x
* TYPO3 CMS 11.5 or 12.4 for Wacon Cookie Management(WCM) 4.x
* TYPO3 CMS 10.4 or 11.5 for Wacon Cookie Management(WCM) 3.x
* TYPO3 CMS 9.5 or 10.4 for Wacon Cookie Management(WCM) 2.x
* TYPO3 CMS 7.6 or 9.5 for Wacon Cookie Management(WCM) 1.x

Update to version 8
===================

Version 8.0.0 changes the behaviour of existing websites, e.g. jQuery is no longer loaded and cookies that are not accepted are deleted. Please read the update notes in `CHANGES.md <CHANGES.md>`_ before you update.

Quick Install Guide
===================

Installation & Configuration
----------------------------

1. Install the extension with composer (``composer req waconcookiemanagement/wacon-cookie-management``) or download it from the TYPO3 Extension Repository and activate it in the extension manager.
2. Add the site set "WaconCookieManagement" to your site or include the static template "Wacon Cookie Management" in your root template. Do not use both.

Cookies
-------

1. Create a folder in your page tree (e.g. "cookies")
2. Enter the ID of this folder in the TypoScript constant / site setting ``plugin.tx_waconcookiemanagement_cookiefreigabe.settings.cookieStorage``
3. Switch to the list module and add a new record (Wacon Cookie Management -> Cookie) for each used cookie
4. Fill out the fields for each cookie
5. Enter the exact cookie names in the field "Cookie name", separated by comma. "\*" is a wildcard (e.g. ``_ga, _ga_*``). Cookies the visitor has not accepted are deleted, but only if their names are entered in this field. Cookies of other domains (e.g. facebook.com) cannot be deleted

Include plugin
--------------

Create a content element "WCM Cookie - configuration". This content element shows the cookie box on the first visit and the link to open it again. Make sure it is part of every page, e.g. by including it in the footer.

Configure the plugin:

* only show the link to the cookie box (the box does not open automatically on the first visit)
* header and text of the cookie box, text of the link
* floating button (optional): stays visible at the bottom of the screen and opens the cookie box again, with position (right or left) and distances to the edges
* privacy page (the box does not open automatically on this page)
* imprint page
* last change in the cookie configuration: visitors who made their choice before this date are asked again
* the lifetime of the consent cookie in days (0 = value from TypoScript, default: 365)

Include external scripts and content
------------------------------------

Each external script or content that needs consent has to be included with this extension:

1. Create a content element "WCM Include external resource"
2. Select the required cookie. Without a cookie, the content is only loaded after "accept all"
3. Enter the script or HTML code, or select content elements that are displayed after consent
4. If the content is visible (e.g. Google Maps), you can define an image, a short text (e.g. "click here to enable me") or content elements that are displayed until the visitor gives consent

Include external scripts in the header
--------------------------------------

1. Create a content element "WCM Include script in header"
2. Select the required cookie
3. Enter the script that is added to the page after consent

License
-------

This project is released under the terms of the GNU General Public License, version 2 or later.

Find more information on our website
------------------------------------

https://www.wacon.de/typo3-service/eigene-extensions/wacon-cookie-management.html