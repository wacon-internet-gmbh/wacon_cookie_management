.. include:: ../Includes.txt

.. _for-editors:

===========
For Editors
===========

Manage cookies
==============
Manage your cookies by selecting the corresponding folder in the List module. Create or edit a cookie record and supply
the required information:

- Short description
- Category (Essential / Statistics / Marketing / External resources)
- Vendor
- Purpose
- Cookie name: the exact names of the cookies, separated by comma. "\*" is a wildcard, e.g. ``_ga, _ga_*``. Cookies that
  the visitor has not accepted are only deleted if their names are entered here
- Google consent type (not for essential cookies): only needed if your website loads the Google Tag Manager with this
  extension, see :ref:`configuration`
- Duration
- Link to Privacy Policy
- Server name: the server that sets the cookie
- Default image and default text, displayed instead of external content until the visitor gives consent

If you add new cookies, set "Last change in cookie configuration" in the plugin "WCM Cookie - configuration" to the
current date, so that all visitors are asked again.

Use the plugin for content/script in <body>
===========================================
Prevent external content from loading without consent by using the plugin "WCM Include external resource":

.. figure:: ../Images/wcm_screenshot9.jpg
   :class: with-shadow
   :alt: Plugin 'Include external resource'
   :width: 300px

   Include external resource

Fill out the fields:

- Direct accepted: a click on the image or text accepts the cookie at once, without opening the cookie box. Please
  mention this in the field "Show text if Cookie is not accepted"
- Required Cookie: choose the corresponding Cookie record. Without a cookie, the content is only loaded after "accept
  all"
- Script: the script or HTML code
- Contentelements (if Cookie is accepted): content elements that are displayed after consent,
  in addition to the script
- Show text / Show image if Cookie is not accepted: displayed until the visitor gives consent ("Frosted glass effect").
  If they are empty, the default text and image of the Cookie record are used
- Contentelements (if Cookie is not accepted): content elements that are displayed until the visitor gives consent

.. figure:: ../Images/wcm_screenshot10.jpg
   :class: with-shadow
   :alt: Information of an external resource
   :width: 500px

   Define external resource

Use the plugin for script in <head>
===================================
Prevent scripts without visible content from loading without consent by using the plugin "WCM Include script in header".
Your administrator can define a folder for scripts that are needed on all pages, see :ref:`configuration`.

Fill out the fields:

- Required Cookie: choose the corresponding Cookie record. Without a cookie, the script is only loaded after "accept all"
- Script: the script or HTML code

Show a list of all cookies
==========================
The plugin "WCM Cookie - list of cookies" lists all cookies with their description, e.g. on your privacy page. It shows
which cookies the visitor has accepted. Visitors change their choice in the cookie box.
