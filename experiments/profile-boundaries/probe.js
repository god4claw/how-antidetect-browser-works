/*
 * probe.js — снимает миниатюрный «портрет» машины из страницы.
 * Запускается как выражение в page.evaluate(): последняя строка возвращает Promise.
 * Ничего не отправляет во внешнюю сеть, не читает файлы и не запрашивает разрешения.
 */
(async () => {
  const out = {};
  const fnv = (bytes) => {
    let h = 0xcbf29ce484222325n;
    for (let i = 0; i < bytes.length; i++) {
      h ^= BigInt(bytes[i]);
      h = (h * 0x100000001b3n) & ((1n << 64n) - 1n);
    }
    return h.toString(16).padStart(16, '0');
  };
  const fnvStr = (s) => fnv(new TextEncoder().encode(s));
  const n = navigator;

  // ---------- Заявленный слой ----------
  out.nav = {
    userAgent: n.userAgent,
    platform: n.platform,
    vendor: n.vendor,
    language: n.language,
    languages: Array.from(n.languages),
    hardwareConcurrency: n.hardwareConcurrency,
    deviceMemory: n.deviceMemory ?? null,
    maxTouchPoints: n.maxTouchPoints,
    webdriver: n.webdriver,
    pdfViewerEnabled: n.pdfViewerEnabled ?? null,
    plugins: n.plugins ? Array.from(n.plugins, (p) => p.name) : null,
  };
  if (n.userAgentData) {
    const basic = {
      brands: n.userAgentData.brands,
      mobile: n.userAgentData.mobile,
      platform: n.userAgentData.platform,
    };
    try {
      const hev = await n.userAgentData.getHighEntropyValues([
        'architecture', 'bitness', 'model', 'platformVersion', 'uaFullVersion',
        'fullVersionList', 'wow64',
      ]);
      out.uaData = { ...basic, hev };
    } catch (e) {
      out.uaData = { ...basic, hevError: String(e) };
    }
  }

  out.screen = {
    width: screen.width, height: screen.height,
    availWidth: screen.availWidth, availHeight: screen.availHeight,
    colorDepth: screen.colorDepth, pixelDepth: screen.pixelDepth,
    dpr: devicePixelRatio,
    innerWidth, innerHeight, outerWidth, outerHeight,
    hover: matchMedia('(hover: hover)').matches,
    pointerFine: matchMedia('(pointer: fine)').matches,
    pointerCoarse: matchMedia('(pointer: coarse)').matches,
  };

  // ---------- Canvas ----------
  const canvasHash = (draw) => {
    const c = document.createElement('canvas');
    c.width = 300; c.height = 150;
    const ctx = c.getContext('2d');
    draw(ctx);
    return fnv(ctx.getImageData(0, 0, c.width, c.height).data);
  };
  out.canvas = {
    text: canvasHash((ctx) => {
      ctx.textBaseline = 'top';
      ctx.font = '14px Arial';
      ctx.fillStyle = '#f60';
      ctx.fillText('Cwm fjordbank glyphs vext quiz, 😃', 2, 2);
      ctx.fillStyle = '#069';
      ctx.font = '18px "Times New Roman"';
      ctx.fillText('Cwm fjordbank glyphs vext quiz, 😃', 4, 18);
      ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
      ctx.font = '16px "Segoe UI"';
      ctx.fillText('Cwm fjordbank glyphs vext quiz, 😃', 6, 40);
    }),
    geometry: canvasHash((ctx) => {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(255, 0, 255, 0.9)';
      ctx.beginPath(); ctx.arc(80, 75, 70, 0, Math.PI * 2, true); ctx.fill();
      ctx.fillStyle = 'rgba(0, 255, 128, 0.9)';
      ctx.beginPath(); ctx.arc(130, 75, 70, 0, Math.PI * 2, true); ctx.fill();
      const g = ctx.createLinearGradient(0, 0, 300, 150);
      g.addColorStop(0, '#123456'); g.addColorStop(1, '#fedcba');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 300, 30);
    }),
  };
  out.canvas.measureText = (() => {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = '16px "Arial"';
    const m = ctx.measureText('mmmmmmmmmmlli');
    return { width: m.width, ascent: m.actualBoundingBoxAscent, descent: m.actualBoundingBoxDescent };
  })();

  // ---------- WebGL 1/2 ----------
  const readGL = (kind) => {
    const c = document.createElement('canvas');
    const gl = c.getContext(kind);
    if (!gl) return null;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const params = {};
    for (const [name, p] of Object.entries({
      MAX_TEXTURE_SIZE: gl.MAX_TEXTURE_SIZE,
      MAX_RENDERBUFFER_SIZE: gl.MAX_RENDERBUFFER_SIZE,
      MAX_VERTEX_ATTRIBS: gl.MAX_VERTEX_ATTRIBS,
      MAX_VERTEX_UNIFORM_VECTORS: gl.MAX_VERTEX_UNIFORM_VECTORS,
      MAX_FRAGMENT_UNIFORM_VECTORS: gl.MAX_FRAGMENT_UNIFORM_VECTORS,
      MAX_COMBINED_TEXTURE_IMAGE_UNITS: gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS,
      MAX_CUBE_MAP_TEXTURE_SIZE: gl.MAX_CUBE_MAP_TEXTURE_SIZE,
    })) {
      try { params[name] = gl.getParameter(p); } catch { params[name] = null; }
    }
    const exts = gl.getSupportedExtensions() || [];
    return {
      version: gl.getParameter(gl.VERSION),
      glsl: gl.getParameter(gl.SHADING_LANGUAGE_VERSION),
      vendor: gl.getParameter(gl.VENDOR),
      renderer: gl.getParameter(gl.RENDERER),
      unmaskedVendor: dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) : null,
      unmaskedRenderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : null,
      params,
      extensionCount: exts.length,
      extensionsHash: fnvStr(exts.slice().sort().join('|')),
    };
  };
  out.webgl1 = readGL('webgl');
  out.webgl2 = readGL('webgl2');

  // ---------- WebGPU ----------
  try {
    if (n.gpu) {
      const adapter = await n.gpu.requestAdapter();
      if (adapter) {
        const info = adapter.info;
        const features = Array.from(adapter.features || []).sort();
        out.webgpu = {
          available: true,
          info: info ? {
            vendor: info.vendor, architecture: info.architecture,
            device: info.device, description: info.description,
            subgroupMinSize: info.subgroupMinSize, subgroupMaxSize: info.subgroupMaxSize,
          } : null,
          featuresCount: features.length,
          featuresHash: fnvStr(features.join('|')),
          maxTextureDimension2D: adapter.limits?.maxTextureDimension2D ?? null,
          maxComputeWorkgroupsPerDimension: adapter.limits?.maxComputeWorkgroupsPerDimension ?? null,
        };
      } else {
        out.webgpu = { available: true, adapter: null };
      }
    } else {
      out.webgpu = { available: false };
    }
  } catch (e) {
    out.webgpu = { available: true, error: String(e) };
  }

  // ---------- Аудио ----------
  try {
    const ctx = new OfflineAudioContext(1, 5000, 44100);
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = 10000;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -50; comp.knee.value = 40; comp.ratio.value = 12;
    comp.attack.value = 0; comp.release.value = 0.25;
    osc.connect(comp); comp.connect(ctx.destination);
    osc.start(0);
    const buf = await ctx.startRendering();
    out.audio = {
      sampleRate: ctx.sampleRate,
      length: buf.length,
      hash: fnv(new Uint8Array(buf.getChannelData(0).buffer.slice(0))),
    };
  } catch (e) {
    out.audio = { error: String(e) };
  }

  // ---------- Шрифты: измерение ширины, без разрешения local-fonts ----------
  const FONT_LIST = [
    'Arial', 'Arial Black', 'Arial Narrow', 'Bahnschrift', 'Calibri', 'Cambria', 'Cambria Math',
    'Candara', 'Comic Sans MS', 'Consolas', 'Constantia', 'Corbel', 'Courier New', 'Ebrima',
    'Franklin Gothic Medium', 'Gabriola', 'Gadugi', 'Georgia', 'Impact', 'Ink Free',
    'Leelawadee UI', 'Lucida Console', 'Lucida Sans Unicode', 'Malgun Gothic',
    'Microsoft JhengHei', 'Microsoft Sans Serif', 'Microsoft YaHei', 'MingLiU', 'MS Gothic',
    'MV Boli', 'Myanmar Text', 'Nirmala UI', 'Palatino Linotype', 'Segoe Print', 'Segoe Script',
    'Segoe UI', 'Segoe UI Emoji', 'Segoe UI Historic', 'Segoe UI Symbol', 'SimSun', 'Sitka Text',
    'Sylfaen', 'Symbol', 'Tahoma', 'Times New Roman', 'Trebuchet MS', 'Verdana', 'Webdings',
    'Wingdings', 'Yu Gothic', 'DejaVu Sans', 'DejaVu Serif', 'Liberation Sans', 'Liberation Serif',
    'Ubuntu', 'Cantarell', 'Noto Sans', 'Roboto', 'Helvetica', 'Menlo', 'Monaco',
    'SF Pro Text', 'San Francisco', 'PingFang SC', 'Hiragino Sans', 'Cascadia Code',
    'Cascadia Mono', 'Segoe Fluent Icons', 'Selawik', 'Twemoji Mozilla',
    'Apple Color Emoji', 'Noto Color Emoji', 'Noto Sans Symbols', 'Noto Sans Symbols 2',
  ];
  const ctx2d = document.createElement('canvas').getContext('2d');
  const widthOf = (family, generic) => {
    ctx2d.font = `40px "${family}", ${generic}`;
    return ctx2d.measureText('mmmmmmmmmmlli').width;
  };
  const arialWidth = widthOf('Arial', 'monospace');
  const detected = [];
  for (const f of FONT_LIST) {
    const w = widthOf(f, 'monospace');
    const mono = widthOf('monospace', 'monospace');
    const serif = widthOf('serif', 'serif');
    const substitutedByArial = f !== 'Arial' && Math.abs(w - arialWidth) < 0.01;
    if (w !== mono && w !== serif && !substitutedByArial) detected.push(f);
  }
  out.fonts = {
    detected,
    count: detected.length,
    checked: FONT_LIST.length,
    hash: fnvStr(detected.join('|')),
  };

  // ---------- Время и язык ----------
  out.intl = (() => {
    try {
      const ro = new Intl.DateTimeFormat().resolvedOptions();
      return {
        locale: ro.locale, calendar: ro.calendar, numberingSystem: ro.numberingSystem,
        timeZone: ro.timeZone,
        timeZoneOffset: new Date().getTimezoneOffset(),
        dateSample: new Intl.DateTimeFormat(undefined, { dateStyle: 'full', timeStyle: 'long' })
          .format(new Date('2026-06-15T12:00:00Z')),
        numberSample: (1234567.891).toLocaleString(undefined, { maximumFractionDigits: 3 }),
      };
    } catch (e) {
      return { error: String(e) };
    }
  })();

  // ---------- Нативные инварианты ----------
  const nativeOf = (getter) => {
    try {
      const src = Function.prototype.toString.call(getter());
      return { native: typeof src === 'string' && /\[native code\]/.test(src), sourceLength: src?.length ?? 0 };
    } catch (e) {
      return { native: null, error: String(e) };
    }
  };
  const refs = {
    userAgent: () => Object.getOwnPropertyDescriptor(Navigator.prototype, 'userAgent')?.get,
    platform: () => Object.getOwnPropertyDescriptor(Navigator.prototype, 'platform')?.get,
    languages: () => Object.getOwnPropertyDescriptor(Navigator.prototype, 'languages')?.get,
    hardwareConcurrency: () => Object.getOwnPropertyDescriptor(Navigator.prototype, 'hardwareConcurrency')?.get,
    screenWidth: () => Object.getOwnPropertyDescriptor(Screen.prototype, 'width')?.get,
    toDataURL: () => HTMLCanvasElement.prototype.toDataURL,
    getImageData: () => CanvasRenderingContext2D.prototype.getImageData,
    getParameter: () => WebGLRenderingContext.prototype.getParameter,
    measureText: () => CanvasRenderingContext2D.prototype.measureText,
    getVoices: () => SpeechSynthesis.prototype.getVoices,
  };
  out.native = {};
  for (const [name, getter] of Object.entries(refs)) out.native[name] = nativeOf(getter);
  out.windowChromeKeys = window.chrome ? Object.keys(window.chrome).sort() : null;
  out.cdcKeys = Object.keys(window).filter((k) => /^(\$?cdc_|__nightmare|_?phantom|_?selenium|__playwright|__puppeteer)/i.test(k));

  // ---------- Периферия, видимая без разрешений ----------
  try {
    const devices = await n.mediaDevices.enumerateDevices();
    out.media = {
      count: devices.length,
      kinds: devices.reduce((a, d) => { a[d.kind] = (a[d.kind] || 0) + 1; return a; }, {}),
      labeled: devices.filter((d) => d.label).length,
    };
  } catch (e) {
    out.media = { error: String(e) };
  }
  out.voices = await new Promise((resolve) => {
    const read = () => speechSynthesis.getVoices().map((v) => `${v.name}|${v.lang}|${v.localService}`);
    const first = read();
    if (first.length) return resolve({ count: first.length, hash: fnvStr(first.join(';')) });
    const timer = setTimeout(() => {
      const v = read(); resolve({ count: v.length, hash: fnvStr(v.join(';')), timeout: true });
    }, 800);
    speechSynthesis.addEventListener('voiceschanged', () => {
      clearTimeout(timer);
      const v = read(); resolve({ count: v.length, hash: fnvStr(v.join(';')) });
    }, { once: true });
  });

  return out;
})()
