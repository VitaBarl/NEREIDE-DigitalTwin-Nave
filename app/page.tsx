"use client";

import { useEffect, useMemo, useState } from "react";

type ScenarioKey = "baseline" | "gnss" | "dos" | "ransomware" | "plc";
type Severity = "Nominale" | "Bassa" | "Media" | "Alta" | "Critica";

const scenarios = {
  baseline: {
    label: "Navigazione nominale",
    short: "BASELINE",
    description: "Telemetria sincronizzata, nessuna anomalia rilevata.",
    cvss: 0,
    csvss: 0,
    si: "None",
    capec: "—",
    cwe: "—",
    cveQuery: "",
    cia: [0, 0, 0],
    ciaep: { entity: { level: "None", targets: ["Nessuna entità impattata"] }, place: { level: "None", targets: ["Nessun luogo impattato"] } },
    athena: { processes: ["govern"], domains: ["sea"], levels: ["organization"], effects: { cognitive: 0, physical: 0, virtual: 0 }, primary: "—", primaryName: "Nessuna contromisura richiesta", secondary: [], residual: 0, approval: false, time: "—", nist: ["GV.OC"], tools: ["Asset inventory"] },
  },
  gnss: {
    label: "GNSS spoofing",
    short: "GNSS",
    description: "Deriva artificiale della posizione e divergenza GNSS / INS.",
    cvss: 8.1,
    csvss: 9.2,
    si: "High",
    capec: "CAPEC-627",
    cwe: "CWE-345",
    cveQuery: "GNSS spoofing navigation",
    cia: [0.22, 0.56, 0.56],
    ciaep: { entity: { level: "High", targets: ["Equipaggio di plancia", "Compagnia di navigazione", "Autorità portuale"] }, place: { level: "Very High", targets: ["Rotta marittima", "Acque costiere", "Area portuale di arrivo"] } },
    athena: { processes: ["detect", "respond", "prevent"], domains: ["space", "sea", "cyber"], levels: ["tool", "intelligence", "organization"], effects: { cognitive: .55, physical: .90, virtual: .65 }, primary: "CM-004", primaryName: "GNSS anomaly response and fallback navigation", secondary: ["CM-002", "CM-001"], residual: 3.1, approval: true, time: "ore", nist: ["DE.AE", "DE.CM", "PR.IR", "RS.AN", "RS.MI"], tools: ["Ricevitore GNSS anti-spoofing", "INS / radar cross-check", "gpsd monitor", "Zeek"] },
  },
  dos: {
    label: "DoS su gateway nave-terra",
    short: "DoS",
    description: "Saturazione simulata del gateway SATCOM e perdita di disponibilità.",
    cvss: 7.5,
    csvss: 8.4,
    si: "High",
    capec: "CAPEC-125",
    cwe: "CWE-400",
    cveQuery: "denial of service gateway",
    cia: [0, 0, 0.56],
    ciaep: { entity: { level: "Medium", targets: ["Equipaggio", "NOC della compagnia", "Clienti cargo"] }, place: { level: "High", targets: ["Nave", "Collegamento nave-terra", "Terminal portuale"] } },
    athena: { processes: ["detect", "respond"], domains: ["cyber", "sea", "space"], levels: ["tool", "intelligence"], effects: { cognitive: .35, physical: .55, virtual: .85 }, primary: "CM-003", primaryName: "Mission-aware segmentation and isolation", secondary: ["CM-002", "CM-008"], residual: 3.8, approval: true, time: "minuti", nist: ["PR.IR", "DE.CM", "DE.AE", "RS.MA", "RS.MI"], tools: ["Suricata", "Zeek", "ntopng", "Firewall rate limiting"] },
  },
  ransomware: {
    label: "Ransomware su rete IT",
    short: "RANSOM",
    description: "Isolamento controllato dei servizi crew e maintenance.",
    cvss: 9.1,
    csvss: 9.8,
    si: "High",
    capec: "CAPEC-549",
    cwe: "CWE-693",
    cveQuery: "ransomware industrial control system",
    cia: [0.56, 0.56, 0.56],
    ciaep: { entity: { level: "Very High", targets: ["Equipaggio", "Armatoriale", "Team manutenzione", "Clienti cargo"] }, place: { level: "High", targets: ["Nave", "Sala macchine", "Porto e catena logistica"] } },
    athena: { processes: ["respond", "prevent"], domains: ["cyber", "sea"], levels: ["organization", "tool"], effects: { cognitive: .55, physical: .65, virtual: .95 }, primary: "CM-008", primaryName: "Resilient recovery and service prioritization", secondary: ["CM-003", "CM-006"], residual: 2.9, approval: true, time: "ore", nist: ["PR.DS", "PR.AA", "DE.CM", "RS.MA", "RC.RP"], tools: ["Wazuh EDR / SIEM", "Velociraptor", "Backup offline immutabile", "YARA"] },
  },
  plc: {
    label: "PLC injection su propulsion",
    short: "PLC",
    description: "Set-point motore alterato; safety governor attiva il contenimento.",
    cvss: 9.8,
    csvss: 10,
    si: "High",
    capec: "CAPEC-77",
    cwe: "CWE-284",
    cveQuery: "PLC industrial control access control",
    cia: [0.22, 0.56, 0.56],
    ciaep: { entity: { level: "Very High", targets: ["Equipaggio di macchina", "Comandante", "Soccorritori", "Comunità costiere"] }, place: { level: "Very High", targets: ["Sala macchine", "Nave", "Ecosistema marino", "Canale di navigazione"] } },
    athena: { processes: ["detect", "respond", "prevent"], domains: ["cyber", "sea"], levels: ["tool", "intelligence", "organization"], effects: { cognitive: .50, physical: .95, virtual: .85 }, primary: "CM-003", primaryName: "Mission-aware segmentation and isolation", secondary: ["CM-001", "CM-008"], residual: 3.4, approval: true, time: "minuti", nist: ["ID.AM", "PR.PS", "PR.IR", "DE.CM", "RS.MI"], tools: ["Nozomi Guardian / Claroty CTD", "Industrial firewall", "PLC configuration baseline", "Zeek ICS"] },
  },
} satisfies Record<ScenarioKey, {
  label: string; short: string; description: string; cvss: number; csvss: number;
  si: string; capec: string; cwe: string; cveQuery: string; cia: number[];
}>;

const scenarioKeys = Object.keys(scenarios) as ScenarioKey[];
const nistCsfUrl = "https://csrc.nist.gov/projects/cybersecurity-framework/filters#/csf/filters";
const toolUrls: Record<string, string> = {
  "Asset inventory": "https://www.cisa.gov/downloading-and-installing-cset",
  "Ricevitore GNSS anti-spoofing": "https://www.septentrio.com/en/learn-more/advanced-positioning-technology/aim-anti-spoofing-protection",
  "INS / radar cross-check": "https://www.imo.org/en/ourwork/safety/pages/enavigation.aspx",
  "gpsd monitor": "https://gpsd.io/",
  "Zeek": "https://zeek.org/",
  "Suricata": "https://suricata.io/",
  "ntopng": "https://www.ntop.org/products/traffic-analysis/ntop/",
  "Firewall rate limiting": "https://wiki.nftables.org/",
  "Wazuh EDR / SIEM": "https://wazuh.com/",
  "Velociraptor": "https://docs.velociraptor.app/",
  "Backup offline immutabile": "https://restic.net/",
  "YARA": "https://virustotal.github.io/yara/",
  "Nozomi Guardian / Claroty CTD": "https://www.nozominetworks.com/platform/guardian",
  "Industrial firewall": "https://wiki.nftables.org/",
  "PLC configuration baseline": "https://www.cisa.gov/downloading-and-installing-cset",
  "Zeek ICS": "https://zeek.org/",
};

function severity(score: number): Severity {
  if (score === 0) return "Nominale";
  if (score < 4) return "Bassa";
  if (score < 7) return "Media";
  if (score < 9) return "Alta";
  return "Critica";
}

function TinySpark({ values, color = "#45d7c6" }: { values: number[]; color?: string }) {
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 100},${36 - v}`).join(" ");
  return (
    <svg className="spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function Home() {
  const [scenario, setScenario] = useState<ScenarioKey>("baseline");
  const [running, setRunning] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [tab, setTab] = useState<"overview" | "topology" | "risk">("overview");
  const [lastEvent, setLastEvent] = useState("Sistemi sincronizzati");

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const data = scenarios[scenario];
  const danger = scenario !== "baseline";
  const phase = elapsed % 12;
  const speed = scenario === "plc" ? 12.4 - phase * 0.08 : 14.2 + Math.sin(elapsed / 4) * 0.2;
  const rpm = scenario === "plc" ? 61 + phase : 78 + Math.sin(elapsed / 3);
  const load = scenario === "plc" ? 84 + phase * 0.7 : 67 + Math.sin(elapsed / 2) * 2;
  const latency = scenario === "dos" ? 860 + phase * 41 : 18 + (elapsed % 5);
  const heading = scenario === "gnss" ? 128 + phase * 0.8 : 127.4;
  const fuel = 24.7 - (elapsed % 3600) * 0.0001;
  const series = useMemo(() => Array.from({ length: 18 }, (_, i) =>
    16 + Math.sin((i + elapsed) / 2) * 5 + (danger && i > 10 ? (i - 10) * 1.2 : 0)
  ), [elapsed, danger]);

  function launch(key: ScenarioKey) {
    setScenario(key);
    setElapsed(0);
    setRunning(true);
    setLastEvent(key === "baseline" ? "Gemello riportato allo stato nominale" : `Scenario avviato: ${scenarios[key].label}`);
  }

  return (
    <main>
      <header className="topbar">
        <div className="brand">
          <span className="mark">N</span>
          <div><strong>NEREIDE</strong><small>NAVAL DIGITAL TWIN</small></div>
        </div>
        <div className="voyage">
          <span className="dot" /> M/V ADRIATICA · IMO 9382714
          <span className="route">TRIESTE <b>→</b> VALLETTA</span>
        </div>
        <div className="header-status">
          <span className="sync">● LIVE · {running ? "SYNC" : "PAUSA"}</span>
          <span className="clock">T+ {String(Math.floor(elapsed / 60)).padStart(2, "0")}:{String(elapsed % 60).padStart(2, "0")}</span>
        </div>
      </header>

      <section className="command">
        <div>
          <p className="eyebrow">CENTRO OPERATIVO / GEMELLO #DT-07</p>
          <h1>Quadro operativo nave</h1>
          <p>Stato cyber-fisico sincronizzato · scenario controllato per ricerca e formazione</p>
        </div>
        <div className="actions">
          <button className="secondary" onClick={() => setRunning(!running)}>{running ? "Ⅱ  Pausa" : "▶  Riprendi"}</button>
          <button className="primary" onClick={() => launch("baseline")}>↻  Ripristina nominale</button>
        </div>
      </section>

      <nav className="tabs" aria-label="Viste del gemello digitale">
        <button className={tab === "overview" ? "active" : ""} onClick={() => setTab("overview")}>Panoramica</button>
        <button className={tab === "topology" ? "active" : ""} onClick={() => setTab("topology")}>Topologia IT / OT</button>
        <button className={tab === "risk" ? "active" : ""} onClick={() => setTab("risk")}>Analisi rischio</button>
      </nav>

      {tab === "overview" && (
        <div className="dashboard">
          <section className="ship-panel panel">
            <div className="panel-head">
              <div><span className="kicker">ASSET FISICO</span><h2>M/V Adriatica</h2></div>
              <span className={`badge ${danger ? "warn" : ""}`}>{danger ? "ANOMALIA ATTIVA" : "OPERATIVA"}</span>
            </div>
            <div className="ship-scene">
              <div className="heading-ring"><span>{heading.toFixed(1)}°</span><small>COG</small></div>
              <div className="ship">
                <div className="bridge" />
                <div className="deck"><i /><i /><i /><i /></div>
                <div className="hull" />
                <div className="wake" />
              </div>
              <span className="water-line" />
              <div className="position">39° 47.62&apos; N<br />18° 24.11&apos; E</div>
            </div>
            <div className="ship-metrics">
              <Metric label="Velocità" value={speed.toFixed(1)} unit="kn" />
              <Metric label="Pescaggio" value="8.4" unit="m" />
              <Metric label="Rotta" value={heading.toFixed(0)} unit="°" />
              <Metric label="Mare" value="2" unit="Douglas" />
            </div>
          </section>

          <section className="systems">
            <div className="system-card">
              <div className="card-title"><span className="icon">↯</span><div><small>PROPULSIONE</small><strong>Motore principale</strong></div><b className={scenario === "plc" ? "amber" : ""}>●</b></div>
              <div className="big-value">{rpm.toFixed(0)} <small>RPM</small></div>
              <TinySpark values={series} color={scenario === "plc" ? "#ffb657" : "#45d7c6"} />
              <div className="submetrics"><span>Carico <b>{load.toFixed(0)}%</b></span><span>Exhaust <b>{(354 + phase).toFixed(0)}°C</b></span></div>
            </div>
            <div className="system-card">
              <div className="card-title"><span className="icon">⌁</span><div><small>POWER MANAGEMENT</small><strong>Rete elettrica</strong></div><b>●</b></div>
              <div className="big-value">{scenario === "ransomware" ? "3.8" : "5.6"} <small>MW</small></div>
              <TinySpark values={series.map((v) => 32 - v / 2)} />
              <div className="submetrics"><span>Bus A <b>440 V</b></span><span>Generatori <b>2 / 3</b></span></div>
            </div>
            <div className="system-card">
              <div className="card-title"><span className="icon">◫</span><div><small>CARGO</small><strong>Stiva e stabilità</strong></div><b>●</b></div>
              <div className="big-value">0.3 <small>° LIST</small></div>
              <TinySpark values={series.map((v) => 20 + Math.cos(v) * 3)} />
              <div className="submetrics"><span>Trim <b>0.1°</b></span><span>Bilge <b>Normale</b></span></div>
            </div>
          </section>

          <section className="telemetry panel">
            <div className="panel-head"><div><span className="kicker">LIVELLO 1–2</span><h2>Telemetria & sincronizzazione</h2></div><span className="sample">1 Hz</span></div>
            <div className="telemetry-row"><span>Fuel service tank</span><div className="bar"><i style={{ width: `${fuel * 3}%` }} /></div><b>{fuel.toFixed(1)}%</b></div>
            <div className="telemetry-row"><span>SATCOM latency</span><div className="bar"><i className={scenario === "dos" ? "danger" : ""} style={{ width: `${Math.min(latency / 12, 96)}%` }} /></div><b>{latency} ms</b></div>
            <div className="telemetry-row"><span>Engine coolant</span><div className="bar"><i style={{ width: "71%" }} /></div><b>78.2 °C</b></div>
            <div className="telemetry-row"><span>GNSS / INS delta</span><div className="bar"><i className={scenario === "gnss" ? "danger" : ""} style={{ width: scenario === "gnss" ? "88%" : "4%" }} /></div><b>{scenario === "gnss" ? "486 m" : "2.1 m"}</b></div>
          </section>

          <section className="cyber panel">
            <div className="panel-head"><div><span className="kicker">LIVELLO 3</span><h2>Cyber defence</h2></div><span className={`shield ${danger ? "alert" : ""}`}>{danger ? "!" : "✓"}</span></div>
            <div className="cyber-grid">
              <div><small>IDS EVENTS</small><strong>{danger ? 7 + phase : 0}</strong><span>ultimi 5 min</span></div>
              <div><small>SEGMENTI ISOLATI</small><strong>{scenario === "ransomware" || scenario === "plc" ? 1 : 0}</strong><span>su 6 zone</span></div>
              <div><small>LATENZA MODELLO</small><strong>42</strong><span>millisecondi</span></div>
            </div>
            <div className={`event ${danger ? "event-alert" : ""}`}><span>{danger ? "ALERT" : "INFO"}</span><p><b>{lastEvent}</b><br />{data.description}</p><time>ora</time></div>
          </section>

          <section className="scenario-panel panel">
            <div className="panel-head"><div><span className="kicker">LABORATORIO SICURO</span><h2>Scenari di simulazione</h2></div><span className="safe">NO TRAFFICO OFFENSIVO</span></div>
            <div className="scenario-list">
              {scenarioKeys.map((key) => (
                <button key={key} className={scenario === key ? "selected" : ""} onClick={() => launch(key)}>
                  <span className="scenario-code">{scenarios[key].short}</span>
                  <span><b>{scenarios[key].label}</b><small>{scenarios[key].description}</small></span>
                  <i>{scenario === key ? "IN ESECUZIONE" : "AVVIA →"}</i>
                </button>
              ))}
            </div>
          </section>
          {danger && <AthenaImpact athena={data.athena} />}
        </div>
      )}

      {tab === "topology" && <Topology active={scenario} />}
      {tab === "risk" && <RiskView data={data} />}

      <footer>
        <span>NEREIDE DT v1.0 · dimostratore accademico</span>
        <span>4 LIVELLI · IT/OT SEGMENTATA · DATI SINTETICI</span>
        <span className="footer-live">● TELEMETRIA {running ? "ATTIVA" : "IN PAUSA"}</span>
      </footer>
    </main>
  );
}

function Metric({ label, value, unit }: { label: string; value: string; unit: string }) {
  return <div><small>{label}</small><strong>{value}</strong><span>{unit}</span></div>;
}

function AthenaImpact({ athena }: { athena: typeof scenarios[ScenarioKey]["athena"] }) {
  const effects = [
    ["Cognitivo", athena.effects.cognitive],
    ["Fisico", athena.effects.physical],
    ["Virtuale", athena.effects.virtual],
  ] as const;
  return (
    <section className="athena-impact panel" aria-live="polite">
      <div className="panel-head">
        <div><span className="kicker">ATHENA FRAMEWORK · P × D × L × E → CC</span><h2>Impatto multi-dominio attivato</h2></div>
        <span className="athena-status">HUMAN-IN-THE-LOOP</span>
      </div>
      <div className="athena-body">
        <div className="athena-effects">
          {effects.map(([label, value]) => (
            <div className="athena-effect" key={label}>
              <span>{label}</span><div><i style={{ width: `${value * 100}%` }} /></div><b>{Math.round(value * 100)}%</b>
            </div>
          ))}
        </div>
        <div className="athena-axes">
          <div><small>P · PROCESS</small><p>{athena.processes.join(" · ")}</p></div>
          <div><small>D · DOMAIN</small><p>{athena.domains.join(" · ")}</p></div>
          <div><small>L · LEVEL</small><p>{athena.levels.join(" · ")}</p></div>
        </div>
        <div className="athena-decision">
          <span className="cm-code">{athena.primary}</span>
          <div><small>CONTROMISURA PRIMARIA</small><strong>{athena.primaryName}</strong><p>Candidate complementari: {athena.secondary.join(" · ")}</p></div>
          <div className="residual"><small>RISCHIO RESIDUO</small><b>{athena.residual.toFixed(1)} / 10</b><span>Effetto: {athena.time}</span></div>
        </div>
      </div>
      <div className="athena-controls">
        <div><small>CONTROLLI NIST CSF 2.0 · APRI RIFERIMENTO ↗</small><p>{athena.nist.map((control) => <a className="nist-chip" href={nistCsfUrl} target="_blank" rel="noreferrer" title={`Apri ${control} nel Reference Tool NIST CSF 2.0`} key={control}>{control} ↗</a>)}</p></div>
        <div><small>TOOL CONSIGLIATI · SITI UFFICIALI ↗</small><p>{athena.tools.map((tool) => <a className="tool-chip" href={toolUrls[tool]} target="_blank" rel="noreferrer" title={`Apri il sito ufficiale di ${tool}`} key={tool}>{tool} ↗</a>)}</p></div>
      </div>
      <p className="athena-note">Valori derivati dalla Knowledge Base ATHENA v0.2. La contromisura è una raccomandazione difensiva: l&apos;attivazione richiede validazione dell&apos;esperto.</p>
    </section>
  );
}

function Topology({ active }: { active: ScenarioKey }) {
  const impacted: Record<ScenarioKey, string[]> = {
    baseline: [], gnss: ["gnss", "bridge"], dos: ["satcom", "dmz"], ransomware: ["it", "maint"], plc: ["plc", "engine"],
  };
  const compromise = {
    baseline: {
      title: "Nessuna compromissione rilevata",
      entry: "Nessun vettore attivo",
      path: ["Sensori", "Sincronizzazione", "Modello digitale", "HMI"],
      consequence: "Tutti i segmenti comunicano entro le soglie operative previste.",
      evidence: ["Telemetria coerente", "0 eventi IDS", "Integrità configurazioni verificata"],
      containment: "Monitoraggio continuo e mantenimento della segmentazione.",
    },
    gnss: {
      title: "Compromissione della catena di navigazione",
      entry: "Segnale GNSS falsificato ricevuto dal sensore di bordo",
      path: ["Dominio Space", "GNSS Sensor", "NMEA 0183", "Bridge ICS / ECDIS"],
      consequence: "La posizione indicata diverge dall'INS e può produrre una rotta non sicura. Propulsione e rete IT non risultano direttamente compromesse.",
      evidence: ["Delta GNSS / INS elevato", "Salto di posizione non plausibile", "Rotta incompatibile con radar e velocità"],
      containment: "Escludere il GNSS sospetto, passare a INS/radar e richiedere conferma umana in plancia.",
    },
    dos: {
      title: "Degrado del collegamento nave-terra",
      entry: "Volume anomalo di richieste verso il gateway SATCOM",
      path: ["Rete esterna", "SATCOM", "Gateway DMZ", "Servizi Fleet Ops"],
      consequence: "La banda del collegamento è saturata: reporting e assistenza da terra risultano degradati, mentre i controlli OT locali restano autonomi.",
      evidence: ["Latenza SATCOM crescente", "Connessioni simultanee anomale", "Perdita di pacchetti e timeout"],
      containment: "Applicare rate limiting, filtrare le sorgenti e preservare la banda per traffico safety-critical.",
    },
    ransomware: {
      title: "Compromissione della rete IT di bordo",
      entry: "Endpoint della Crew LAN con esecuzione anomala e cifratura simulata",
      path: ["Crew LAN", "Credenziali / condivisioni", "Maintenance VLAN", "Servizi IT"],
      consequence: "Servizi equipaggio e manutenzione diventano indisponibili. Il firewall industriale impedisce la propagazione diretta verso i PLC.",
      evidence: ["Modifiche massive ai file", "Processi non autorizzati", "Tentativi di movimento laterale"],
      containment: "Isolare Crew LAN e Maintenance, preservare le evidenze e ripristinare da backup offline validato.",
    },
    plc: {
      title: "Compromissione del controllo propulsivo",
      entry: "Comando o set-point non autorizzato diretto al PLC",
      path: ["Accesso manutenzione", "Industrial firewall", "PLC / RTU", "Engine Control"],
      consequence: "Il regime motore devia dal profilo atteso. Il safety governor limita il comando, ma disponibilità e sicurezza fisica sono a rischio.",
      evidence: ["Set-point fuori baseline", "Scrittura Modbus inattesa", "Discordanza tra comando e stato fisico"],
      containment: "Bloccare le scritture remote, portare il controllo in locale e confrontare il programma PLC con la baseline firmata.",
    },
  } satisfies Record<ScenarioKey, {
    title: string; entry: string; path: string[]; consequence: string; evidence: string[]; containment: string;
  }>;
  const detail = compromise[active];
  const node = (id: string, icon: string, name: string, meta: string) => (
    <div className={`node ${impacted[active].includes(id) ? "impacted" : ""}`}>
      <span>{icon}</span><strong>{name}</strong><small>{meta}</small>
    </div>
  );
  return (
    <section className="topology-view panel">
      <div className="panel-head"><div><span className="kicker">ARCHITETTURA IT / OT</span><h2>Segmentazione della rete di bordo</h2></div><span className="legend"><i /> Nominale <i className="red" /> Impattato</span></div>
      <div className="network">
        <div className="zone shore"><h3>SHORE / EXTERNAL</h3>{node("satcom", "◉", "SATCOM", "VPN · TLS")}{node("shore", "⌂", "Fleet Ops", "Centro a terra")}</div>
        <div className="connector">↕</div>
        <div className="zone dmz"><h3>DMZ</h3>{node("dmz", "◇", "Gateway", "Firewall dual-homed")}{node("ids", "⌁", "IDS / Honeypot", "Monitoraggio passivo")}</div>
        <div className="connector">↕</div>
        <div className="zone onboard"><h3>IT DI BORDO</h3>{node("it", "▦", "Crew LAN", "VLAN 20")}{node("maint", "□", "Maintenance", "VLAN 30")}</div>
        <div className="firewall"><span>▥</span> INDUSTRIAL FIREWALL <small>deny-by-default</small></div>
        <div className="zone ot"><h3>OT / CONTROL</h3>{node("bridge", "△", "Bridge ICS", "ECDIS · INS")}{node("engine", "↯", "Engine Control", "Propulsion")}{node("plc", "▣", "PLC / RTU", "Modbus TCP")}{node("gnss", "◎", "GNSS Sensor", "NMEA 0183")}</div>
      </div>
      <div className="architecture-note"><span>1 · Sensori / asset fisici</span><span>2 · Sincronizzazione eventi</span><span>3 · Modelli, IDS e rischio</span><span>4 · HMI e reporting</span></div>
      <section className={`compromise-detail ${active === "baseline" ? "nominal" : "active"}`} aria-live="polite">
        <div className="compromise-title">
          <span>{active === "baseline" ? "✓" : "!"}</span>
          <div><small>ANALISI DELLA COMPROMISSIONE</small><h3>{detail.title}</h3></div>
          <b>{scenarios[active].short}</b>
        </div>
        <div className="compromise-grid">
          <div><small>PUNTO D&apos;INGRESSO</small><p>{detail.entry}</p></div>
          <div><small>PERCORSO DI PROPAGAZIONE</small><p className="attack-path">{detail.path.map((step, index) => <span key={step}>{step}{index < detail.path.length - 1 ? " →" : ""}</span>)}</p></div>
          <div className="wide"><small>CONSEGUENZA OPERATIVA</small><p>{detail.consequence}</p></div>
          <div><small>EVIDENZE OSSERVABILI</small><ul>{detail.evidence.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><small>CONTENIMENTO RACCOMANDATO</small><p>{detail.containment}</p></div>
        </div>
      </section>
    </section>
  );
}

function RiskView({ data }: { data: typeof scenarios[ScenarioKey] }) {
  const dims = ["Confidenzialità", "Integrità", "Disponibilità"];
  const capecUrl = data.capec === "—" ? undefined : `https://capec.mitre.org/data/definitions/${data.capec.split("-")[1]}.html`;
  const cweUrl = data.cwe === "—" ? undefined : `https://cwe.mitre.org/data/definitions/${data.cwe.split("-")[1]}.html`;
  const cveUrl = data.cveQuery ? `https://nvd.nist.gov/vuln/search/results?form_type=Basic&results_type=overview&query=${encodeURIComponent(data.cveQuery)}&search_type=all` : undefined;
  const social = [
    ["Social disruption", data.csvss ? "Alta" : "Nessuna"],
    ["Fiducia pubblica", data.csvss >= 9 ? "Alta" : data.csvss ? "Media" : "Nessuna"],
    ["Comunità & equità", data.csvss ? "Media" : "Nessuna"],
    ["Impatto psicologico", data.csvss >= 9 ? "Alta" : data.csvss ? "Bassa" : "Nessuna"],
    ["Effetti economici", data.csvss ? "Alta" : "Nessuna"],
    ["Governance & etica", data.csvss ? "Media" : "Nessuna"],
  ];
  return (
    <section className="risk-view">
      <div className="score-card panel">
        <span className="kicker">VALUTAZIONE TECNICA</span><h2>CVSS v3.1</h2>
        <div className={`score score-${severity(data.cvss).toLowerCase()}`}>{data.cvss.toFixed(1)}</div>
        <strong>{severity(data.cvss)}</strong>
        <div className="mapping">
          {capecUrl ? <a href={capecUrl} target="_blank" rel="noreferrer" title={`Apri ${data.capec} nel catalogo MITRE`}>CAPEC <b>{data.capec} ↗</b></a> : <span>CAPEC <b>—</b></span>}
          {cweUrl ? <a href={cweUrl} target="_blank" rel="noreferrer" title={`Apri ${data.cwe} nel catalogo MITRE`}>CWE <b>{data.cwe} ↗</b></a> : <span>CWE <b>—</b></span>}
          {cveUrl ? <a href={cveUrl} target="_blank" rel="noreferrer" title="Cerca CVE pertinenti nello NVD">CVE <b>Ricerca NVD ↗</b></a> : <span>CVE <b>—</b></span>}
        </div>
      </div>
      <div className="score-card social-score panel">
        <span className="kicker">CYBER SOCIAL SCORE</span><h2>CSVSS</h2>
        <div className={`score score-${severity(data.csvss).toLowerCase()}`}>{data.csvss.toFixed(1)}</div>
        <strong>{severity(data.csvss)}</strong>
        <p>Include la quarta dimensione Social Impact: <b>{data.si}</b>.</p>
        <div className="ciaep-impact">
          <div>
            <span className="ciaep-letter">E</span>
            <small>ENTITY · {data.ciaep.entity.level}</small>
            <p>{data.ciaep.entity.targets.join(" · ")}</p>
          </div>
          <div>
            <span className="ciaep-letter">P</span>
            <small>PLACE · {data.ciaep.place.level}</small>
            <p>{data.ciaep.place.targets.join(" · ")}</p>
          </div>
        </div>
      </div>
      <div className="cia-card panel">
        <div className="panel-head"><div><span className="kicker">CYBER SOCIAL IMPACT MODEL</span><h2>Impatto CIA + sociale</h2></div></div>
        {dims.map((d, i) => <div className="risk-row" key={d}><span>{d}</span><div><i style={{ width: `${(data.cia[i] / .56) * 100}%` }} /></div><b>{data.cia[i] === .56 ? "High" : data.cia[i] ? "Low" : "None"}</b></div>)}
        {social.map(([label, level]) => <div className="social-row" key={label}><span>{label}</span><b className={level === "Alta" ? "high" : ""}>{level}</b></div>)}
      </div>
      <div className="mitigation panel">
        <span className="kicker">DECISION SUPPORT · XAI</span><h2>Contromisure spiegabili</h2>
        <ol>
          <li><b>Contenimento</b><span>Isolare il segmento coinvolto mantenendo attivi i safety controller locali.</span></li>
          <li><b>Verifica cross-sensor</b><span>Confrontare GNSS, INS, radar e telemetria motore prima di accettare nuovi set-point.</span></li>
          <li><b>Ripristino controllato</b><span>Validare configurazioni firmate, backup offline e integrità dei PLC prima del rientro.</span></li>
        </ol>
        <p className="explain">Motivo della priorità: disponibilità e integrità hanno effetto diretto su navigazione, equipaggio, ambiente e continuità portuale.</p>
      </div>
      {data.cvss > 0 && <AthenaImpact athena={data.athena} />}
    </section>
  );
}
