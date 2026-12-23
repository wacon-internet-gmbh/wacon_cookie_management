# Wacon Cookie Management
WCM ist eine TYPO3 Extension, die es den Besuchern Ihrer Website erlaubt, die benutzten Cookie-Einstellungen selber zu kontrollieren.

## Kompatibilität
| Extension | TYPO3       | PHP            |
|-----------|-------------|----------------|
| 7.x - 8.x | 13.4 - 14   | ab 8.2         |
| 5.x - 6.x | 12.4 - 13.4 | ab 8.1         |
| 4.x       | 11.5 - 12.4 | ab 7.4         |
| 3.x       | 10.4 - 11.5 | ab 7.4         |
| 2.x       | 9.5 - 10.4  |                |
| 1.x       | 7.6 - 9.5   |                |

## Update auf Version 8
Version 8.0.0 ändert das Verhalten bestehender Websites: jQuery wird zum Beispiel nicht mehr geladen und nicht akzeptierte Cookies werden gelöscht. Bitte lesen Sie vor dem Update die Update-Hinweise in [CHANGES.md](CHANGES.md) (englisch).

## Installation & Konfiguration
1. Installieren Sie die Extension mit Composer (`composer req waconcookiemanagement/wacon-cookie-management`) oder laden Sie sie aus dem TYPO3 Extension Repository herunter und aktivieren Sie sie im Extension Manager
2. Fügen Sie Ihrer Site das Site Set "WaconCookieManagement" hinzu oder binden Sie das statische Template "Wacon Cookie Management" in Ihr Root-Template ein. Verwenden Sie nicht beides

## Cookies anlegen
1. Erstellen Sie einen Ordner im Seitenbaum
2. Tragen Sie die ID dieses Ordners in der TypoScript-Konstante bzw. Site-Einstellung `plugin.tx_waconcookiemanagement_cookiefreigabe.settings.cookieStorage` ein
3. Wechseln Sie im angelegten Ordner auf die Listenansicht und legen Sie für jedes Cookie, das Sie auf der Website nutzen, einen neuen Datensatz an (Wacon Cookie Management -> Cookie)
4. Füllen Sie die Felder aus und speichern Sie den Datensatz
5. Tragen Sie im Feld "Cookiename" die genauen Namen der Cookies ein, getrennt durch Komma. "*" ist ein Platzhalter (z. B. "_ga, _ga_*"). Cookies, die ein Besucher nicht akzeptiert hat, werden gelöscht, aber nur, wenn ihre Namen in diesem Feld eingetragen sind. Cookies fremder Domains (z. B. facebook.com) können nicht gelöscht werden

## Cookiebox einbinden
1. Erstellen Sie ein Inhaltselement "WCM Cookie - Freigabe" auf einem Teil der Website, der auf jeder Seite geladen wird, z. B. im Footer
2. Füllen Sie im Reiter "Configuration" die Felder aus, z. B. die Links zu Impressum und Datenschutzerklärung. Auf der Seite mit der Datenschutzerklärung öffnet sich die Cookiebox nicht automatisch
3. (optional) Wenn Sie "Letzte Änderung an den Cookies" setzen, werden alle Besucher erneut gefragt, die ihre Auswahl vor diesem Datum getroffen haben
4. (optional) Legen Sie fest, wie viele Tage die Auswahl der Besucher gespeichert bleibt. Bei 0 gilt der Wert aus TypoScript bzw. den Site-Einstellungen (`plugin.tx_waconcookiemanagement_cookiefreigabe.settings.cookieLifetime`, Standard: 365)
5. (optional) Aktivieren Sie den schwebenden Button, siehe unten

### Schwebender Button für die Cookie-Einstellungen
Der runde Button mit Cookie-Symbol bleibt unten am Bildschirmrand sichtbar und öffnet die Cookiebox wieder. Er ist standardmäßig ausgeschaltet.

![Website mit schwebendem Button unten rechts](Documentation/Images/Configuration/floating-button.png)

1. Leeren Sie nach einem Update der Extension alle TYPO3-Caches
2. Öffnen Sie das Inhaltselement "WCM Cookie - Freigabe" und schalten Sie im Reiter "Configuration" den Punkt "Schwebender Button für die Cookie-Einstellungen" ein
3. Bestätigen Sie, dass TYPO3 speichern und neu laden darf. Erst danach erscheinen die weiteren Felder
4. Wählen Sie die Position (unten rechts oder unten links) und die Abstände zum seitlichen und unteren Rand in Pixeln (Standard: 20). Vergrößern Sie die Abstände, wenn der Button andere Elemente verdeckt
5. Speichern Sie das Inhaltselement

Der Button erscheint nur auf Seiten, die das Inhaltselement enthalten. Binden Sie es deshalb z. B. im Footer ein. Der Textlink bleibt zusätzlich sichtbar. Die Farben können Sie in Ihrem eigenen CSS ändern, ein Beispiel steht in [Documentation/Configuration/Index.rst](Documentation/Configuration/Index.rst).

## Externe Scripte und Inhalte einbinden
1. Erstellen Sie ein Inhaltselement "WCM Externe Ressource einbinden" an der Stelle, an der der Inhalt erscheinen soll
2. Wählen Sie das benötigte Cookie aus. Ohne Cookie wird der Inhalt nur geladen, wenn der Besucher alle Cookies akzeptiert
3. Fügen Sie das Script oder den HTML-Code ein oder wählen Sie Inhaltselemente aus, die nach der Einwilligung angezeigt werden
4. (optional) Bei sichtbaren Inhalten (z. B. Google Maps) können Sie einen Text, ein Bild oder Inhaltselemente festlegen, die bis zur Einwilligung angezeigt werden

Für Scripte ohne sichtbaren Inhalt, z. B. für Statistik, verwenden Sie das Inhaltselement "WCM Script in Header einbinden".

## Weitere Funktionen
Statisches Caching, Google Tag Manager mit Consent Mode v2, eigene Templates, Links zur Cookiebox in Texten und Scripte im `<head>` sind in [Documentation/Configuration/Index.rst](Documentation/Configuration/Index.rst) beschrieben (englisch).

## Lizenz
Diese Extension ist eine Erweiterung des Content Management System TYPO3 und unterliegt der GNU GPL Version 2.

## Weitere Infos
[Weitere Informationen auf unserer Homepage](https://www.wacon.de/typo3-service/eigene-extensions/wacon-cookie-management.html "Informationen zu unserer TYPO3 Extension wacon_cookie_management")

[PDF-Handout für TYPO3-Redakteure](https://www.wacon.de/internetagentur/downloads/typo3_extension_wcm.pdf)
