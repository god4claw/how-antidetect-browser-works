# Сводка стенда profile-boundaries

Chrome 159.0.8154.113, Playwright 1.60.0, headless=true. Снято 2026-12-26T14:52:43.773Z.

| Прогон | Метка | Cookie / localStorage / IndexedDB после reload или перезапуска | SHA-256 портрета |
|---|---|---|---|
| `context-alpha` | `alpha` | `alpha` / `alpha` / `alpha` | `097d526e86c71563…` |
| `context-beta` | `beta` | `beta` / `beta` / `beta` | `097d526e86c71563…` |
| `profile-alpha` | `alpha` | `alpha` / `alpha` / `alpha` | `097d526e86c71563…` |
| `profile-beta` | `beta` | `beta` / `beta` / `beta` | `097d526e86c71563…` |

Серверный заголовок `Cookie`:

- `context-alpha`: `pbg_session=alpha`; до первой записи — `пусто`
- `context-beta`: `pbg_session=beta`; до первой записи — `пусто`
- `profile-alpha`: `pbg_session=alpha`; до первой записи — `пусто`
- `profile-beta`: `pbg_session=beta`; до первой записи — `пусто`

Уникальных SHA-256 среди финальных запусков: **1**.
Полные объекты отпечатка совпадают побайтно: **true**.
Первый и второй запуск каждого постоянного профиля дают одинаковый SHA-256: **true**.

## Стенограмма отпечатка (первый прогон)

```json
{
  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/159.0.0.0 Safari/537.36",
  "uaData": {
    "brands": [
      {
        "brand": "Google Chrome",
        "version": "159"
      },
      {
        "brand": "Not/A)Brand",
        "version": "8"
      },
      {
        "brand": "Chromium",
        "version": "159"
      }
    ],
    "platform": "Windows",
    "platformVersion": "10.0.0",
    "uaFullVersion": "159.0.8154.113"
  },
  "languages": [
    "en-US"
  ],
  "webdriver": true,
  "hardwareConcurrency": 16,
  "deviceMemory": 16,
  "screen": {
    "width": 1920,
    "height": 1080,
    "availWidth": 1920,
    "availHeight": 1080,
    "colorDepth": 24,
    "pixelDepth": 24,
    "dpr": 1,
    "innerWidth": 1280,
    "innerHeight": 720,
    "outerWidth": 1280,
    "outerHeight": 720,
    "hover": true,
    "pointerFine": true,
    "pointerCoarse": false
  },
  "canvas": {
    "text": "ddcd158a99352ee5",
    "geometry": "499beaa8e5740c39",
    "measureText": {
      "width": 143.9453125,
      "ascent": 12,
      "descent": 0
    }
  },
  "webgl1": {
    "unmaskedVendor": "Google Inc. (AMD)",
    "unmaskedRenderer": "ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)",
    "params": {
      "MAX_TEXTURE_SIZE": 16384,
      "MAX_RENDERBUFFER_SIZE": 16384,
      "MAX_VERTEX_ATTRIBS": 16,
      "MAX_VERTEX_UNIFORM_VECTORS": 4096,
      "MAX_FRAGMENT_UNIFORM_VECTORS": 1024,
      "MAX_COMBINED_TEXTURE_IMAGE_UNITS": 32,
      "MAX_CUBE_MAP_TEXTURE_SIZE": 16384
    },
    "extensionCount": 35,
    "extensionsHash": "0f0ca79ca7883509"
  },
  "webgpu": {
    "available": true,
    "info": {
      "vendor": "amd",
      "architecture": "gcn-5",
      "device": "",
      "description": "",
      "subgroupMinSize": 64,
      "subgroupMaxSize": 64
    },
    "featuresCount": 19,
    "featuresHash": "4d2600734f5c3fe8",
    "maxTextureDimension2D": 16384,
    "maxComputeWorkgroupsPerDimension": 65535
  },
  "audio": {
    "sampleRate": 44100,
    "length": 5000,
    "hash": "72aa2ce892470cdd"
  },
  "fonts": {
    "count": 46,
    "checked": 74,
    "hash": "e92511532bcaaa04"
  },
  "intl": {
    "locale": "en-US",
    "calendar": "gregory",
    "numberingSystem": "latn",
    "timeZone": "America/New_York",
    "timeZoneOffset": 300,
    "dateSample": "Monday, June 15, 2026 at 8:00:00 AM EDT",
    "numberSample": "1,234,567.891"
  },
  "nativeAll": {
    "userAgent": {
      "native": true,
      "sourceLength": 42
    },
    "platform": {
      "native": true,
      "sourceLength": 41
    },
    "languages": {
      "native": true,
      "sourceLength": 42
    },
    "hardwareConcurrency": {
      "native": true,
      "sourceLength": 52
    },
    "screenWidth": {
      "native": true,
      "sourceLength": 38
    },
    "toDataURL": {
      "native": true,
      "sourceLength": 38
    },
    "getImageData": {
      "native": true,
      "sourceLength": 41
    },
    "getParameter": {
      "native": true,
      "sourceLength": 41
    },
    "measureText": {
      "native": true,
      "sourceLength": 40
    },
    "getVoices": {
      "native": true,
      "sourceLength": 38
    }
  }
}
```

Иллюстративный прогон headless-браузера под автоматизацией. Это не эталон «чистого» браузера и не доказательство невидимости: здесь намеренно видны `HeadlessChrome` в UA, `navigator.webdriver=true` и следы окружения. Сравниваются только профили и их хранилища.
