## Next version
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
