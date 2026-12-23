<?php

namespace Waconcookiemanagement\WaconCookieManagement\Controller;

use Psr\Http\Message\ResponseInterface;
use TYPO3\CMS\Core\Cache\CacheTag;
use TYPO3\CMS\Core\Page\AssetCollector;
use TYPO3\CMS\Core\Page\PageRenderer;
use TYPO3\CMS\Core\Utility\GeneralUtility;
use TYPO3\CMS\Core\Resource\FileReference;
use TYPO3\CMS\Core\Resource\FileRepository;
use TYPO3\CMS\Extbase\Utility\LocalizationUtility;
use TYPO3\CMS\Frontend\ContentObject\ContentObjectRenderer;

/***
 *
 * This file is part of the "Wacon Cookie Management" Extension for TYPO3 CMS.
 *
 * For the full copyright and license information, please read the
 * LICENSE.txt file that was distributed with this source code.
 *
 *  (c) 2019 Kerstin Schmitt <info@wacon.de>, WACON Internet GmbH
 *
 ***/

/**
 * CookieController
 *
 * All actions are cacheable. Their output is the same for all visitors and must not depend
 * on the consent cookie, which is only evaluated in the browser: by consent.js (scripts and
 * blocked content) and waconcookiemanagement.js (cookie box and cookie list).
 */
class CookieController extends \TYPO3\CMS\Extbase\Mvc\Controller\ActionController
{
    /**
     * cookieRepository
     *
     * @var \Waconcookiemanagement\WaconCookieManagement\Domain\Repository\CookieRepository
     */
    protected $cookieRepository = null;

    /**
     * Inject cookieRepository
     *
     * @param \Waconcookiemanagement\WaconCookieManagement\Domain\Repository\CookieRepository $cookieRepository
     * @return void
     */
    public function injectCookieRepository(\Waconcookiemanagement\WaconCookieManagement\Domain\Repository\CookieRepository $cookieRepository)
    {
        $this->cookieRepository = $cookieRepository;
    }

    public function __construct(
        private readonly FileRepository $fileRepository,
        private readonly AssetCollector $assetCollector,
        private readonly PageRenderer $pageRenderer,
    ) {}

    /**
     * Cookie box and the link to open it
     */
    public function listAction(): ResponseInterface
    {
        $header = $this->settings['header'] ?? '';
        $this->view->assign('header', $header);

        $teaser = $this->settings['teaser'] ?? '';
        $this->view->assign('teaser', $teaser);

        $linktext = $this->settings['linktext'] ?? '';
        $this->view->assign('linktext', $linktext);

        $imprint = $this->settings['imprint'] ?? '';
        $this->view->assign('imprint', $imprint);

        $dataprotection = $this->settings['dataProtection'] ?? '';
        $this->view->assign('dataprotection', $dataprotection);

        $nurlink = $this->settings['nurLink'] ?? '';
        $this->view->assign('cookieanzeige', $nurlink);

        // Lifetime of the consent cookie in days, one year if nothing valid is configured
        $cookieLifetime = (int)($this->settings['cookieLifetime'] ?? 0);
        $this->view->assign('cookieLifetime', $cookieLifetime > 0 ? $cookieLifetime : 365);

        $cookies0 = $this->cookieRepository->findBy(['kategorie' => 0]);
        $this->view->assign('cookies0', $cookies0);
        $cookies1 = $this->cookieRepository->findBy(['kategorie' => 1]);
        $this->view->assign('cookies1', $cookies1);
        $cookies2 = $this->cookieRepository->findBy(['kategorie' => 2]);
        $this->view->assign('cookies2', $cookies2);
        $cookies3 = $this->cookieRepository->findBy(['kategorie' => 3]);
        $this->view->assign('cookies3', $cookies3);
        $this->view->assign('pageid', $this->request->getAttribute('frontend.page.information')->getId());
        $this->addCacheTags('tx_waconcookiemanagement_domain_model_cookie');
        return $this->htmlResponse(
            $this->view->render()
            . $this->renderFloatingButton()
            . $this->renderChangeDate()
            . $this->renderGoogleTagManager([$cookies1, $cookies2, $cookies3])
        );
    }

    /**
     * List of all cookies
     */
    public function cookielistAction(): ResponseInterface
    {
        $header = $this->settings['header'] ?? '';
        $this->view->assign('header', $header);

        $teaser = $this->settings['teaser'] ?? '';
        $this->view->assign('teaser', $teaser);

        $linktext = $this->settings['linktext'] ?? '';
        $this->view->assign('linktext', $linktext);

        $imprint = $this->settings['imprint'] ?? '';
        $this->view->assign('imprint', $imprint);

        $dataprotection = $this->settings['dataProtection'] ?? '';
        $this->view->assign('dataprotection', $dataprotection);

        $nurlink = $this->settings['nurLink'] ?? '';
        $this->view->assign('cookieanzeige', $nurlink);

        $cookies0 = $this->cookieRepository->findBy(['kategorie' => 0]);
        $this->view->assign('cookies0', $cookies0);

        $cookies1 = $this->cookieRepository->findBy(['kategorie' => 1]);
        $this->view->assign('cookies1', $cookies1);

        $cookies2 = $this->cookieRepository->findBy(['kategorie' => 2]);
        $this->view->assign('cookies2', $cookies2);

        $cookies3 = $this->cookieRepository->findBy(['kategorie' => 3]);
        $this->view->assign('cookies3', $cookies3);
        $this->addCacheTags('tx_waconcookiemanagement_domain_model_cookie');
        return $this->htmlResponse($this->view->render() . $this->renderChangeDate());
    }

    /**
     * External content or script that needs consent
     */
    public function showAction(): ResponseInterface
    {
        $content2 = $this->settings['bild'] ?? null;
        $direct = $this->settings['direct'] ?? null;

        $currentContentObject = $this->request->getAttribute('currentContentObject');
        // ID of current tt_content record, if available
        $uid = $currentContentObject->data['uid'] ?? 0;

        /** @var FileReference[] $fileObjects */
        $fileObjects = $this->fileRepository->findByRelation('tt_content', 'image', $uid);

        $showcookie = (int)($this->settings['cookie'] ?? 0);
        $nocookiecontentarray = null;
        $cookiecontentarray = null;
        if (array_key_exists('nocookiecontent', $this->settings)) $nocookiecontentarray = explode(',', $this->settings['nocookiecontent']);

        $content1 = $this->settings['script'] ?? null;
        if (array_key_exists('cookiecontent', $this->settings)) $cookiecontentarray = explode(',', $this->settings['cookiecontent']);

        $mycookie = $this->cookieRepository->findByUid($showcookie);
        $this->view->assign('cookietext', $this->settings['text'] ?? '');
        $this->view->assign('content1', $content1);
        $this->view->assign('uid', $uid);
        $this->view->assign('cookiecontentarray', $cookiecontentarray);
        $this->view->assign('nocookiecontentarray', $nocookiecontentarray);
        $this->view->assign('content2', $content2);
        $this->view->assign('images', $fileObjects);
        $this->view->assign('cookieuid', $showcookie);
        $this->view->assign('mycookie', $mycookie);
        $this->view->assign('direct', $direct);

        $this->addCacheTags('tx_waconcookiemanagement_domain_model_cookie');
        foreach (array_merge([$uid], $cookiecontentarray ?? [], $nocookiecontentarray ?? []) as $contentUid) {
            if ((int)$contentUid > 0) {
                $this->addCacheTags('tt_content_' . (int)$contentUid);
            }
        }
        return $this->htmlResponse($this->renderForConsent($showcookie));
    }

    /**
     * Script without visible content that needs consent
     */
    public function headerscriptAction(): ResponseInterface
    {
        $showcookie = (int)($this->settings['cookie'] ?? 0);
        $content1 = $this->settings['script'] ?? null;
        $this->view->assign('content1', $content1);
        $this->view->assign('cookieuid', $showcookie);
        $uid = (int)($this->request->getAttribute('currentContentObject')->data['uid'] ?? 0);
        if ($uid > 0) {
            $this->addCacheTags('tt_content_' . $uid);
        }
        return $this->htmlResponse($this->renderForConsent($showcookie));
    }

    /**
     * Renders the template once with and once without consent, because the choice of the visitor
     * is unknown when the page is cached. The content that needs consent is delivered as escaped
     * text, so that nothing in it is loaded before consent.js has checked the consent cookie.
     */
    private function renderForConsent(int $cookieUid): string
    {
        $contentObject = $this->request->getAttribute('currentContentObject');
        if ($contentObject?->getUserObjectType() === ContentObjectRenderer::OBJECTTYPE_USER_INT) {
            // Not cached, see below
            $this->view->assign('active', $this->hasConsent($cookieUid) ? 1 : 0);
            return $this->view->render();
        }

        $assets = $this->assetCollector->getState();
        $pageAssets = $this->pageRenderer->getState();
        $this->view->assign('active', 1);
        $content = trim($this->view->render());

        // Content elements which are displayed after consent may add files to the page (e.g. the script
        // of a map) or may not be cacheable. Such files would be loaded without consent on a cached
        // page, so render this element for each visitor. The page can not be cached statically then.
        if ($contentObject !== null && (
            str_contains($content, '<!--INT_SCRIPT')
            || $assets != $this->assetCollector->getState()
            || $pageAssets != $this->pageRenderer->getState()
        )) {
            $this->assetCollector->updateState($assets);
            $this->pageRenderer->updateState($pageAssets);
            $contentObject->convertToUserIntObject();
            return '';
        }

        $this->view->assign('active', 0);
        $blocked = trim($this->view->render());
        $this->view->assignMultiple([
            'cookieuid' => $cookieUid,
            'blocked' => $blocked,
            // Keeps double quotes, because TYPO3 searches for "fileadmin/ etc. to add config.absRefPrefix
            'escapedContent' => str_replace(['&', '<', '>', "'"], ['&amp;', '&lt;', '&gt;', '&#039;'], $content),
        ]);
        return trim($this->view->render('Consent'));
    }

    /**
     * Only use this for content that is not cached
     */
    private function hasConsent(int $cookieUid): bool
    {
        $consent = (string)($this->request->getCookieParams()['waconcookiemanagement'] ?? '');
        $consent = explode('ts', preg_replace('/^setwcm/', '', $consent))[0];
        return $consent === 'max' || ($cookieUid > 0 && in_array((string)$cookieUid, explode('c', $consent), true));
    }

    /**
     * Choices made before this date are deleted by waconcookiemanagement.js. This is
     * not part of the templates, so that it also works with overridden templates.
     */
    private function renderChangeDate(): string
    {
        $change = (int)($this->settings['change'] ?? 0);
        return $change > 0 ? '<template class="wcm-change" data-change="' . $change . '"></template>' : '';
    }

    /**
     * Button that stays visible on the screen and opens the cookie box. It is hidden until
     * waconcookiemanagement.js has moved it to its position. The distances are data attributes,
     * because a Content Security Policy may forbid inline styles. This is not part of the
     * templates, so that it also works with overridden templates.
     */
    private function renderFloatingButton(): string
    {
        if (!(bool)($this->settings['floatingButton'] ?? false)) {
            return '';
        }
        $position = ($this->settings['floatingButtonPosition'] ?? '') === 'left' ? 'left' : 'right';
        $label = trim((string)($this->settings['linktext'] ?? ''));
        if ($label === '') {
            $label = LocalizationUtility::translate('cookiefreigabe.setcookie', 'WaconCookieManagement') ?? 'Cookie Settings';
        }
        $label = htmlspecialchars($label);
        return '<button type="button" class="wcm-floating wcm-floating-' . $position . '" hidden'
            . ' data-side="' . $this->getDistance('floatingButtonDistanceSide') . '"'
            . ' data-bottom="' . $this->getDistance('floatingButtonDistanceBottom') . '"'
            . ' aria-haspopup="dialog" aria-label="' . $label . '" title="' . $label . '">'
            . '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">'
            . '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"'
            . ' d="M12.5 3a4 4 0 0 0 4 4.5a4 4 0 0 0 4.5 4.5a9 9 0 1 1-8.5-9z"/>'
            . '<g fill="currentColor"><circle cx="8.5" cy="9.5" r="1.4"/><circle cx="8" cy="15" r="1.4"/>'
            . '<circle cx="12.5" cy="12.5" r="1.4"/><circle cx="14.5" cy="16.5" r="1.4"/></g>'
            . '</svg></button>';
    }

    /**
     * Distance of the floating button in pixels, 20 if nothing is configured. 0 is a valid value.
     */
    private function getDistance(string $setting): int
    {
        $distance = $this->settings[$setting] ?? '';
        return is_numeric($distance) ? max(0, (int)$distance) : 20;
    }

    /**
     * Data for waconcookiemanagement.js, which loads the Google Tag Manager after consent. This is
     * not part of the templates, so that it also works with overridden templates.
     *
     * @param iterable[] $cookieGroups Cookies which are not necessary
     */
    private function renderGoogleTagManager(array $cookieGroups): string
    {
        $containerId = trim((string)($this->settings['googleTagManagerId'] ?? ''));
        if (!preg_match('/^GTM-[A-Z0-9]+$/', $containerId)) {
            return '';
        }
        $consentTypes = [];
        foreach ($cookieGroups as $cookies) {
            foreach ($cookies as $cookie) {
                $types = GeneralUtility::trimExplode(',', (string)$cookie->getGoogleConsent(), true);
                if ($types !== []) {
                    $consentTypes[$cookie->getUid()] = $types;
                }
            }
        }
        if ($consentTypes === []) {
            return '';
        }
        return '<template class="wcm-gtm" data-id="' . $containerId . '" data-consent="'
            . htmlspecialchars(json_encode($consentTypes)) . '"></template>';
    }

    /**
     * Clears the cached page when one of these records is changed
     */
    private function addCacheTags(string ...$tags): void
    {
        $this->request->getAttribute('frontend.cache.collector')?->addCacheTags(
            ...array_map(static fn(string $tag) => new CacheTag($tag), $tags)
        );
    }
}
