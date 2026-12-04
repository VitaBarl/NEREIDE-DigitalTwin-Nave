import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region app/page.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var scenarios = {
	baseline: {
		label: "Navigazione nominale",
		short: "BASELINE",
		description: "Telemetria sincronizzata, nessuna anomalia rilevata.",
		cvss: 0,
		csvss: 0,
		si: "None",
		capec: "—",
		cwe: "—",
		cia: [
			0,
			0,
			0
		]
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
		cia: [
			.22,
			.56,
			.56
		]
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
		cia: [
			0,
			0,
			.56
		]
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
		cia: [
			.56,
			.56,
			.56
		]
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
		cia: [
			.22,
			.56,
			.56
		]
	}
};
var scenarioKeys = Object.keys(scenarios);
function severity(score) {
	if (score === 0) return "Nominale";
	if (score < 4) return "Bassa";
	if (score < 7) return "Media";
	if (score < 9) return "Alta";
	return "Critica";
}
function TinySpark({ values, color = "#45d7c6" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "spark",
		viewBox: "0 0 100 40",
		preserveAspectRatio: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
			points: values.map((v, i) => `${i / (values.length - 1) * 100},${36 - v}`).join(" "),
			fill: "none",
			stroke: color,
			strokeWidth: "2",
			vectorEffect: "non-scaling-stroke"
		})
	});
}
function Home() {
	const [scenario, setScenario] = (0, import_react.useState)("baseline");
	const [running, setRunning] = (0, import_react.useState)(true);
	const [elapsed, setElapsed] = (0, import_react.useState)(0);
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [lastEvent, setLastEvent] = (0, import_react.useState)("Sistemi sincronizzati");
	(0, import_react.useEffect)(() => {
		if (!running) return;
		const timer = window.setInterval(() => setElapsed((v) => v + 1), 1e3);
		return () => window.clearInterval(timer);
	}, [running]);
	const data = scenarios[scenario];
	const danger = scenario !== "baseline";
	const phase = elapsed % 12;
	const speed = scenario === "plc" ? 12.4 - phase * .08 : 14.2 + Math.sin(elapsed / 4) * .2;
	const rpm = scenario === "plc" ? 61 + phase : 78 + Math.sin(elapsed / 3);
	const load = scenario === "plc" ? 84 + phase * .7 : 67 + Math.sin(elapsed / 2) * 2;
	const latency = scenario === "dos" ? 860 + phase * 41 : 18 + elapsed % 5;
	const heading = scenario === "gnss" ? 128 + phase * .8 : 127.4;
	const fuel = 24.7 - elapsed % 3600 * 1e-4;
	const series = (0, import_react.useMemo)(() => Array.from({ length: 18 }, (_, i) => 16 + Math.sin((i + elapsed) / 2) * 5 + (danger && i > 10 ? (i - 10) * 1.2 : 0)), [elapsed, danger]);
	function launch(key) {
		setScenario(key);
		setElapsed(0);
		setRunning(true);
		setLastEvent(key === "baseline" ? "Gemello riportato allo stato nominale" : `Scenario avviato: ${scenarios[key].label}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "topbar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "brand",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mark",
						children: "N"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "NEREIDE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "NAVAL DIGITAL TWIN" })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "voyage",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dot" }),
						" M/V ADRIATICA · IMO 9382714",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "route",
							children: [
								"TRIESTE ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "→" }),
								" VALLETTA"
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "header-status",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "sync",
						children: ["● LIVE · ", running ? "SYNC" : "PAUSA"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "clock",
						children: [
							"T+ ",
							String(Math.floor(elapsed / 60)).padStart(2, "0"),
							":",
							String(elapsed % 60).padStart(2, "0")
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "command",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "CENTRO OPERATIVO / GEMELLO #DT-07"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Quadro operativo nave" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Stato cyber-fisico sincronizzato · scenario controllato per ricerca e formazione" })
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "secondary",
					onClick: () => setRunning(!running),
					children: running ? "Ⅱ  Pausa" : "▶  Riprendi"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "primary",
					onClick: () => launch("baseline"),
					children: "↻  Ripristina nominale"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "tabs",
			"aria-label": "Viste del gemello digitale",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: tab === "overview" ? "active" : "",
					onClick: () => setTab("overview"),
					children: "Panoramica"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: tab === "topology" ? "active" : "",
					onClick: () => setTab("topology"),
					children: "Topologia IT / OT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: tab === "risk" ? "active" : "",
					onClick: () => setTab("risk"),
					children: "Analisi rischio"
				})
			]
		}),
		tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dashboard",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "ship-panel panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "kicker",
								children: "ASSET FISICO"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "M/V Adriatica" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `badge ${danger ? "warn" : ""}`,
								children: danger ? "ANOMALIA ATTIVA" : "OPERATIVA"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ship-scene",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "heading-ring",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [heading.toFixed(1), "°"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "COG" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "ship",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bridge" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "deck",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hull" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "wake" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "water-line" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "position",
									children: [
										"39° 47.62' N",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"18° 24.11' E"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ship-metrics",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									label: "Velocità",
									value: speed.toFixed(1),
									unit: "kn"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									label: "Pescaggio",
									value: "8.4",
									unit: "m"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									label: "Rotta",
									value: heading.toFixed(0),
									unit: "°"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									label: "Mare",
									value: "2",
									unit: "Douglas"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "systems",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "system-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card-title",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "icon",
											children: "↯"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "PROPULSIONE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Motore principale" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
											className: scenario === "plc" ? "amber" : "",
											children: "●"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "big-value",
									children: [
										rpm.toFixed(0),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "RPM" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TinySpark, {
									values: series,
									color: scenario === "plc" ? "#ffb657" : "#45d7c6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "submetrics",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Carico ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [load.toFixed(0), "%"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Exhaust ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [(354 + phase).toFixed(0), "°C"] })] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "system-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card-title",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "icon",
											children: "⌁"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "POWER MANAGEMENT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Rete elettrica" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "●" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "big-value",
									children: [
										scenario === "ransomware" ? "3.8" : "5.6",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "MW" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TinySpark, { values: series.map((v) => 32 - v / 2) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "submetrics",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Bus A ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "440 V" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Generatori ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "2 / 3" })] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "system-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card-title",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "icon",
											children: "◫"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "CARGO" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Stiva e stabilità" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "●" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "big-value",
									children: ["0.3 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "° LIST" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TinySpark, { values: series.map((v) => 20 + Math.cos(v) * 3) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "submetrics",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Trim ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "0.1°" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Bilge ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Normale" })] })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "telemetry panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "kicker",
								children: "LIVELLO 1–2"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Telemetria & sincronizzazione" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sample",
								children: "1 Hz"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "telemetry-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fuel service tank" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: `${fuel * 3}%` } })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [fuel.toFixed(1), "%"] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "telemetry-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SATCOM latency" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
										className: scenario === "dos" ? "danger" : "",
										style: { width: `${Math.min(latency / 12, 96)}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [latency, " ms"] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "telemetry-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Engine coolant" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: "71%" } })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "78.2 °C" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "telemetry-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GNSS / INS delta" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
										className: scenario === "gnss" ? "danger" : "",
										style: { width: scenario === "gnss" ? "88%" : "4%" }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: scenario === "gnss" ? "486 m" : "2.1 m" })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "cyber panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "kicker",
								children: "LIVELLO 3"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cyber defence" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `shield ${danger ? "alert" : ""}`,
								children: danger ? "!" : "✓"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "cyber-grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "IDS EVENTS" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: danger ? 7 + phase : 0 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ultimi 5 min" })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "SEGMENTI ISOLATI" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: scenario === "ransomware" || scenario === "plc" ? 1 : 0 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "su 6 zone" })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "LATENZA MODELLO" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "42" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "millisecondi" })
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `event ${danger ? "event-alert" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: danger ? "ALERT" : "INFO" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: lastEvent }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									data.description
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { children: "ora" })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "scenario-panel panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker",
							children: "LABORATORIO SICURO"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Scenari di simulazione" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "safe",
							children: "NO TRAFFICO OFFENSIVO"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "scenario-list",
						children: scenarioKeys.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: scenario === key ? "selected" : "",
							onClick: () => launch(key),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "scenario-code",
									children: scenarios[key].short
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: scenarios[key].label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: scenarios[key].description })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: scenario === key ? "IN ESECUZIONE" : "AVVIA →" })
							]
						}, key))
					})]
				})
			]
		}),
		tab === "topology" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Topology, { active: scenario }),
		tab === "risk" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskView, { data }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "NEREIDE DT v1.0 · dimostratore accademico" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "4 LIVELLI · IT/OT SEGMENTATA · DATI SINTETICI" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "footer-live",
				children: ["● TELEMETRIA ", running ? "ATTIVA" : "IN PAUSA"]
			})
		] })
	] });
}
function Metric({ label, value, unit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: label }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: unit })
	] });
}
function Topology({ active }) {
	const impacted = {
		baseline: [],
		gnss: ["gnss", "bridge"],
		dos: ["satcom", "dmz"],
		ransomware: ["it", "maint"],
		plc: ["plc", "engine"]
	};
	const node = (id, icon, name, meta) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `node ${impacted[active].includes(id) ? "impacted" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: icon }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: name }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: meta })
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "topology-view panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "kicker",
					children: "ARCHITETTURA IT / OT"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Segmentazione della rete di bordo" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "legend",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						" Nominale ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "red" }),
						" Impattato"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "network",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "zone shore",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "SHORE / EXTERNAL" }),
							node("satcom", "◉", "SATCOM", "VPN · TLS"),
							node("shore", "⌂", "Fleet Ops", "Centro a terra")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "connector",
						children: "↕"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "zone dmz",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "DMZ" }),
							node("dmz", "◇", "Gateway", "Firewall dual-homed"),
							node("ids", "⌁", "IDS / Honeypot", "Monitoraggio passivo")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "connector",
						children: "↕"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "zone onboard",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "IT DI BORDO" }),
							node("it", "▦", "Crew LAN", "VLAN 20"),
							node("maint", "□", "Maintenance", "VLAN 30")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "firewall",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "▥" }),
							" INDUSTRIAL FIREWALL ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "deny-by-default" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "zone ot",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "OT / CONTROL" }),
							node("bridge", "△", "Bridge ICS", "ECDIS · INS"),
							node("engine", "↯", "Engine Control", "Propulsion"),
							node("plc", "▣", "PLC / RTU", "Modbus TCP"),
							node("gnss", "◎", "GNSS Sensor", "NMEA 0183")
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "architecture-note",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "4 livelli della tesi" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1 · Sensori / asset fisici" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2 · Sincronizzazione eventi" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "3 · Modelli, IDS e rischio" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "4 · HMI e reporting" })
				]
			})
		]
	});
}
function RiskView({ data }) {
	const dims = [
		"Confidenzialità",
		"Integrità",
		"Disponibilità"
	];
	const social = [
		["Social disruption", data.csvss ? "Alta" : "Nessuna"],
		["Fiducia pubblica", data.csvss >= 9 ? "Alta" : data.csvss ? "Media" : "Nessuna"],
		["Comunità & equità", data.csvss ? "Media" : "Nessuna"],
		["Impatto psicologico", data.csvss >= 9 ? "Alta" : data.csvss ? "Bassa" : "Nessuna"],
		["Effetti economici", data.csvss ? "Alta" : "Nessuna"],
		["Governance & etica", data.csvss ? "Media" : "Nessuna"]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "risk-view",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "score-card panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "kicker",
						children: "VALUTAZIONE TECNICA"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "CVSS v3.1" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `score score-${severity(data.cvss).toLowerCase()}`,
						children: data.cvss.toFixed(1)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: severity(data.cvss) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mapping",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["CAPEC ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: data.capec })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["CWE ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: data.cwe })] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "score-card social-score panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "kicker",
						children: "ESTENSIONE DELLA TESI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "CSVSS" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `score score-${severity(data.csvss).toLowerCase()}`,
						children: data.csvss.toFixed(1)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: severity(data.csvss) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Include la quarta dimensione Social Impact: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: data.si }),
						"."
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "cia-card panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-head",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker",
							children: "CYBER SOCIAL IMPACT MODEL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Impatto CIA + sociale" })] })
					}),
					dims.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "risk-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: `${data.cia[i] / .56 * 100}%` } }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: data.cia[i] === .56 ? "High" : data.cia[i] ? "Low" : "None" })
						]
					}, d)),
					social.map(([label, level]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "social-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
							className: level === "Alta" ? "high" : "",
							children: level
						})]
					}, label))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mitigation panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "kicker",
						children: "DECISION SUPPORT · XAI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Contromisure spiegabili" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Contenimento" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Isolare il segmento coinvolto mantenendo attivi i safety controller locali." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Verifica cross-sensor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confrontare GNSS, INS, radar e telemetria motore prima di accettare nuovi set-point." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Ripristino controllato" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Validare configurazioni firmate, backup offline e integrità dei PLC prima del rientro." })] })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "explain",
						children: "Motivo della priorità: disponibilità e integrità hanno effetto diretto su navigazione, equipaggio, ambiente e continuità portuale."
					})
				]
			})
		]
	});
}
//#endregion
export { Home as default };
