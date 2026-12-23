<?php

declare(strict_types=1);

namespace Waconcookiemanagement\WaconCookieManagement\Upgrades;

use TYPO3\CMS\Install\Attribute\UpgradeWizard;
use TYPO3\CMS\Install\Updates\AbstractListTypeToCTypeUpdate;

/**
 * Uses the class names of TYPO3 13, because TYPO3 14 still supports them, but TYPO3 13 does not know
 * the new ones in TYPO3\CMS\Core. Change them when support for TYPO3 13 ends, TYPO3 15 needs the new names.
 */
#[UpgradeWizard('WCMListTypeToCTypeUpdate')]
final class WCMListTypeToCTypeUpdate extends AbstractListTypeToCTypeUpdate
{
    protected function getListTypeToCTypeMapping(): array
    {
        return [
            'waconcookiemanagement_cookiefreigabe' => 'waconcookiemanagement_cookiefreigabe',
            'waconcookiemanagement_script' => 'waconcookiemanagement_script',
            'waconcookiemanagement_headerscript' => 'waconcookiemanagement_headerscript',
            'waconcookiemanagement_cookielist' => 'waconcookiemanagement_cookielist',
        ];
    }

    public function getTitle(): string
    {
        return 'Migrates WCM plugins';
    }

    public function getDescription(): string
    {
        return 'Migrates WCM-plugins from list_type to CType.';
    }
}