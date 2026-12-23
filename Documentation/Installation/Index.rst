.. include:: ../Includes.txt

.. _installation:

============
Installation
============

Composer installation
=====================
Install the extension via composer by using the following command

::

	composer req waconcookiemanagement/wacon-cookie-management

Installation via Extension Manager
==================================
Search for wacon_cookie_management and choose the proper version:

.. figure:: ../Images/wcm_installation1.jpg
   :class: with-shadow
   :alt: Install
   :width: 500px

   Install WCM via Extension Manager

Include the TypoScript
======================
Use one of these two ways, but not both:

- Add the site set "WaconCookieManagement" to your site in the backend, or in the
  :file:`config.yaml` of your site or of the site set of your sitepackage:

  .. code-block:: yaml

      dependencies:
        - waconcookiemanagement/waconcookiemanagement

- Or include the static template "Wacon Cookie Management" in your root template:

.. figure:: ../Images/wcm_installation2.jpg
   :class: with-shadow
   :alt: Install
   :width: 500px

   Include static Template Wacon Cookie Management

Next, define your cookies, see :ref:`configuration`.

Update
======
Please read the update notes in the file `CHANGES.md
<https://github.com/wacon-internet-gmbh/wacon_cookie_management/blob/master/CHANGES.md>`__ before you update, especially
before you update to version 8.0.0. After each update, update the database structure and clear all caches.
