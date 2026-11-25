/**
 * Single source of truth for all 33 Agent Hub UI prototypes.
 * Follows the exact contract of `GET /api/agents/` and `GET /api/agents/steps/<id>`.
 * Works both over HTTP/OpenCode preview and direct `file://` opens without CORS issues.
 */
window.AGENT_CHAT_DATA = {
  // Mirrors GET /api/agents/
  agents: {
    now: [
      {
        id: 'd1a4f801',
        kind: 'job',
        name: 'Diseño de portada',
        mood: 'waiting',
        step: 'Esperando decisión sobre el contraste de la cabecera',
        ask: 'Prepara dos variantes visuales para la portada principal',
        result: '',
        project: 'demo-workspace',
        at: '2026-11-25T14:16:00.000Z',
        live: true,
        pinned: true,
        read: '2026-11-25T14:13:00.000Z',
        unread: false,
        model: 'apex',
        effort: 'max',
        notice: {
          tag: 'DECISIÓN PENDIENTE',
          text: '¿Aplico la variante de contraste alto en la cabecera o dejo el acabado suave en toda la página?',
          replies: ['Contraste alto en cabecera', 'Acabado suave completo', 'Mantener ambas para A/B']
        }
      },
      {
        id: 'b2e9c312',
        kind: 'job',
        name: 'Publicar versión 2.4',
        mood: 'blocked',
        step: 'Requiere permiso de escritura en /srv/releases/v2.4',
        ask: 'Empaqueta y publica la versión 2.4 en el entorno beta',
        result: '',
        project: 'demo-workspace',
        at: '2026-11-25T14:05:00.000Z',
        live: true,
        pinned: false,
        read: '2026-11-25T14:00:00.000Z',
        unread: false,
        model: 'pulse',
        effort: 'medium',
        notice: {
          tag: 'BLOQUEADO · PERMISO',
          text: 'Requiere permiso de escritura en /srv/releases/v2.4 para publicar el paquete final.',
          needsPermission: true
        }
      },
      {
        id: 'c3a7e104',
        kind: 'job',
        name: 'Optimizar consultas',
        mood: 'working',
        step: 'Ajustando 12 índices lentos y ejecutando 48 pruebas de integración',
        ask: 'Revisa las consultas más lentas del módulo principal',
        result: '',
        project: 'demo-workspace',
        at: '2026-11-25T14:10:00.000Z',
        live: true,
        pinned: true,
        read: '2026-11-25T14:10:00.000Z',
        unread: false,
        model: 'core',
        effort: 'high'
      },
      {
        id: 'a4c2b908',
        kind: 'job',
        name: 'Interfaz móvil',
        mood: 'working',
        step: 'Afinando animaciones a 60 fps y respuesta táctil en móvil',
        ask: 'Ajusta transiciones y rendimiento visual para pantalla móvil',
        result: '',
        project: 'demo-workspace',
        at: '2026-11-25T14:08:00.000Z',
        live: true,
        pinned: false,
        read: '2026-11-25T14:08:00.000Z',
        unread: false,
        model: 'core',
        effort: 'medium'
      }
    ],
    recent: [
      {
        id: 'e5d1a420',
        kind: 'job',
        name: 'Portal de documentación',
        mood: 'done',
        step: 'Terminado hace 3 h · recursos optimizados y carga reducida un 64 %',
        ask: 'Optimiza las imágenes y mejora el tiempo de carga del portal',
        result: 'Despliegue completado con recursos comprimidos y puntuación 99/100.',
        project: 'demo-workspace',
        at: '2026-11-25T11:20:00.000Z',
        live: false,
        pinned: false,
        read: '2026-11-25T08:00:00.000Z',
        unread: true,
        model: 'pulse',
        effort: 'low'
      },
      {
        id: 'f6b8c731',
        kind: 'job',
        name: 'Copia diaria',
        mood: 'done',
        step: 'Terminado hace 9 h · verificación de integridad completada (4,2 GB)',
        ask: 'Ejecuta el respaldo incremental diario y valida checksums',
        result: 'Copia incremental completada (4,2 GB) y verificada por SHA-256.',
        project: 'demo-workspace',
        at: '2026-11-25T05:02:00.000Z',
        live: false,
        pinned: false,
        read: '2026-11-25T07:30:00.000Z',
        unread: false,
        model: 'spark',
        effort: 'minimal'
      },
      {
        id: 'a7e3f910',
        kind: 'terminal',
        name: 'Ajuste de red',
        mood: 'stopped',
        step: 'Inactivo · última actividad hace 4 días',
        ask: 'Comprueba resolución interna y certificados locales',
        result: 'Verificación de red completada sin errores.',
        project: 'demo-workspace',
        at: '2026-11-21T16:40:00.000Z',
        live: false,
        pinned: false,
        read: '2026-11-21T17:00:00.000Z',
        unread: false,
        model: 'spark',
        effort: 'low'
      }
    ],
    usage: {
      checkedAt: '2026-11-25T14:16:00.000Z',
      five_hour: { percent: 38, resetsAt: '2026-11-25T19:20:00.000Z', tokens: 612400 },
      seven_day: { percent: 61, resetsAt: '2026-11-30T09:00:00.000Z', tokens: 9420800 }
    }
  },

  // Mirrors GET /api/agents/steps/<id>
  stepsById: {
    d1a4f801: {
      ask: 'Prepara dos variantes visuales para la portada principal',
      steps: [
        {
          at: '2026-11-25T14:11:00.000Z',
          kind: 'say',
          text: 'He generado dos propuestas visuales de la portada y verificado contraste y legibilidad en móvil.',
          images: ['VARIANTE A', 'VARIANTE B'],
          files: []
        },
        {
          at: '2026-11-25T14:13:00.000Z',
          kind: 'ask',
          text: 'Prioriza lectura cómoda con poca luz.',
          images: [],
          files: []
        },
        {
          at: '2026-11-25T14:16:00.000Z',
          kind: 'say',
          text: '¿Aplico la variante de contraste alto en la cabecera o dejo el acabado suave en toda la página?',
          images: [],
          files: []
        }
      ]
    },
    b2e9c312: {
      ask: 'Empaqueta y publica la versión 2.4 en el entorno beta',
      steps: [
        {
          at: '2026-11-25T14:03:00.000Z',
          kind: 'step',
          text: 'Bash: Run build and verify release bundle'
        },
        {
          at: '2026-11-25T14:05:00.000Z',
          kind: 'say',
          text: 'Paquete compilado y validado (14 artefactos OK). Falta permiso de escritura en /srv/releases/v2.4 para publicar.',
          images: [],
          files: []
        }
      ]
    },
    c3a7e104: {
      ask: 'Revisa las consultas más lentas del módulo principal',
      steps: [
        {
          at: '2026-11-25T13:50:00.000Z',
          kind: 'ask',
          text: 'Empieza por las consultas con mayor tiempo p95.',
          images: [],
          files: []
        },
        {
          at: '2026-11-25T14:09:00.000Z',
          kind: 'step',
          text: 'Bash: Apply index migration and run integration suite'
        },
        {
          at: '2026-11-25T14:10:00.000Z',
          kind: 'say',
          text: 'Localizados 12 índices faltantes. Aplicando migración idempotente y ejecutando 48 pruebas de integración.',
          images: [],
          files: []
        },
        {
          at: '2026-11-25T14:15:00.000Z',
          kind: 'ask',
          text: 'Deja un resumen en Markdown al terminar.',
          images: [],
          files: [],
          queued: true
        }
      ]
    },
    a4c2b908: {
      ask: 'Ajusta transiciones y rendimiento visual para pantalla móvil',
      steps: [
        {
          at: '2026-11-25T14:08:00.000Z',
          kind: 'say',
          text: 'Ajustando animaciones a 60 fps, suavizado de gestos táctiles y contraste en pantalla pequeña.',
          images: [],
          files: []
        }
      ]
    },
    e5d1a420: {
      ask: 'Optimiza las imágenes y mejora el tiempo de carga del portal',
      steps: [
        {
          at: '2026-11-25T11:20:00.000Z',
          kind: 'say',
          text: 'Despliegue completado. Peso inicial reducido un 64 % y auditoría de rendimiento en 99/100.',
          images: ['INICIO', 'GUÍAS'],
          files: []
        }
      ]
    },
    f6b8c731: {
      ask: 'Ejecuta el respaldo incremental diario y valida checksums',
      steps: [
        {
          at: '2026-11-25T05:02:00.000Z',
          kind: 'say',
          text: 'Copia incremental completada (4,2 GB) y verificada por checksum SHA-256 sin errores.',
          images: [],
          files: []
        }
      ]
    },
    a7e3f910: {
      ask: 'Comprueba resolución interna y certificados locales',
      steps: [
        {
          at: '2026-11-21T16:40:00.000Z',
          kind: 'say',
          text: 'Resolución interna y cadena de certificados verificadas sin incidencias.',
          images: [],
          files: []
        }
      ]
    }
  },

  // Generic defaults for Reception composer across all prototypes
  receptionDefaults: {
    subject: 'Auditar tiempos de respuesta API',
    body: 'Medir latencia p95 en los endpoints principales y dejar informe breve con recomendaciones.',
    photo: 'captura-metricas.png'
  }
};

window.AGENT_CHAT_ADAPTER = (function () {
  const EFFORT_TO_ENERGY = { minimal: 1, low: 2, medium: 3, high: 4, max: 5 };
  const ENERGY_LABELS = { 1: 'mínimo', 2: 'bajo', 3: 'medio', 4: 'alto', 5: 'máximo' };
  const MOOD_TO_STATUS = {
    working: 'working',
    waiting: 'waiting',
    blocked: 'blocked',
    done: 'resting',
    stopped: 'inactive'
  };

  function cap(str) {
    if (!str) return 'Core';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  function formatTime(iso) {
    if (!iso) return 'Ahora';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    const diffDays = Math.floor((Date.parse('2026-11-25T14:20:00.000Z') - d.getTime()) / 86400000);
    if (diffDays >= 2) return 'Hace ' + diffDays + 'd';
    return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0');
  }

  function formatResetDay(iso) {
    if (!iso) return 'LUN 09:00';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return 'LUN 09:00';
    const days = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];
    const hh = String(d.getUTCHours()).padStart(2, '0');
    const mm = String(d.getUTCMinutes()).padStart(2, '0');
    return days[d.getUTCDay()] + ' ' + hh + ':' + mm;
  }

  function buildUsage() {
    const u = (window.AGENT_CHAT_DATA && window.AGENT_CHAT_DATA.agents && window.AGENT_CHAT_DATA.agents.usage) || {};
    const fh = u.five_hour || { percent: 38, resetsAt: '2026-11-25T19:20:00.000Z', tokens: 0 };
    const sd = u.seven_day || { percent: 61, resetsAt: '2026-11-30T09:00:00.000Z', tokens: 0 };
    return {
      fiveHourPercent: fh.percent,
      fiveHourReset: formatTime(fh.resetsAt),
      sevenDayPercent: sd.percent,
      sevenDayReset: formatResetDay(sd.resetsAt),
      sevenDayShort: formatResetDay(sd.resetsAt).split(' ')[0]
    };
  }

  function buildAgents() {
    const api = window.AGENT_CHAT_DATA.agents;
    const stepsById = window.AGENT_CHAT_DATA.stepsById || {};
    const raw = [...(api.now || []), ...(api.recent || [])];

    const orbitAngles = [1.2, 2.9, 4.55, 0.35, 0.8, 3.9, 0.1];
    const orbitSpeeds = [0.22, 0.18, 0.35, 0.3, 0.07, 0.06, 0.05];
    const rooms = [
      'SALA 01 · DECISIÓN',
      'DESPACHO 02 · PUBLICACIÓN',
      'TALLER A · CONSULTAS',
      'TALLER B · INTERFAZ',
      'LOUNGE 24H',
      'LOUNGE 24H',
      'ARCHIVO'
    ];
    const councilLayout = [
      { bx: 142, by: 478, br: 70, phase: 0.3 },
      { bx: 294, by: 442, br: 58, phase: 1.9 },
      { bx: 118, by: 286, br: 48, phase: 3.4 },
      { bx: 274, by: 266, br: 44, phase: 4.7 },
      { bx: 134, by: 146, br: 30, phase: 1.1 },
      { bx: 274, by: 136, br: 26, phase: 2.8 },
      { bx: 200, by: 120, br: 20, phase: 0 }
    ];
    const tilts = [0.18, 0.42, -0.15, 0.3, -0.32, 0.05, 0.2];
    const progresses = [72, 88, 64, 46, 100, 100, 100];

    return raw.map((item, idx) => {
      const status = MOOD_TO_STATUS[item.mood] || (item.live ? 'working' : 'resting');
      const energy = EFFORT_TO_ENERGY[item.effort] || 3;
      const stepData = stepsById[item.id] || { ask: item.ask, steps: [] };
      const messages = (stepData.steps || [])
        .filter((s) => s.kind === 'ask' || s.kind === 'say')
        .map((s) => ({
          from: s.kind === 'ask' ? 'user' : 'agent',
          text: s.text,
          time: formatTime(s.at),
          ticks: s.kind === 'ask' ? (s.unconfirmed ? 'sending' : s.queued ? 'delivered' : 'read') : undefined,
          queued: !!s.queued,
          album: s.images && s.images.length ? s.images : undefined,
          files: s.files && s.files.length ? s.files : undefined
        }));

      const notice = item.notice
        ? {
            tag: item.notice.tag,
            text: item.notice.text,
            perm: !!item.notice.needsPermission,
            needsPermission: !!item.notice.needsPermission,
            replies: item.notice.replies,
            options: item.notice.replies
          }
        : null;

      const cl = councilLayout[idx % councilLayout.length];
      return {
        id: item.id,
        kind: item.kind,
        code: 'AGT-0' + (idx + 1),
        fn: 'F' + (idx + 1),
        room: rooms[idx % rooms.length],
        name: item.name,
        mood: item.mood,
        status,
        pinned: !!item.pinned,
        unread: !!item.unread,
        model: cap(item.model),
        effort: item.effort || 'medium',
        energy,
        energyLabel: ENERGY_LABELS[energy] || 'medio',
        task: item.step || item.result || item.ask || '',
        ask: item.ask || '',
        result: item.result || '',
        project: item.project || 'demo-workspace',
        time: formatTime(item.at),
        at: item.at,
        angle: orbitAngles[idx % orbitAngles.length],
        orbitAngle: orbitAngles[idx % orbitAngles.length],
        ang: orbitAngles[idx % orbitAngles.length],
        speed: orbitSpeeds[idx % orbitSpeeds.length],
        orbitSpeed: orbitSpeeds[idx % orbitSpeeds.length],
        tiltTarget: tilts[idx % tilts.length],
        progress: progresses[idx % progresses.length],
        pct: progresses[idx % progresses.length],
        bx: cl.bx,
        by: cl.by,
        br: cl.br,
        phase: cl.phase,
        flash: 0,
        surge: 0,
        halo: 0,
        notice,
        messages: messages.length ? messages : [{ from: 'agent', text: item.result || item.step || '', time: formatTime(item.at) }]
      };
    });
  }

  function applyUsageToDOM() {
    const u = buildUsage();
    const rec = window.AGENT_CHAT_DATA.receptionDefaults || {};
    // Update default Reception fields if present
    ['recSubject', 'rSub'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = rec.subject || el.value;
    });
    ['recBody', 'rTxt'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = rec.body || el.value;
    });
    // Sync Usage numbers/bars dynamically if user edits mock-data.js
    document.querySelectorAll('.usage-fill:not(.week), .hair-fill:not(.w), .meter-bar:not(.w) i, .u-bar:not(.w) i, .u-track:not(.w) i, .vu-bar:not(.or) span').forEach((el) => {
      el.style.width = u.fiveHourPercent + '%';
    });
    document.querySelectorAll('.usage-fill.week, .hair-fill.w, .meter-bar.w i, .u-bar.w i, .u-track.w i, .vu-bar.or span').forEach((el) => {
      el.style.width = u.sevenDayPercent + '%';
    });
    // Sync static percentage text placeholders (38% / 61%) when user edits mock-data.js
    if (u.fiveHourPercent !== 38 || u.sevenDayPercent !== 61) {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue.includes('38%')) node.nodeValue = node.nodeValue.replace(/38%/g, u.fiveHourPercent + '%');
        if (node.nodeValue.includes('61%')) node.nodeValue = node.nodeValue.replace(/61%/g, u.sevenDayPercent + '%');
      }
    }
  }

  return {
    buildAgents,
    buildUsage,
    applyUsageToDOM,
    firstAgentId: function () {
      const list = buildAgents();
      return list[0] ? list[0].id : 'd1a4f801';
    }
  };
})();
