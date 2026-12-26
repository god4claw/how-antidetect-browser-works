# Источники

Ссылки сгруппированы по темам. В конце каждой главы указаны источники именно для неё; здесь — сводный список и условия, при которых он проверялся.

Дата проверки ссылок и документации вендоров — **26 декабря 2026 года**, если не сказано иное. Документация продуктов, исходники Chromium и Firefox, а также режимы API меняются; перед использованием в проекте перепроверяйте первоисточник.

## Стенд и его данные

- [Стенд profile-boundaries](../experiments/profile-boundaries/README.md) — протокол, таблицы, ограничения.
- [Сводка прогонов](../experiments/profile-boundaries/SUMMARY.md) — генерируется из сырых данных.
- [Сводный JSON измерений](../experiments/profile-boundaries/raw/summary.json); [context-alpha](../experiments/profile-boundaries/raw/context-alpha.json), [profile-alpha](../experiments/profile-boundaries/raw/profile-alpha.json) и соседние файлы — полные ответы.
- [collect.mjs](../experiments/profile-boundaries/collect.mjs), [probe.js](../experiments/profile-boundaries/probe.js), [report.mjs](../experiments/profile-boundaries/report.mjs) — воспроизводимый код.

## Спецификации и стандарты

- W3C, [Fingerprinting Guidance](https://www.w3.org/TR/fingerprinting-guidance/) — активный и пассивный фингерпринтинг, идентифицируемость, связываемость.
- IETF, [RFC 6973 — Privacy Considerations for Internet Protocols](https://www.rfc-editor.org/rfc/rfc6973).
- WICG, [User-Agent Client Hints](https://wicg.github.io/ua-client-hints/) — бренды, GREASE, низко-/высокоэнтропийные поля.
- Chrome for Developers, [User-Agent Client Hints](https://developer.chrome.com/docs/privacy-security/user-agent-client-hints/); Chromium, [User-Agent reduction](https://www.chromium.org/updates/ua-reduction/) — практическое поведение Chrome.
- W3C, [WebDriver](https://w3c.github.io/webdriver/) — `webdriver-active`, `navigator.webdriver`, автоматизация.
- W3C, [Web Authentication: WebAuthn](https://www.w3.org/TR/webauthn-3/); MDN, [Web Authentication API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API).
- ECMA-402, [ECMAScript Internationalization API Specification](https://tc39.es/ecma402/); IANA, [Time Zone Database](https://www.iana.org/time-zones).
- Khronos, [WebGL 2.0 Specification](https://registry.khronos.org/webgl/specs/latest/2.0/), [WEBGL_debug_renderer_info](https://registry.khronos.org/webgl/extensions/WEBGL_debug_renderer_info/); W3C, [WebGPU Specification](https://www.w3.org/TR/webgpu/).
- W3C, [Web Audio API](https://www.w3.org/TR/webaudio-1.1/) (Working Draft, сентябрь 2026); [WebAssembly Core Specification](https://webassembly.github.io/spec/core/).
- W3C, [Pointer Events](https://www.w3.org/TR/pointerevents/), [Touch Events](https://www.w3.org/TR/touch-events/); MDN, [Media Queries: pointer](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer), [hover](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover).
- WICG, [Local Font Access](https://wicg.github.io/local-font-access/).
- IETF, [mDNS ICE candidates](https://datatracker.ietf.org/doc/html/draft-ietf-mmusic-mdns-ice-candidates); [RFC 9000 — QUIC](https://www.rfc-editor.org/rfc/rfc9000).
- MDN: [`Navigator.userAgentData`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgentData), [`Navigator.hardwareConcurrency`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/hardwareConcurrency), [`Navigator.deviceMemory`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory), [`OfflineAudioContext`](https://developer.mozilla.org/en-US/docs/Web/API/OfflineAudioContext), [`OffscreenCanvas`](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas), [`CanvasRenderingContext2D.measureText()`](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/measureText), [`CanvasRenderingContext2D.getImageData()`](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/getImageData), [`HTMLCanvasElement.toBlob()`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob), [`MediaDevices.enumerateDevices()`](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/enumerateDevices), [`SpeechSynthesis.getVoices()`](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices), [`RTCPeerConnection`](https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection), [`Function.prototype.toString()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/toString), [`Intl.DateTimeFormat.prototype.resolvedOptions()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions), [`Date.prototype.getTimezoneOffset()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset).

## Chromium, Blink, V8, DevTools Protocol

- Chromium, [User Data Directory](https://chromium.googlesource.com/chromium/src/+/main/docs/user_data_dir.md) и [Process model and site isolation](https://chromium.googlesource.com/chromium/src/+/main/docs/process_model_and_site_isolation.md).
- Chromium, [Multi-process architecture](https://www.chromium.org/developers/design-documents/multi-process-architecture/) и [Site Isolation](https://www.chromium.org/Home/chromium-security/site-isolation/).
- Chromium, [Network Service](https://chromium.googlesource.com/chromium/src/+/main/services/network/README.md), контракт [`NetworkContext`](https://chromium.googlesource.com/chromium/src/+/main/services/network/public/mojom/network_context.mojom) и [Proxy support in Chrome](https://chromium.googlesource.com/chromium/src/+/HEAD/net/docs/proxy.md).
- Chromium, [`http_stream_factory_job.cc`](https://chromium.googlesource.com/chromium/src/+/main/net/http/http_stream_factory_job.cc) — условие для QUIC через прокси.
- Chromium, политика [`WebRtcIPHandling`](https://chromium.googlesource.com/chromium/src/+/main/components/policy/resources/templates/policy_definitions/WebRtc/WebRtcIPHandling.yaml) и [`peer_connection_dependency_factory.cc`](https://chromium.googlesource.com/chromium/src/+/main/third_party/blink/renderer/modules/peerconnection/peer_connection_dependency_factory.cc).
- Chromium, [`runtime_features.cc`](https://chromium.googlesource.com/chromium/src/+/main/content/child/runtime_features.cc) и [`navigator.cc`](https://chromium.googlesource.com/chromium/src/+/main/third_party/blink/renderer/core/frame/navigator.cc) — условия `AutomationControlled` и `navigator.webdriver`.
- Chromium, [`inspector_emulation_agent.cc`](https://chromium.googlesource.com/chromium/src/+/main/third_party/blink/renderer/core/inspector/inspector_emulation_agent.cc) — область override'ов, `setAutomationOverride`.
- Chromium, [`user_agent_utils.cc`](https://chromium.googlesource.com/chromium/src/+/main/components/embedder_support/user_agent_utils.cc) — формирование UA и метаданных; [`components/embedder_support/`](https://source.chromium.org/chromium/chromium/src/+/main:components/embedder_support/user_agent_utils.cc).
- [Chrome DevTools Protocol: Emulation](https://chromedevtools.github.io/devtools-protocol/tot/Emulation/), [Network](https://chromedevtools.github.io/devtools-protocol/tot/Network/), [Runtime](https://chromedevtools.github.io/devtools-protocol/tot/Runtime/).
- V8, коммиты [`61a90754`](https://chromium.googlesource.com/v8/v8/+/61a90754) и [`e08e9734`](https://chromium.googlesource.com/v8/v8/+/e08e9734) — изменение инспекторских preview в мае 2025.
- [ANGLE](https://chromium.googlesource.com/angle/angle/) / [google/angle](https://github.com/google/angle), [Dawn](https://dawn.googlesource.com/dawn/), [Skia](https://skia.org/docs/), [V8](https://v8.dev/).
- Google Chrome Developers, [Headless mode](https://developer.chrome.com/docs/automation-and-testing/headless); Chromium, [Release schedule](https://chromiumdash.appspot.com/schedule).
- [Playwright: Browser contexts](https://playwright.dev/docs/browser-contexts), [Browser API](https://playwright.dev/docs/api/class-browser#browser-new-context), [`launchPersistentContext`](https://playwright.dev/docs/api/class-browsertype#browser-type-launch-persistent-context).

## Приватные браузеры и защиты от фингерпринтинга

- Tor Project, [Fingerprinting protections](https://support.torproject.org/tor-browser/features/fingerprinting-protections/); Tor Design Document, [Fingerprinting defenses](https://2019.www.torproject.org/projects/torbrowser/design/#fingerprinting-linkability).
- Firefox Source Docs, [Resist Fingerprinting implementation](https://source.firefox.dev/docs/toolkit/components/resistfingerprinting/resistfingerprinting/implementation.html); исходники [RFPTargets.inc](https://searchfox.org/mozilla-central/source/toolkit/components/resistfingerprinting/RFPTargets.inc).
- Brave, [Fingerprinting Protections](https://github.com/brave/brave-browser/wiki/Fingerprinting-Protections) и [Brave Core](https://github.com/brave/brave-core).
- WebKit, [Private Browsing 2.0](https://webkit.org/blog/15697/private-browsing-2-0/) (июль 2024) и [WebKit Features in Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/) (октябрь 2025).
- «Как антифрод детектит отпечаток браузера»: [репозиторий](https://github.com/god4claw/how-fingerprint-detection-works/tree/main), [§7 о следах подмены](https://github.com/god4claw/how-fingerprint-detection-works/blob/main/docs/3-browser/07-js-engine.md), [§10 чек-лист](https://github.com/god4claw/how-fingerprint-detection-works/blob/main/docs/4-checks/10-checklist.md), [§15 мобильные](https://github.com/god4claw/how-fingerprint-detection-works/blob/main/docs/5-gaps/15-mobile.md).
- «Как антифрод детектит прокси»: [репозиторий](https://github.com/god4claw/how-proxy-detection-works/tree/main).

## Вендорская документация антидетектов

Всё, что сказано о продуктах, — **заявления вендоров и описание их документации**, а не независимая проверка. Продукты перечислены для ориентации; их упоминание не является рекомендацией.

- Kameleo: [Fingerprints](https://developer.kameleo.io/02-concepts/01-fingerprints.md), [Proxies](https://developer.kameleo.io/02-concepts/03-proxies.md), [Teamwork](https://developer.kameleo.io/02-concepts/05-teamwork.md).
- Multilogin: [Help index](https://multilogin.com/help/llms.txt), [Fingerprint settings](https://multilogin.com/help/profile-settings-fingerprint-section/).
- GoLogin: [Orbita Browser](https://gologin.com/docs/orbita-browser.md), [Profile settings](https://gologin.com/docs/profile-fingerprint-settings.md), [Cloud Browser](https://gologin.com/docs/api-reference/cloud-browser/what-is-gologin-cloud-browser.md).
- AdsPower: [Creating browser profiles](https://help.adspower.com/docs/creating_browser_profiles), [Fingerprint](https://help.adspower.com/docs/browser_fingerprint), [WebRTC modes](https://help.adspower.com/docs/How-to-choose-WebRTC-mode), [API](https://help.adspower.com/docs/api), [Cloud Browser](https://help.adspower.com/docs/Open-Profiles-with-Cloud-Browser).
- Dolphin{anty}: [Fingerprint settings](https://docs.dolphin-anty.com/en/working-with-fingerprints/digital-fingerprint-and-profile-settings-in-dolphin-anty.md), [Cloud sync](https://docs.dolphin-anty.com/en/working-with-profiles/profile-cloud-sync.md), [API automation](https://docs.dolphin-anty.com/en/api/basic-automation-dolphin-anty).
- Octo Browser: [Profile settings](https://docs.octobrowser.net/en/profiles/browser-profile-settings/), [API](https://docs.octobrowser.net/en/api/start-api/), [Team settings](https://docs.octobrowser.net/en/start/team-settings/), [Mobile requirements](https://docs.octobrowser.net/en/mobile/requirements/), [Mobile CDP limitations](https://docs.octobrowser.net/en/api/cdp-automation/).
- Undetectable: [Configurations](https://docs.undetectable.io/browser-configurations/browser-fingerprints-vs-configurations/), [Create and run](https://docs.undetectable.io/working-with-profiles/create-and-run/), [API](https://docs.undetectable.io/api/).
- MoreLogin: [Help index](https://support.morelogin.com/en/), [Profile settings](https://support.morelogin.com/en/articles/10204297-profile-settings), [End-to-end encryption](https://support.morelogin.com/en/articles/10244805-end-to-end-encryption).

## Открытые проекты

- [Camoucat](https://github.com/daijro/camoucat) (ранее Camoufox; прежний адрес `daijro/camoufox` перенаправляет); лончеры — [CamouBrowser/camoucore](https://github.com/CamouBrowser/camoucore); генератор идентичностей [BrowserForge](https://github.com/daijro/browserforge). Canvas на реальном GPU, аудио без шума, сохранение возможности детекта — утверждения README, не независимая проверка.
- [Patchright](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright) — форк Playwright; заявления README об обходе автоматизационных утечек и признание ограничений.
- [undetected-chromedriver](https://github.com/ultrafunkamsterdam/undetected-chromedriver), [nodriver](https://github.com/ultrafunkamsterdam/nodriver), [zendriver](https://github.com/cdpdriver/zendriver) — инструменты автоматизации; не антидетект-браузеры в полном смысле.
- [rebrowser-patches](https://github.com/rebrowser/rebrowser-patches) — исследовательские патчи Puppeteer/Playwright против утечек CDP; README оговаривает хрупкость.
- [puppeteer-extra-plugin-stealth](https://github.com/berstend/puppeteer-extra/tree/master/packages/puppeteer-extra-plugin-stealth) — набор JS-эвазий.
- [Puppeteer issue #8867](https://github.com/puppeteer/puppeteer/issues/8867) — Service Worker и переопределение `userAgentData`.
- [CreepJS](https://github.com/abrahamjuliot/creepjs), [BrowserLeaks](https://browserleaks.com/), [BrowserScan](https://www.browserscan.net/) — диагностические инструменты; их оценки не равны вердикту антифрода. BrowserScan аффилирован с AdsPower.

## Исследования и критика

- P. Eckersley, [How Unique Is Your Web Browser?](https://coveryourtracks.eff.org/static/browser-uniqueness.pdf) (EFF, 2010) — 83,6 % уникальных, около 18,1 бита энтропии простого отпечатка.
- H. Venugopalan et al., [FP-Inconsistent: Measurement and Analysis of Fingerprint Inconsistencies in Evasive Bot Traffic](https://arxiv.org/abs/2406.07647), IMC 2025, [DOI 10.1145/3730567.3732919](https://doi.org/10.1145/3730567.3732919). В абстракте: 20 бот-сервисов, полмиллиона запросов, средний обход DataDome 52,93 %, BotD 44,56 %; детектор несоответствий снизил evasion на 48,11 % и 44,95 % соответственно. Мы не воспроизводили исследование; числа приведены по публикации.
- [Browser Polygraph](https://doi.org/10.1145/3646547.3688455), IMC 2024 — ML-детект «фрод-браузеров», развёрнутый у финансовой компании; публичных error rates в абстракте нет.
- [DrawnApart](https://doi.org/10.1145/3830402), ACM TOPS 2026 — удалённый GPU-фингерпринтинг по производственным вариациям; один канал, не оценка всех антидетектов.
- «Breaking the Shield» (WWW 2025), [DOI 10.1145/3696410.3714713](https://doi.org/10.1145/3696410.3714713) — анализ canvas-защит 18 расширений и встроенных механизмов; авторы сообщают об успешных атаках на все проверенные механизмы рандомизации. Это приватные браузеры и расширения, а не коммерческие антидетекты.
- Cloudflare, [Bot scores](https://developers.cloudflare.com/bots/concepts/bot-score/) — описание собственной оценки, не публичное доказательство обхода.
- Fingerprint, [Anti-detect browser detection](https://fingerprint.com/blog/anti-detect-browser-detection/) — корпоративный блог; заявления о распознавании AdsPower, Dolphin, Octo и GoLogin не сопровождаются публичными error rates и независимо не проверены.

## Версии и даты

| Что | Версия / состояние на 2026-12-26 |
|---|---|
| Стенд `profile-boundaries` | Google Chrome `159.0.8154.113`, Playwright-core `1.60.0`, Node `v24.22.0`, Windows 10 x64 (сборка 19045), headless |
| Снимаемые поверхности | Chrome 159, измерение 2026-12-26; сырые данные в `experiments/profile-boundaries/raw/` |
| Chromium/Blink/V8 | ссылки ведут на `main`; поведение конкретной сборки может отличаться от текущего main |
| Camoucat | по данным сопровождающих на 2026-12-26: pre-release `v159.0-beta.52` (21.12.2026), PyPI `camoucat` 0.5.12 (14.12.2026), `camoucore` 0.9.4 (24.12.2026); не проверялось независимо |
| Patchright | драйвер `v1.66.1` по README на 2026-12-18; заявления авторов |
| undetected-chromedriver / nodriver | PyPI 3.5.5 (17.02.2024) / 0.50.99 (26.10.2026) по данным сопровождающих |
| Документация вендоров | проверена 2026-12-26; режимы и названия могут меняться |
| Исследования | FP-Inconsistent — IMC 2025 (arXiv v3, сентябрь 2025); Browser Polygraph — IMC 2024; DrawnApart — ACM TOPS 2026 |

Зачем это в разборе: утверждения о «невидимости» и «нативности» зависят от версии движка, поведения API и даты. Если вы ссылаетесь на цифры или режимы из этого текста, фиксируйте дату и перепроверяйте первоисточник.

## Лицензия

- [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/), полный текст — в [LICENSE](../LICENSE).

---

<sub>[← Оглавление](README.md) · [На главную](../README.md)</sub>
