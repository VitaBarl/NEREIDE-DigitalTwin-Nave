# NEREIDE - Naval Digital Twin

Dimostratore interattivo di un gemello digitale cyber-fisico per una nave
mercantile.

## Funzioni

- telemetria sintetica live di navigazione, propulsione, power management e cargo;
- sincronizzazione temporale del modello fisico e della HMI;
- vista della rete segmentata Shore, DMZ, IT di bordo e OT;
- IDS e honeypot rappresentati nel livello di cyber defence;
- simulazioni sicure e deterministiche di GNSS spoofing, DoS, ransomware e PLC injection;
- valutazione tecnica CVSS v3.1, mapping CAPEC/CWE e valutazione cyber-sociale CSVSS;
- impatto ATHENA automatico sugli assi P-D-L-E, ranking delle contromisure e rischio residuo;
- contromisure spiegabili orientate a safety, resilienza e continuita operativa.

Gli scenari non generano traffico offensivo, non sfruttano vulnerabilita e non
interagiscono con sistemi reali: modificano esclusivamente lo stato interno del
modello dimostrativo.

## Tracciabilita rispetto alla tesi

| Requisito | Implementazione |
| --- | --- |
| Livello 1 - acquisizione | Sensori sintetici GNSS/INS, motore, fuel, power e cargo |
| Livello 2 - sincronizzazione | Clock di simulazione e aggiornamento telemetrico a 1 Hz |
| Livello 3 - modello e servizi | Dinamiche cyber-fisiche, IDS, propagazione e scoring |
| Livello 4 - HMI/reporting | Dashboard, topologia e analisi rischio |
| Separazione IT/OT | Shore, DMZ, IT, industrial firewall e OT |
| IDS e honeypot | Nodi dedicati e contatori evento |
| Scenari cyber | Quattro scenari controllati con impatti distinti |
| CIA/Cyber Social | CVSS, CSVSS e sei dimensioni sociali |
| XAI/decision support | Motivazione delle priorita e contromisure leggibili |

## Avvio locale

```bash
npm install
npm run dev
```

Aprire `http://localhost:3000`.

## Limiti e prossimi passi

Questa versione e un prototipo software data-driven, non ancora connesso a una
nave reale. Per passare a un digital twin operativo occorrono gateway read-only,
connettori NMEA 0183/2000 e Modbus TCP, storico time-series, modello di
propulsione calibrato, gestione delle identita, audit trail e validazione con
personale di bordo e responsabili safety.
