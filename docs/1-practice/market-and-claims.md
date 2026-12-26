# Рынок и обещания: кто что продаёт

<sub>[Главная](../../README.md) · [Часть 1](README.md) · [← Что выбрать](choose-antidetect.md) · [Часть 2. Анатомия →](../2-anatomy/README.md)</sub>

Рынок антидетект-браузеров выглядит как множество непохожих продуктов: одни продают «невидимость», другие — «фермы аккаунтов», третьи — «безопасную работу с несколькими аккаунтами». По документации большинство из них собирают один и тот же набор инженерных блоков. Различаются качество исполнения, открытость, канал поставки и то, насколько честно продукт описывает свои границы.

Ниже — обзор классов и representative-вендоров по их публичной документации на декабрь 2026 года. **Это не рейтинг и не независимая проверка:** всё, что сказано о вендоре, — его собственные утверждения или описание задокументированных режимов. Цены и состав тарифов мы намеренно не сравниваем: они меняются быстрее, чем выходит новая версия Chromium.

## Четыре семейства

### 1. Приватные браузеры: защита от слежки, не фабрика личностей

Tor Browser, Firefox с Resist Fingerprinting, Brave и приватные режимы Safari решают задачу «не дать трекерам собрать о вас устойчивый профиль». Они не управляют десятками аккаунтов и не выдают каждому новое устройство. Их философия часто противоположна антидетекту:

- **Tor Browser** стремится к единообразию: стандартизирует UA-платформы, ограничивает перечисление шрифтов и языки, блокирует извлечение canvas-пикселей, применяет letterboxing к размерам окна. Цель — чтобы пользователи сливались в немногочисленные группы, а не уникально различались.
- **Firefox RFP** — набор точечных защит в Gecko: среди целей есть canvas, locale/timezone, экраны, таймеры, медиа, шрифты, WebGL, аудио. RFP по умолчанию выключен и включается настройкой; это не то же самое, что расширение-антидетект.
- **Brave** комбинирует нормализацию и рандомизацию значений. Seed для искажений зависит от сессии, сайта и области хранилища; один и тот же сайт в рамках сессии видит согласованное значение, но после перезапуска оно меняется. Для антидетект-профиля такая политика вредна: там нужна стабильность между запусками.
- **Safari/WebKit** в приватном режиме добавляет малый шум к canvas, WebGL readback и аудио-буферам; в следующих версиях развивает точечную защиту от известных фингерпринт-скриптов.

Приватный браузер уместен, если цель — меньше слежки. Как основа антидетект-сервиса он неудобен: философия единообразия или частой ротации не даёт управляемо поддерживать много разных постоянных устройств.

### 2. Коммерческие антидетект-браузеры: менеджер + движок

Это основной рынок, о котором говорят «антидетекты». По документации зрелые продукты здесь продают не одну подмену, а четыре вещи вместе: **изолированные профили, собственный движок с набором настроек, привязку прокси/локали/пояса и командную/автоматизационную обвязку**.

| Продукт | Движок по документации | Как описывают подмена | Что заявляют про сеть и команду |
|---|---|---|---|
| **Kameleo** | собственные Chroma (Chrome/Edge) и Junglefox (Firefox); локальный движок + приложение, возможны облачные профили | «реальные» наборы параметров устройств, согласованные между собой; часть полей меняется только вместе, а не вручную | отдельный прокси на профиль (HTTP/HTTPS, SOCKS5, SSH), авто-согласование TZ/гео/WebRTC; Selenium/Playwright/Puppeteer API; блокировка одновременного запуска профиля; headless-режимы |
| **Multilogin** | по документации — облачные Android-телефоны плюс изолированные браузерные профили; движок браузерных профилей в текущем help не раскрыт | для браузерных профилей режимы Masked/Real/Custom/Disabled: WebRTC, время, экран, шрифты, медиа, Navigator, WebGL/WebGPU; Canvas по умолчанию Real, доступны Noise/Disabled; AudioContext Real/Noise | браузерные профили локально или в облаке; отдельно продаются облачные Android-телефоны (Android 10–16, 30+ моделей — заявление вендора) |
| **GoLogin** | Orbita, собственный Chromium; Firefox-профилей нет; десктопное приложение и Cloud Browser на серверах | Navigator, экран, CPU/RAM, языки, шрифты, медиа, ClientRects; Canvas/WebGL/AudioContext, для Canvas есть Off/Block/Add Noise; TZ и геолокация по IP | прокси на профиль, WebRTC «по IP» или Off; Playwright/Puppeteer/Selenium и REST API; облачные Android-телефоны как отдельная услуга |
| **AdsPower** | SunBrowser на Chrome и FlowerBrowser на Firefox; локальные и облачные профили | UA, WebRTC, TZ, гео, языки, экран, шрифты, медиа, Canvas, WebGL, AudioContext, ClientRects, SpeechVoices, WebGPU, MAC | HTTP/HTTPS, SOCKS5, SSH, IPv4/IPv6; Cloud Browser с ограничениями по версиям движков и числу одновременных сессий; Local API и headless CLI; документация сама предупреждает, что режим WebRTC Replace может быть замечен, а Disabled ломает звонки |
| **Dolphin{anty}** | Chrome-семейство Anty; вендор заявляет подмену «на уровне ядра», а не JS-инъекцией | 20+ сигналов: UA, WebRTC, WebGL/WebGPU, canvas, ClientRects, TZ, языки, гео, CPU/RAM, MAC, шрифты, аудио, экран, медиа, порты; режимы Real/Noise/Off/Manual для разных групп | прокси-чекер, автоматическое следование TZ/языков за IP; локальные профили, облачная синхронизация при закрытии; CDP для Puppeteer/Playwright/Selenium; 2FA |
| **Octo Browser** | Chromium для десктопных профилей; отдельные мобильные приложения | экран, шрифты, CPU, RAM, renderer, UA; официальная документация предупреждает, что ручная смена UA или несовместимое железо ломают целостность отпечатка | HTTP/HTTPS/SOCKS5/SSH, IPv4/IPv6 и VPN-протоколы, Proxy Manager; Playwright/Puppeteer/Selenium/CDP API; роли и аудит в командных тарифах; реальные мобильные приложения для Android/iOS, а не только mobile-шаблон |
| **Undetectable** | десктопное приложение Windows/macOS; профили локальные или облачные | конфигурации собраны с реальных браузеров/устройств; пользователь может менять ограниченный набор (UA, CPU, RAM до 8 ГБ, языки, экран для Windows-конфигураций); сами вендоры советуют брать конфигурацию под хост и актуальный Chrome | проверка прокси, локальный API для Puppeteer/Playwright/Selenium; облачные профили и Private Storage как отдельные возможности |
| **MoreLogin** | локальные и облачные браузерные профили (упоминаются ядра Chrome и Firefox), облачные Android-телефоны | UA, TZ, языки, разрешение, шрифты, гео, CPU, память, Canvas/WebGL/AudioContext/медиа/ClientRects в режимах Noise/Authentic; WebGPU по WebGL/Real/Disabled; SpeechVoices Privacy/Authentic; WebRTC несколько режимов | облачные браузеры и Android-телефоны, API/MCP и RPA; заявлено сквозное шифрование профиля с ключевым файлом и перепроверкой |

Даже из этой таблицы видно, насколько разными словами описывают похожие вещи. «Noise» у одного может означать детерминированную поправку, у другого — случайные значения, которые вендор считает стабильными только на одной машине. «Real» может означать «не трогать хост», а «Masked» — «подменить согласованно». Поэтому сравнивать продукты по списку галочек бессмысленно: нужно понимать, какой режим что делает и что остаётся нативным.

### 3. Открытые движки и библиотеки автоматизации

Открытый код полезен как источник проверяемых механизмов. Но не все проекты решают одну задачу.

- **[Camoucat](https://github.com/daijro/camoucat)**, ранее Camoufox, — Firefox-сборка, в которой ответы на fingerprint-запросы меняются в нативном коде C++, а не только скриптом страницы. Проект переехал и сменил имя; лончеры развиваются отдельно в `CamouBrowser/camoucore`. По README, сборка использует Juggler-мост Playwright в изолированном мире, поддерживает подмену navigator/заголовков, экрана/CSS, WebGL, поставляемых шрифтов, голосов, локали/пояса, гео и WebRTC. При этом README честно оговаривает: canvas использует реальные GPU-пиксели (кросс-ОС readback рандомизируется), аудио не зашумляется, IP сам по себе не скрывается, а браузер может быть обнаружен. Это заявления сопровождающих, а не результаты независимого аудита.
- **[Patchright](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright)** — форк драйвера Playwright, нацеленный на артефакты автоматизации: избегает автоматического `Runtime.enable`, отключает Console API, меняет автоматизационные флаги запуска, добавляет поддержку closed shadow root. Это не антидетект с подменой железа. README сам признаёт, что init-скрипты через Routes уязвимы к тайминговым атакам, а часть тестов Playwright не проходит.
- **[undetected-chromedriver](https://github.com/ultrafunkamsterdam/undetected-chromedriver)** и его преемник **[nodriver](https://github.com/ultrafunkamsterdam/nodriver)** — патчи драйвера/CDP-подход. Первый борется с известными маркерами ChromeDriver, второй общается с браузером по CDP напрямую. Ни один не является менеджером профилей и полноценной подменой отпечатка; README `undetected-chromedriver` прямо говорит, что IP он не скрывает.
- **[puppeteer-extra-plugin-stealth](https://github.com/berstend/puppeteer-extra/tree/master/packages/puppeteer-extra-plugin-stealth)** — набор JS-эвазий поверх Puppeteer (в версии 2.11.2 — 16 модулей). Полезен для точечной автоматизации, но, как и любой набор обёрток, оставляет вопрос нативных инвариантов и полноты покрытия.

Эти проекты полезны для понимания механики: один можно запустить, прочитать исходники, воспроизвести. Но «открытый» не значит «лучше скрывает»: у каждого свой слой и свои границы.

### 4. Облачные телефоны и мобильная граница

В конце 2026 года рынок заметно сместился к мобильным сценариям. Multilogin продвигает облачные Android-телефоны как отдельный продукт, GoLogin продаёт Cloud Android, MoreLogin упоминает облачные Android-телефоны, Octo развивает настоящие мобильные приложения. Это важно различать:

- **mobile-шаблон в десктопном антидетекте** — подмена экрана, DPR, touch-событий, UA/Client Hints под телефон. Всё ещё десктопный Chromium/Firefox ([§15](../5-gaps/15-mobile-and-new.md)).
- **облачный Android-телефон** — виртуальное или реальное Android-устройство на стороне провайдера; оператор получает изображение/управление. Это уже другой класс инфраструктуры и другие гарантии.
- **мобильное приложение антидетекта** — клиент на вашем телефоне, который управляет профилями; не то же самое, что облачная ферма телефонов.

Маркетинг легко смешивает эти три вещи в одном слове «mobile». Вопрос в каждом случае один: где исполняется настоящий код браузера и какое у него окружение.

## Что в отрасли подтверждается независимо

Реклама обещает невидимость, но академические работы измеряют более скромную картину.

- **FP-Inconsistent (IMC 2025)** — одно из самых прямых измерений. Исследователи сделали honeysite с DataDome и BotD, получили трафик от 20 бот-сервисов и проанализировали около полумиллиона запросов. По их данным, в среднем обход DataDome достигал 52,93 %, BotD — 44,56 %. Но изменённые отпечатки часто были внутренне противоречивы. Предложенный детектор несоответствий снизил долю успешных обходов на 48,11 % против DataDome и на 44,95 % против BotD (формулировка абстракта; речь об относительном снижении) при 96,84 % верно отклонённых реальных пользователей. Это не тест перечисленных коммерческих вендоров и не универсальная вероятность детекта, но сильное свидетельство: обход реален и одновременно хрупок из-за несогласованности.
- **Browser Polygraph (IMC 2024)** — развёрнутая у крупной финансовой компании ML-система, которая по огрублённым признакам ищет «фрод-браузеры» и оценивает риск захвата аккаунта. Абстракт говорит об обнаружении подозрительных сессий, но не приводит публичных error rates и названий продуктов. Это пример того, что детект антидетекта рассматривается как отдельная прикладная задача, а не только маркетинг.
- **DrawnApart (ACM TOPS 2026)** — исследование удалённого GPU-фингерпринтинга по производственным различиям чипов; авторы заявляют, что проверка строки рендерера может выявлять подмену GPU. Это один канал, не приговор всем антидетектам, но напоминание, что подмена строки не меняет физическое железо.
- **Fingerprint (сентябрь 2026)** в корпоративном блоге заявляет, что её сигналы обнаружения подмены распознают профили AdsPower, Dolphin, Octo и GoLogin. Компания продаёт антифрод и не публикует error rates; это заявление вендора, а не независимое воспроизводимое измерение.
- **CreepJS** — открытый исследовательский инструмент, который показывает сигналы несоответствий и доверие по эвристикам. Он полезен для отладки, но его «trust» — не вердикт конкретного антифрода. **BrowserScan** на момент проверки активно продвигал AdsPower; его оценки «аутентичности» — коммерчески аффилированный чекер, а не нейтральный арбитр.

> [!IMPORTANT]
> Сильные стороны рынка реальны: зрелые вендоры действительно строят большие движки, собирают согласованные конфигурации и решают инфраструктурные задачи. Нереалистично другое — обещание гарантированного результата против любого сайта, в любой конфигурации, навсегда.

## Как читать обещания вендора

1. **«Собственный движок» ≠ «любая ОС».** Спросите, какой именно браузер и какая версия лежат в основе; какие платформы нативны, а какие эмулируются через Chromium/Firefox.
2. **«Уникальный отпечаток» — не всегда хорошо.** Уникальность нужна, чтобы не сливаться с другими вашими профилями, но не ценой редкой комбинации, которую запомнит антифрод ([§3](../2-anatomy/03-device-passport.md)).
3. **«Шум» не равен «реалистичное устройство».** Ищите в документации, каким образом шум согласован между API/потоками и зависит ли он от железа. Некоторые вендоры прямо предупреждают, что шум может зависеть от машины и хеши меняются между компьютерами.
4. **«WebRTC защищён» — уточните режим.** Disabled/Replace/Real/Forward могут ломать звонки, быть заметными или оставлять кандидатов. Смотрите, что сказано в примечаниях help-центра, а не только в заголовке функции.
5. **«Работает в облаке» — спросите, где браузер.** Облачный профиль, синхронизируемый локально, и браузер, исполняемый на сервере, — разные продукты с разными задержками и поверхностями.
6. **Скриншот с зелёной галочкой ничего не доказывает.** Нужны методика, версии, сырые данные и понимание, что именно проверялось. В этой статье мы даём сырые JSON именно поэтому.

## Итог

Рынок не делится на «честные» и «мошеннические» инструменты. В нём есть зрелые инженерные команды, которые продают управляемую множественность профилей и стараются не обещать невозможного, и есть маркетинг, который превращает «мы подменяем больше полей» в «нас невозможно обнаружить». Полезная позиция — инженерная: смотреть на движок, режимы, границы и воспроизводимость, а не на прилагательные.

---

### Источники

- Kameleo: [Fingerprints](https://developer.kameleo.io/02-concepts/01-fingerprints.md), [Proxies](https://developer.kameleo.io/02-concepts/03-proxies.md), [Teamwork](https://developer.kameleo.io/02-concepts/05-teamwork.md) — документация вендора.
- Multilogin: [Help index](https://multilogin.com/help/llms.txt), [Fingerprint settings](https://multilogin.com/help/profile-settings-fingerprint-section/) — документация вендора.
- GoLogin: [Orbita Browser](https://gologin.com/docs/orbita-browser.md), [Profile settings](https://gologin.com/docs/profile-fingerprint-settings.md), [Cloud Browser](https://gologin.com/docs/api-reference/cloud-browser/what-is-gologin-cloud-browser.md).
- AdsPower: [Creating browser profiles](https://help.adspower.com/docs/creating_browser_profiles), [Browser fingerprint](https://help.adspower.com/docs/browser_fingerprint), [WebRTC modes](https://help.adspower.com/docs/How-to-choose-WebRTC-mode), [API](https://help.adspower.com/docs/api).
- Dolphin{anty}: [Digital fingerprint and profile settings](https://docs.dolphin-anty.com/en/working-with-fingerprints/digital-fingerprint-and-profile-settings-in-dolphin-anty.md), [Cloud sync](https://docs.dolphin-anty.com/en/working-with-profiles/profile-cloud-sync.md).
- Octo Browser: [Profile settings](https://docs.octobrowser.net/en/profiles/browser-profile-settings/), [API](https://docs.octobrowser.net/en/api/start-api/), [Mobile requirements](https://docs.octobrowser.net/en/mobile/requirements/), [Mobile CDP limitations](https://docs.octobrowser.net/en/api/cdp-automation/).
- Undetectable: [Configurations](https://docs.undetectable.io/browser-configurations/browser-fingerprints-vs-configurations/), [Create and run](https://docs.undetectable.io/working-with-profiles/create-and-run/), [API](https://docs.undetectable.io/api/).
- MoreLogin: [Help index](https://support.morelogin.com/en/), [Profile settings](https://support.morelogin.com/en/articles/10204297-profile-settings), [End-to-end encryption](https://support.morelogin.com/en/articles/10244805-end-to-end-encryption).
- Tor Project, [Fingerprinting protections](https://support.torproject.org/tor-browser/features/fingerprinting-protections/); Firefox Source Docs, [RFP implementation](https://source.firefox.dev/docs/toolkit/components/resistfingerprinting/resistfingerprinting/implementation.html); Brave, [Fingerprinting Protections](https://github.com/brave/brave-browser/wiki/Fingerprinting-Protections); WebKit, [Private Browsing 2.0](https://webkit.org/blog/15697/private-browsing-2-0/).
- [Camoucat (ранее Camoufox)](https://github.com/daijro/camoucat), [Patchright](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright), [undetected-chromedriver](https://github.com/ultrafunkamsterdam/undetected-chromedriver), [nodriver](https://github.com/ultrafunkamsterdam/nodriver), [puppeteer-extra-plugin-stealth](https://github.com/berstend/puppeteer-extra/tree/master/packages/puppeteer-extra-plugin-stealth) — README и исходники проектов.
- FP-Inconsistent: [arXiv:2406.07647](https://arxiv.org/abs/2406.07647), [DOI 10.1145/3730567.3732919](https://doi.org/10.1145/3730567.3732919) (IMC 2025).
- Browser Polygraph: [DOI 10.1145/3646547.3688455](https://doi.org/10.1145/3646547.3688455) (IMC 2024).
- DrawnApart: [DOI 10.1145/3830402](https://doi.org/10.1145/3830402) (ACM TOPS 2026).
- Fingerprint, [Anti-detect browser detection](https://fingerprint.com/blog/anti-detect-browser-detection/) — корпоративный блог, заявление вендора.
- [CreepJS](https://github.com/abrahamjuliot/creepjs); [BrowserScan](https://www.browserscan.net/); Cloudflare, [Bot scores](https://developers.cloudflare.com/bots/concepts/bot-score/).

---

<sub>[← Что выбрать](choose-antidetect.md) · [Оглавление](../README.md) · [Часть 2. Анатомия →](../2-anatomy/README.md)</sub>
