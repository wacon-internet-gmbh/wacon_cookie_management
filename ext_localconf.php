<?php
defined('TYPO3') or die('Access denied.');
use \TYPO3\CMS\Extbase\Utility\ExtensionUtility;
call_user_func(
    function () {
        // All actions are cacheable, see CookieController
        ExtensionUtility::configurePlugin(
            'wacon_cookie_management',
            'Cookiefreigabe',
            [
                \Waconcookiemanagement\WaconCookieManagement\Controller\CookieController::class => 'list',
            ],
            [],
            ExtensionUtility::PLUGIN_TYPE_CONTENT_ELEMENT,
        );
        ExtensionUtility::configurePlugin(
            'wacon_cookie_management',
            'Script',
            [
                \Waconcookiemanagement\WaconCookieManagement\Controller\CookieController::class => 'show',
            ],
            [],
            ExtensionUtility::PLUGIN_TYPE_CONTENT_ELEMENT,
        );
        ExtensionUtility::configurePlugin(
            'wacon_cookie_management',
            'Headerscript',
            [
                \Waconcookiemanagement\WaconCookieManagement\Controller\CookieController::class => 'headerscript',
            ],
            [],
            ExtensionUtility::PLUGIN_TYPE_CONTENT_ELEMENT,
        );
        ExtensionUtility::configurePlugin(
            'wacon_cookie_management',
            'Cookielist',
            [
                \Waconcookiemanagement\WaconCookieManagement\Controller\CookieController::class => 'cookielist',
            ],
            [],
            ExtensionUtility::PLUGIN_TYPE_CONTENT_ELEMENT,
        );

      
       

    }
);
