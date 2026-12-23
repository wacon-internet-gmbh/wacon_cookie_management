.. include:: ../Includes.txt

.. _configuration:

=============
Configuration
=============

Loading of jQuery
=================

This extension does not need jQuery and, since version 8.0.0, no longer loads it by default. If other scripts of your
website need jQuery and your website does not load it itself, you can still load the jQuery file of this extension
(version 3.8.0). Set the following value in your `constants.typoscript`, in the constant editor or in the site settings.

.. code-block:: typoscript

    plugin.tx_waconcookiemanagement_cookiefreigabe.settings.includeJQuery = 1

Define your cookies
===================

Create a new folder for your cookies (here "WCM"). Set the ID of the folder in your `constants.typoscript`, in the
constant editor or in the site settings.

.. code-block:: typoscript

    plugin.tx_waconcookiemanagement_cookiefreigabe.settings.cookieStorage = {your pid}

.. important::

   The cookie box only finds the cookie records in this folder. The field "Record storage page" in the plugins does not
   replace this setting.

Go to the list module and create a "Cookie" record for each cookie you use on your website.

.. figure:: ../Images/wcm_screenshot8.jpg
   :class: with-shadow
   :alt: New Cookie record
   :width: 300px

   Define new cookie

Fill out the fields as accurately as possible.

.. important::

   Cookies that the visitor has not accepted are deleted, but only if their exact names are entered in the field "Cookie
   name", separated by comma. "\*" is a wildcard. Use ``_ga, _ga_*`` for Google Analytics. The names in the following
   screenshot are from an older version and do not match, because the leading underscore is missing.

   Cookies of other domains (e.g. facebook.com) and cookies that JavaScript cannot access ("HttpOnly") cannot be deleted.

.. figure:: ../Images/wcm_screenshot7.jpg
   :class: with-shadow
   :alt: Cookie information
   :width: 500px

   Fields of a Cookie record

Edit Cookie information when needed

.. figure:: ../Images/wcm_screenshot6.jpg
   :class: with-shadow
   :alt: Edit Cookie information
   :width: 500px

   Edit Cookie information

Ask visitors again
==================

When you add new cookies, set "Last change in cookie configuration" in the plugin "WCM Cookie - configuration" to the
current date. All visitors who made their choice before this date are asked again.

Floating button for the cookie settings
=======================================

A round button with a cookie icon can stay visible at the bottom of the screen while the visitor scrolls. It opens the
cookie box again, like the link of the plugin. The button is switched off by default.

.. figure:: ../Images/Configuration/floating-button.png
   :class: with-shadow
   :alt: Website with the floating button at the bottom right
   :width: 500px

   Floating button at the bottom right

#. If you have just updated the extension, clear all TYPO3 caches.
#. Open the plugin "WCM Cookie - configuration" and switch on "Floating button for the cookie settings" in the tab
   "Configuration".
#. TYPO3 asks whether it may save and refresh the form. Confirm this, the following fields only appear after that.
#. Select the position "Bottom right" or "Bottom left".
#. Enter the distances to the side and to the bottom edge in pixels (default: 20). Increase them if the button covers
   other elements, e.g. a "back to top" button.
#. Save the plugin.

.. figure:: ../Images/Configuration/floating-button-settings.png
   :class: with-shadow
   :alt: Fields for the floating button in the plugin
   :width: 500px

   Settings of the floating button in the plugin

.. important::

   The button only appears on pages that contain the plugin. Include the plugin in a part of the website that is loaded
   on every page, e.g. the footer.

The link of the plugin remains visible. The button also works with your own List.html. Screen readers read the text of the field "Text
link to cookie settings" as name of the button.

The button is green. You can change the colours in your own CSS:

.. code-block:: css

    .wcm-floating,
    .wcm-floating:hover {
        background: #004488;
        color: #ffffff;
    }

Lifetime of the consent cookie
==============================

The choice of a visitor is stored in the cookie ``waconcookiemanagement`` for 365 days. After this time, the visitor is
asked again. You can change the lifetime (in days) in your `constants.typoscript`, in the constant editor or in the
site settings.

.. code-block:: typoscript

    plugin.tx_waconcookiemanagement_cookiefreigabe.settings.cookieLifetime = 180

The field "Lifetime of the consent cookie in days" in the plugin "WCM Cookie - configuration" overrides this value. With 0, the value from TypoScript
is used.

.. note::

   Browsers limit the lifetime to 400 days. A change applies as soon as a visitor saves a new choice, existing cookies
   keep their lifetime. If you have a "Cookie" record for ``waconcookiemanagement``, adjust its field "Duration" as well.

Caching
=======

Since version 8.0.0, all plugins of this extension are cacheable. You can use static caching, e.g. with the extension
staticfilecache. The page is the same for all visitors. The file ``consent.js`` checks the choice of the visitor in the
browser and only then loads the scripts and the content that need consent.

.. important::

   ``consent.js`` must be loaded where it is included in the page. Exclude it from tools that delay or combine JavaScript
   files.

.. note::

   Content elements that are displayed after consent can add their own CSS or JavaScript files to the page, e.g. the plugin
   of a map extension. These files must not be loaded without consent, so such an element is rendered for each visitor and
   the page is not cached statically. The same applies if the content element itself is not cacheable. All other pages are
   not affected.

Google Tag Manager with Consent Mode v2
=======================================

The extension can load the Google Tag Manager and report the choice of the visitor to Google. The Google Tag Manager is
only loaded after the visitor has accepted at least one cookie record with a Google consent type ("basic consent mode").
Before that, nothing is sent to Google.

#. Create cookie records for the Google services and select the "Google consent type". Necessary cookies do not have this
   field, because they need no consent. Usual settings:

   ================  ==========  ===============  ==================================================
   Cookie record     Category    Cookie name      Google consent type
   ================  ==========  ===============  ==================================================
   Google Analytics  Statistics  ``_ga, _ga_*``   ``analytics_storage``
   Google Ads        Marketing   ``_gcl_*``       ``ad_storage, ad_user_data, ad_personalization``
   ================  ==========  ===============  ==================================================

#. Set the ID of your container in your `constants.typoscript`, in the constant editor or in the site settings.

   .. code-block:: typoscript

       plugin.tx_waconcookiemanagement_cookiefreigabe.settings.googleTagManagerId = GTM-XXXXXXX

#. Remove other integrations of the Google Tag Manager or gtag.js, including the ``<noscript>`` part of Google's code,
   which would be loaded without consent.
#. Set "Last change in cookie configuration" in the plugin "WCM Cookie - configuration" to the current date, so that all
   visitors are asked again. Otherwise an earlier "accept all" also counts for Google.
#. Open the consent settings of each tag in the Google Tag Manager and require additional consent for the types the tag
   needs, e.g. ``ad_storage`` for Google Ads. Otherwise, tags for Google Ads can send data without cookies if the visitor
   has only accepted statistics.

.. note::

   The plugin "WCM Cookie - configuration" must be part of every page, because it contains the data for the Google Tag Manager.
   If your website uses a Content Security Policy, allow ``https://www.googletagmanager.com`` and the hosts of your tags.

Own templates
=============

You can override the templates of the extension. Copy the file you want to change from
``EXT:wacon_cookie_management/Resources/Private/Templates/Cookie/`` to a folder ``Cookie`` in your sitepackage and set
the path in your `constants.typoscript`, in the constant editor or in the site settings.

.. code-block:: typoscript

    # List.html (cookie box) and Cookielist.html (list of cookies)
    plugin.tx_waconcookiemanagement_cookiefreigabe.view.templateRootPath = EXT:your_sitepackage/Resources/Private/Templates/Wcm/
    # Show.html (external resources) and Headerscript.html
    plugin.tx_waconcookiemanagement_script.view.templateRootPath = EXT:your_sitepackage/Resources/Private/Templates/Wcm/

The description of a cookie (purpose, vendor, name etc.) is in the partial ``Cookie/Details.html``, which is used by
List.html and Cookielist.html. Set the path of your own partials with
``plugin.tx_waconcookiemanagement_cookiefreigabe.view.partialRootPath``.

Only copy the files you need. After an update of the extension, compare them with the new templates. The changes of each
version are listed in the file CHANGES.md.

Adding links inside bodytext for displaying the cookie consent box
==================================================================

In Rich Text Editors you can make some settings inside your `.yaml` file so that you can insert links to the
cookie consent box inside any bodytext.

Put the following configuration inside your `.yaml` file for your RTE.
For example, it could be located inside `Configuration/RTE/Default.yaml` but this depends on your sitepackage/extension::

    editor:
        config:
            stylesSet:
                - { name: "Cookie Set", element: "p", attributes: { 'class': 'cookie-set' } }

With these settings, you get an extra dropdown item inside the Style-dropdown list.
This example surrounds the `<p>`-Tag with an extra class `cookie-set`. f.e.: `<p class="cookie-set">Cookie settings</p>`

.. figure:: ../Images/Configuration/style-dropdown-configuration.png
   :alt: Style dropdown example

   Example of the dropdown.


.. important::
    You can use any other solution for adding this class to your text. It is only important, that the element must have
    the class `cookie-set`.

    For example you can use a `<span>`-Tag like `<span class="cookie-set">Cookies</span>`.

    Be aware that you might need other settings than explained here.


Define folder for scripts in <head>-Tag
=======================================

Create a new folder for the scripts you want to include in the <head> of all pages. Add a content element "WCM Include
script in header" to this folder for each script.

Set the ID of the folder in your `constants.typoscript`, in the constant editor or in the site settings.

.. code-block:: typoscript

    plugin.tx_waconcookiemanagement_cookiefreigabe.settings.headerScriptStorage = {your pid}

