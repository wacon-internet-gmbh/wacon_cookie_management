.. include:: ../Includes.txt

.. _changelog:

==========
Change log
==========
This page only lists the most important changes. All versions are described in the file `CHANGES.md
<https://github.com/wacon-internet-gmbh/wacon_cookie_management/blob/master/CHANGES.md>`__.

Version 8.0.0
-------------

.. important::

   This version changes the behaviour of existing websites. Please read the update notes in the file CHANGES.md before
   you update.

- Cookies that the visitor has not accepted are deleted, if their names are entered in the cookie records
- Scripts without a selected cookie are no longer loaded before consent
- All plugins are cacheable, so that static caching (e.g. with the extension staticfilecache) is possible
- jQuery is no longer needed and no longer loaded by default
- The cookie box can be fully operated by keyboard and works better with screen readers
- The buttons of the cookie box stay visible while the content scrolls
- An optional floating button opens the cookie box again on every page
- The lifetime of the consent cookie can be configured
- The Google Tag Manager can be loaded with Consent Mode v2 after consent

Version 3.4.0
-------------
- PHP 8.1 Bugfixes
- Added possibility to limit the amount of days the cookie-consents will be stored in database

Version 3.3.1
-------------
- Bugfixes

Version 3.3.0
--------------

- Bugfixes
- Added a switch to enable/disable the loading of jQuery inside this extension
- Updated jQuery to current version 3.6.0
- PHP 8.0+ compatibility

Version 3.2.12
--------------

- Bugfix release

