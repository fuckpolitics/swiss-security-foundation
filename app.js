function portrait(i, thumb = false) {
  return `<span class="headshot p${i}" ${thumb ? 'aria-hidden="true"' : 'role="img" aria-label="' + tr("Synthetic portrait", "KI-Porträt") + " · " + people[i][0] + '"'}></span>`;
}
const examples = [
  [
    "A transaction record can establish when a transfer happened. Connecting it to a person takes separate evidence.",
    "Ein Transfer belegt einen Zeitpunkt. Für die Zuordnung zu einer Person sind weitere Belege nötig.",
  ],
  [
    "A reader should be able to follow a conclusion back to its source and see what the record leaves open.",
    "Leser sollten eine Aussage bis zur Quelle zurückverfolgen und offene Fragen erkennen können.",
  ],
  [
    "If a later record contradicts an earlier finding, keep the original observation and document the correction.",
    "Widerspricht ein neuer Beleg einem Befund, bleiben Beobachtung und Korrektur nachvollziehbar.",
  ],
  [
    "A report distinguishes records supplied by a client from observations a reviewer reproduced independently.",
    "Ein Bericht trennt Kundendaten von unabhängig geprüften Beobachtungen.",
  ],
  [
    "A reviewer checking amounts may have no need to see the names in a file.",
    "Wer Beträge prüft, braucht nicht zwingend die Namen in einer Akte.",
  ],
  [
    "An analyst can establish a timeline while a second specialist tests a different explanation.",
    "Eine zweite Fachperson kann eine alternative Erklärung zur Zeitachse prüfen.",
  ],
  [
    "Record which assumptions changed after review and why.",
    "Geänderte Annahmen und ihre Gründe werden dokumentiert.",
  ],
  [
    "For each record, identify its origin, date and format. Keep observations separate from claims about ownership or intent.",
    "Herkunft, Datum und Format festhalten. Beobachtungen von Aussagen zu Eigentum oder Absicht trennen.",
  ],
  [
    "A sequence of transfers can branch. A useful timeline shows the amount at each step and flags gaps instead of inventing a destination.",
    "Bei verzweigten Transfers zeigt die Zeitachse jeden Betrag und markiert Lücken im Verlauf.",
  ],
  [
    "A missing record and an unexpected transfer are different findings. Each needs its own assessment of impact and uncertainty.",
    "Ein fehlender Beleg und eine unerwartete Überweisung erfordern getrennte Bewertungen.",
  ],
  [
    "A report can pair the chronology with a source index so another reader can reproduce the review.",
    "Ein Quellenverzeichnis neben der Chronologie ermöglicht die erneute Prüfung.",
  ],
  [
    "List the questions that remain, who can answer them and which records would change the conclusion.",
    "Offene Fragen, Zuständigkeiten und noch benötigte Unterlagen festhalten.",
  ],
  [
    "How should an analyst handle conflicting timestamps from two sources?",
    "Wie lassen sich widersprüchliche Zeitstempel zweier Quellen einordnen?",
  ],
  [
    "Which parts of a transaction path are directly visible, and which depend on inference?",
    "Welche Teile eines Transaktionswegs sind sichtbar und welche nur abgeleitet?",
  ],
  [
    "Who can approve a review, and when should findings be escalated?",
    "Wer darf eine Prüfung genehmigen und wann ist eine Eskalation sinnvoll?",
  ],
  [
    "Which jurisdiction and purpose govern a particular set of records?",
    "Welches Recht und welcher Zweck gelten für eine bestimmte Datensammlung?",
  ],
  [
    "Which fields can be removed before sharing a file with another reviewer?",
    "Welche Felder lassen sich vor der Weitergabe entfernen?",
  ],
  [
    "How can a team confirm that restored records are complete after an interruption?",
    "Wie wird die Vollständigkeit wiederhergestellter Daten geprüft?",
  ],
  [
    "Can two independent reviewers reach the same conclusion from a shared sample?",
    "Kommen zwei unabhängige Prüfer mit derselben Stichprobe zum gleichen Ergebnis?",
  ],
];
const abstracts = [
  "The notice concerns an actively exploited ASP.NET issue affecting applications on the .NET Framework. It distinguishes affected systems from the wider .NET product family.",
  "The migration discussion focuses on how organisations can replace cryptographic components as standards change.",
  "The advisory connects British and US guidance on preparing for post-quantum cryptography.",
  "The statement considers how new research affects the timetable for moving away from vulnerable cryptographic algorithms.",
  "The article considers how automated tools can shorten the time between discovery of a familiar weakness and its misuse.",
  "CORNERSTONE introduces a different approach to delivering the UK National Cyber Security Centre\u2019s external services.",
  "The UK warning presents a two-year risk scenario for essential infrastructure. It is a forecast, not an incident report.",
  "This report describes increased attention to a recently corrected Oracle issue following publication of a patch.",
  "The advisory reports active exploitation of Node2Shell and outlines the significance for affected organisations.",
  "The sentencing report concerns a participant linked to two ransomware operations and a 70-month prison term.",
  "The report describes a precautionary shutdown recommendation from a Japanese provider during a ransomware incident.",
  "The hospital case documents effects on appointments and surgery schedules, illustrating the wider operational impact of an outage.",
  "The research agenda introduces open questions at the intersection of artificial intelligence and cyber security.",
  "The SafePay notice brings together public reporting on ransomware incidents affecting organisations in different sectors.",
  "The update discusses the place of post-quantum cryptography in the evolution of transport encryption.",
  "The overview describes the role of controlled exercises in evaluating security readiness.",
  "A joint advisory describes concerns about surveillance of journalists, civil society groups and political dissidents.",
  "The companion report explores risks faced by individuals whose public work makes them targets of digital surveillance.",
  "The report describes allegations of large-scale attempts to reproduce capabilities of US artificial intelligence models through distillation.",
  "Two assessments compare how security operations centres interpret events and coordinate incident response.",
  "The Gunra advisory summarises reporting on a ransomware family and its organisational impact.",
  "The joint notice addresses a reported phishing campaign targeting users of a collaboration platform.",
  "The guidance discusses routine router maintenance and the long-term risks of neglected network equipment.",
];
let de = 0,
  page = "home",
  selected = 0;
const tr = (a, b) => (de ? b : a),
  ids = [
    "home",
    "about",
    "services-membership",
    "working-groups",
    "team",
    "journal",
    "contact",
    "privacy",
    "impressum",
    "accessibility",
  ];
const names = () =>
  tr(
    [
      "Home",
      "About us",
      "Services & membership",
      "Working groups",
      "Our team",
      "Journal",
      "Project",
      "Privacy",
      "Legal notice",
      "Accessibility",
    ],
    [
      "Start",
      "Über uns",
      "Angebot & Mitgliedschaft",
      "Arbeitsgruppen",
      "Team",
      "Journal",
      "Projekt",
      "Datenschutz",
      "Impressum",
      "Barrierefreiheit",
    ],
  );
const link = (i) => `<a href="#${ids[i]}" class="${ids[i] === page ? "on" : ""}">${names()[i]}</a>`;
const num = (i) => String(i + 1).padStart(2, "0");
const descriptions = () =>
  tr(
    [
      ["Digital intelligence", "Assess records, sources and context before interpreting an event."],
      ["Digital tracing", "Reconstruct a timeline across public records and transaction histories."],
      ["Security & risk", "Identify uncertainty, document technical findings and coordinate a response."],
    ],
    [
      ["Digitale Analyse", "Daten, Quellen und Zusammenhänge vor der Auswertung prüfen."],
      ["Spurensuche", "Eine Zeitachse aus öffentlichen Daten und Transaktionen erstellen."],
      ["Sicherheit & Risiko", "Unsicherheit erkennen, Befunde dokumentieren und Maßnahmen koordinieren."],
    ],
  );
const sceneNames = () =>
  tr(
    ["Overview", "Intelligence", "Tracing", "Risk", "Reporting"],
    ["Überblick", "Analyse", "Spuren", "Risiko", "Bericht"],
  );
function setScene(i) {
  const changed = scene !== i;
  scene = i;
  if (changed) {
    offset = 0;
    yaw = 0;
    cam = 0;
    tilt = 0;
  }
  const titles = tr(
    [
      ["Digital security,", "Swiss precision."],
      ["From records", "to evidence."],
      ["Follow the", "digital trail."],
      ["Weigh the", "risks."],
      ["Document", "the findings."],
    ],
    [
      ["Sicherheit mit", "Präzision."],
      ["Daten als", "Belege."],
      ["Digitale Spuren", "verfolgen."],
      ["Risiken", "abwägen."],
      ["Ergebnisse", "festhalten."],
    ],
  );
  const story = tr(
    [
      "Explore digital investigations, from the first transaction record to the final report.",
      "Compare timestamps, sources and amounts. See which records support the same conclusion.",
      "A transfer splits into two paths. Follow both branches and see how the balances change.",
      "A missing record can change an assessment. Find out which questions still need evidence.",
      "Connect each conclusion to a source, record the remaining uncertainty and export your notes.",
    ],
    [
      "Digitale Untersuchungen vom ersten Transaktionsbeleg bis zum Abschlussbericht.",
      "Zeiten, Quellen und Beträge vergleichen. Welche Belege stützen dieselbe Schlussfolgerung?",
      "Ein Transfer teilt sich auf. Beide Wege verfolgen und die Salden vergleichen.",
      "Fehlende Belege können die Bewertung verändern. Welche Fragen bleiben offen?",
      "Ergebnisse mit Quellen verknüpfen, Unsicherheiten festhalten und Notizen exportieren.",
    ],
  );
  const cta = tr(
    ["Explore services", "Review sources", "Explore tracing", "Assess risk", "View reporting"],
    ["Angebot ansehen", "Quellen prüfen", "Spuren verfolgen", "Risiken prüfen", "Bericht ansehen"],
  )[i];
  $(".copy").innerHTML =
    `<div class="label">Zürich, ${tr("Switzerland", "Schweiz")} &nbsp; / &nbsp; ${num(i)} / 05</div>
 <h1>${titles[i][0]}<br><em>${titles[i][1]}</em></h1><p>${story[i]}</p>
 <div class="cta"><a class="primary" href="#services-membership${i ? "/" + (i - 1) : ""}">${cta} ↗</a><a href="#home/lab" onclick="event.preventDefault();showCase()">${tr("Explore a case", "Fall ansehen")} ↓</a></div>`;
  $("#caption").textContent = sceneNames()[i];
  document.querySelectorAll(".tabs button").forEach((el, k) => {
    el.classList.toggle("on", i === k);
    el.innerHTML = "<span>" + num(k) + "</span><b>" + sceneNames()[k] + "</b>";
  });
  $(".skip span").textContent = tr("Explore below", "Weiterlesen");
  $("#prev").setAttribute("aria-label", tr("Previous scene", "Vorherige Szene"));
  $("#next").setAttribute("aria-label", tr("Next scene", "Nächste Szene"));
  frontView(i);
  phase = 0;
  if (W) draw();
  if (changed && !reduce.matches)
    cv.animate(
      [
        { opacity: 0.12, scale: ".96" },
        { opacity: 1, scale: "1" },
      ],
      { duration: 420, easing: "ease-out" },
    );
}
function jump(i) {
  setScene((i + 5) % 5);
}
$(".tabs").innerHTML = Array.from(
  { length: 5 },
  (_, i) => `<button onclick="jump(${i})">${num(i)}</button>`,
).join("");
$("#next").onclick = () => jump(scene + 1);
$("#prev").onclick = () => jump(scene - 1);
$(".bar").addEventListener("keydown", (e) => {
  const arrows = { ArrowRight: 1, ArrowLeft: -1 };
  if (!arrows[e.key] || e.ctrlKey || e.altKey || e.metaKey) return;
  e.preventDefault();
  jump(scene + arrows[e.key]);
  if (e.target.closest(".tabs")) $(".tabs .on").focus({ preventScroll: true });
});
function focusText(i) {
  const text = tr(
    [
      "Financial planning, internal controls and operations",
      "Client communications and service standards",
      "Continuity of client relationships across teams",
      "Accounting processes and accuracy of financial records",
      "Reviewing financial information and explaining possible next steps",
      "Clarifying client concerns through financial review",
      "Organising and comparing records supplied by clients",
      "Explaining complex financial data in accessible terms",
      "Client interviews and structured review of financial questions",
      "Financial planning and strategy",
      "Financial exposure and risk analysis",
      "Comparing financial options against client needs",
      "Regulatory compliance and information protection",
      "Digital assets, blockchain activity and cryptocurrency markets",
      "Financial data interpretation and reporting",
      "Market research and investment analysis",
    ],
    [
      "Finanzplanung, interne Kontrollen und Betrieb",
      "Kundenkommunikation und Servicestandards",
      "Teamübergreifende Kundenbetreuung",
      "Buchhaltung und Genauigkeit der Finanzunterlagen",
      "Finanzinformationen prüfen und mögliche Schritte erläutern",
      "Kundenfragen durch Finanzprüfung klären",
      "Kundenunterlagen ordnen und vergleichen",
      "Komplexe Finanzdaten verständlich erläutern",
      "Kundengespräche und Finanzfragen",
      "Finanzplanung und Strategie",
      "Finanzielle Risiken bewerten",
      "Optionen anhand des Kundenbedarfs vergleichen",
      "Compliance und Informationsschutz",
      "Digitale Vermögenswerte, Blockchain und Kryptomärkte",
      "Auswertung und Aufbereitung von Finanzdaten",
      "Marktforschung und Investitionsanalyse",
    ],
  );
  return text[i < 5 ? i : i <= 20 ? 4 : i - 16];
}
const policy = [
  [
    "The reference describes how Swiss privacy rules inform its handling of visitor data.",
    "The listed controller is Swiss Security Foundation in Zürich. Its registration details have not been independently confirmed.",
    "The categories include identity, correspondence and device data. Passwords and private keys should never be submitted.",
    "The stated purpose of collecting a name, email, phone and message is to respond to enquiries.",
    "The reference describes human operators, restricted conversation access and a fallback for periods without staff.",
    "Network and browser records may be used for diagnostics and abuse prevention. The policy excludes unrelated advertising.",
    "The policy distinguishes essential browser storage from optional technologies.",
    "Hosting, delivery and map providers may process information under separate terms.",
    "Following an article source changes which operator handles the visit.",
    "The purpose of an enquiry and retention obligations affect deletion or anonymisation. No universal expiry is stated.",
    "The listed safeguards include access controls and encryption, with residual risks acknowledged.",
    "Providers outside Switzerland may be involved. The policy refers to safeguards for cross-border disclosure.",
    "Requests concerning personal records may require verification of identity.",
    "The operator describes the published version as current and subject to revision.",
  ],
  [
    "The notice lists Zürich but leaves confirmation of legal form, registration and representatives pending.",
    "The scope covers assessment and research. Individual assignments require agreement and exclude custody.",
    "Findings depend on the material available. Publication does not promise complete or current information.",
    "Tracing a transaction cannot establish that funds will be recovered.",
    "The notice reserves rights to site materials and recognises the separate rights of third parties.",
    "External publishers remain responsible for their pages. A reference does not imply endorsement.",
    "The notice cautions that ordinary email may be unsuitable for confidential records.",
    "The notice preserves mandatory rights and applicable jurisdictional protections.",
  ],
  [
    "The stated goal is access to essential information for visitors with different abilities.",
    "Standards guide development. The statement does not certify complete compliance.",
    "The design goals cover keyboard access, readable contrast, logical headings and responsive forms.",
    "Core information should remain usable with animation stopped. Reduced motion is considered where supported.",
    "Maps, third-party components and interactive features can create barriers.",
    "A useful report identifies the affected page, control and obstacle.",
    "The statement describes periodic review and improvements based on feedback.",
  ],
];
const policyDE = [
  [
    "Die Vorlage beschreibt den Umgang mit Besucherdaten nach Schweizer Datenschutzgrundsätzen.",
    "Genannt wird die Swiss Security Foundation in Zürich. Die Registrierung ist nicht unabhängig bestätigt.",
    "Identitäts-, Kommunikations- und Gerätedaten können anfallen. Keine Passwörter oder privaten Schlüssel übermitteln.",
    "Name, E-Mail, Telefon und Nachricht dienen der Bearbeitung von Anfragen.",
    "Beschrieben werden menschliche Betreuung, beschränkter Zugriff und Alternativen bei Abwesenheit.",
    "Netzwerk- und Browserdaten dienen der Diagnose und Missbrauchsprävention, nicht fremder Werbung.",
    "Die Erklärung unterscheidet notwendigen und optionalen Speicher.",
    "Hosting, Auslieferung und Karten können externe Anbieter einbeziehen.",
    "Bei externen Quellen gelten die Bedingungen der jeweiligen Betreiber.",
    "Zweck und Pflichten bestimmen Löschung oder Anonymisierung.",
    "Zugriffskontrollen und Verschlüsselung verringern Risiken.",
    "Bei Verarbeitung im Ausland werden Schutzmaßnahmen angesprochen.",
    "Anträge können eine Identitätsprüfung erfordern.",
    "Die veröffentlichte Fassung kann sich ändern.",
  ],
  [
    "Rechtsform, Registrierung und Vertretung sind noch zu bestätigen.",
    "Analyse und Forschung ohne Verwahrung. Aufträge benötigen eine Vereinbarung.",
    "Befunde hängen vom Material ab. Vollständigkeit ist nicht garantiert.",
    "Nachverfolgung garantiert keine Rückholung.",
    "Rechte an Inhalten und Rechte Dritter bleiben vorbehalten.",
    "Für Links sind die jeweiligen Betreiber verantwortlich.",
    "Normale E-Mail kann für vertrauliche Unterlagen ungeeignet sein.",
    "Zwingende Rechte und Gerichtsstände bleiben unberührt.",
  ],
  [
    "Ziel ist der Zugang zu wesentlichen Inhalten für alle.",
    "Standards dienen der Orientierung. Eine vollständige Konformität wird nicht bestätigt.",
    "Tastatur, Kontrast, Überschriften und Formulare werden berücksichtigt.",
    "Kerninhalte sollen ohne Bewegung zugänglich sein.",
    "Karten und externe Komponenten können Barrieren verursachen.",
    "Rückmeldungen sollten Seite, Element und Problem benennen.",
    "Feedback und wiederholte Prüfungen unterstützen Verbesserungen.",
  ],
];
function reader(j, rows, n) {
  const texts = j < 4 ? summaries()[j - 1] : (de ? policyDE : policy)[j - 7];
  const lead =
    j >= 7
      ? tr(
          "Editorial summary of the reference document. This offline study does not process enquiries.",
          "Zusammenfassung des Referenzdokuments. Diese Studie bearbeitet keine Anfragen.",
        )
      : tr(
          [
            "",
            "The reference presents two goals and five principles for working with digital evidence.",
            "Five services cover the path from an initial record to a documented review. The reference gives no membership fees or enrolment terms.",
            "Seven groups bring together research, policy and operational practice.",
          ][j],
          [
            "",
            "Zwei Ziele und fünf Grundsätze zum Umgang mit digitalen Belegen.",
            "Fünf Angebote von der ersten Unterlage bis zur Prüfung. Keine Angaben zu Beiträgen oder Beitrittsbedingungen.",
            "Sieben Gruppen verbinden Forschung, Richtlinien und Praxis.",
          ][j],
        );
  return (
    "<p>" +
    lead +
    '</p><div class="reader"><aside>' +
    photo([0, 5, 2, 4, 0, 0, 0, 3, 4, 5][j]) +
    rows
      .map((r, i) => `<button onclick="goRow(${i})">${j < 4 ? num(i) + "　" : ""}${r}</button>`)
      .join("") +
    "</aside><div>" +
    rows
      .map(
        (r, i) =>
          `<div class="entry" id="row${i}"><small>${num(i)} / ${rows.length}</small><h3>${r}</h3><p>${texts[i]}</p>${j < 4 ? "<small>" + tr(j === 3 ? "Research question" : "Example", j === 3 ? "Forschungsfrage" : "Beispiel") + "</small><p>" + examples[[0, 0, 7, 12][j] + i][de] + "</p>" : ""}</div>`,
      )
      .join("") +
    "</div></div>" +
    (j === 2
      ? "<p>" +
        tr(
          "Assets are not held or managed. A trace does not guarantee recovery.",
          "Keine Vermögensverwaltung. Nachverfolgung garantiert keine Rückholung.",
        ) +
        "</p>"
      : "")
  );
}
function goRow(i) {
  let el = $("#row" + i);
  if (el) {
    el.scrollIntoView();
    if (location.hash !== "#" + page + "/" + i) history.replaceState(null, "", "#" + page + "/" + i);
    document.querySelectorAll("aside button").forEach((b, k) => b.classList.toggle("on", i === k));
  }
}
function focusItem() {
  if (location.hash === "#journal/brief") {
    if (saved.size && !$("dialog[open]")) openBrief();
    else $(".archiveTools")?.scrollIntoView({ block: "center" });
    return;
  }
  if (location.hash === "#home/lab") {
    showCase();
    return;
  }
  let k = location.hash.split("/")[1];
  if (!/^\d+$/.test(k)) return;
  if (page === "journal") $("#list details[open]")?.scrollIntoView();
  else goRow(+k);
}

function cover(id, wide = false) {
  const variant = (id + 2) % 3;
  let shapes = "";
  const svgPath = (d, opacity = 1, weight = 1) =>
    '<path d="' + d + '" stroke-width="' + weight + '" stroke-opacity="' + opacity + '"/>';
  if (variant === 0) {
    // A key lattice drawn in an oblique projection.
    for (let k = 0; k < 15; k++)
      for (let m = 0; m < 8; m++) {
        const x = k * 44 - 4,
          y = (k % 2 ? 25 : 0) + m * 48 - 20,
          v = Math.sin(k * 0.8 + m * 0.4 + id) * 0.5 + 0.5;
        const a = 5 + v * 20;
        shapes += svgPath(
          "M" + x + " " + (y - a) + "l" + a + " " + a + " -" + a + " " + a + " -" + a + " -" + a + "Z",
          0.43 + v * 0.5,
          1.3,
        );
        if (v > 0.55)
          shapes +=
            '<rect stroke="none" fill="currentColor" width="4" height="4" x="' +
            (x - 2) +
            '" y="' +
            (y - 2) +
            '"/>';
      }
  } else if (variant === 1) {
    for (let k = 0; k < 48; k++) {
      let d = "";
      for (let j = 0; j <= 110; j++) {
        let x = j * 6 - 10,
          y =
            k * 5.7 +
            16 +
            Math.sin(j * 0.06 + k * 0.04 + id * 0.14) * 24 -
            83 * Math.exp(-Math.pow((x - k * 3 - 260) / 85, 2)) * Math.cos(k * 0.065 + 0.13 * j);
        d += (j ? "L" : "M") + x + " " + y.toFixed(1);
      }
      shapes += svgPath(d, 0.65 + 0.34 * Math.sin(k * 0.21), 1.6);
    }
  } else {
    for (let k = 0; k < 42; k++) {
      let x = k * 18 - 90;
      let v = (1 + Math.sin(0.21 * k)) * 0.5;
      shapes += svgPath("M" + x + " 310V" + (120 + 60 * v) + "l80 -80V-30", 0.45 + v * 0.52, 1.6);
      for (let m = 0; m < 3; m++) {
        let y = 200 + ((m * 53 + k * 87) % 110);
        shapes +=
          '<rect x="' +
          (x - 3) +
          '" y="' +
          y +
          '" width="6" height="6" stroke="none" fill="currentColor" opacity="' +
          v +
          '"/>';
      }
    }
  }
  return `<span aria-hidden="true" class="cover variant${variant} ${wide ? "wide" : ""}"><svg viewBox="0 0 640 300" fill="none" stroke="currentColor" preserveAspectRatio="xMidYMid slice">${shapes}</svg><span>J / ${num(id)}</span></span>`;
}

function photo(i, type = "") {
  return `<span aria-hidden="true" class="photo ${type} ${i === 0 ? "city" : i === 5 ? "river" : ""}" style="--xx:${(i % 2) * 100}%;--yy:${Math.floor(i / 2) * 50}%"></span>`;
}
function choose(i) {
  profile(+i);
  $("#choose").focus({ preventScroll: true });
}
function readEntry(i) {
  let d = $("#reading"),
    visible = Array.from(document.querySelectorAll("#list details")).map((el) => +el.dataset.i),
    pos = visible.indexOf(i);
  d.innerHTML = `<button class="circle" aria-label="Close" onclick="this.parentNode.close()">✕</button>${cover(i, true)}<div><small>${journal[i][0]}</small><h2>${journal[i][1]}</h2><p>${abstracts[i]}</p><button data-save="${i}" onclick="save(${i})"></button><small>${tr("Editorial summary", "Redaktionelle Zusammenfassung")} · ${notes[i]}</small><hr style="border:0;border-top:1px solid var(--stroke);margin:26px 0"><div class="flex"><button class="circle" aria-label="Previous" onclick="readEntry(${visible[(pos + visible.length - 1) % visible.length]})">←</button><small>${pos + 1} / ${visible.length}</small><button class="circle" aria-label="Next" onclick="readEntry(${visible[(pos + 1) % visible.length]})">→</button></div></div>`;
  selectionUI();
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  d.querySelector("button").focus({ preventScroll: true });
}
document.addEventListener("keydown", (e) => {
  if (e.target.matches("input,select,textarea") || e.metaKey || e.altKey || e.ctrlKey) return;
  let delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
  if (!delta) return;
  if ($("#reading").open) {
    $("#reading .flex").querySelectorAll("button")[delta > 0 ? 1 : 0].click();
    return;
  }
  if (!$("dialog[open]") && (page === "team" || e.target.closest("#profile"))) profile(selected + delta);
});

function home() {
  return `<section class="introBlock inverse"><div><div class="label">01 / ${names()[1]}</div><h2>${tr("What can a transfer<br><em>actually prove?</em>", "Was belegt eine<br><em>Überweisung?</em>")}</h2></div><div><small>47.3720° N / 8.5383° E</small><p>${tr("A transaction record connects two addresses. It tells you when funds moved and how much changed hands. Establishing who controlled an address takes a separate investigation.", "Ein Transaktionsbeleg verbindet zwei Adressen. Er zeigt Zeitpunkt und Betrag. Wer eine Adresse kontrolliert, erfordert eine eigene Untersuchung.")}</p><a href="#about" class="outline">${names()[1]} ↗</a></div>${photo(0)}</section>
 <section><div class="label">02 / ${names()[2]}</div><h2>${tr("Our core focus", "Schwerpunkte")}</h2><div class="columns">${descriptions()
   .map(
     ([x, y], i) =>
       `<a class="tile" href="#services-membership/${i}">${photo(i + 2)}<small>0${i + 1} ↗</small><h3>${x}</h3><p>${y}</p></a>`,
   )
   .join(
     "",
   )}</div><p>${tr("No custody or management of customer assets. Tracing cannot guarantee recovery.", "Keine Verwahrung oder Verwaltung von Kundengeldern. Keine Garantie für eine Rückholung.")}</p></section>
 ${lab()}<section class="inverse"><div class="label">03 / ${names()[4]}</div><br><div id="profile"></div><br><a href="#team">${tr("All profiles", "Alle Profile")} ↗</a></section>
 <section><div class="label">04 / Journal</div><h2>${tr("Latest perspectives", "Neue Perspektiven")}</h2><div class="columns">${journal
   .slice(0, 3)
   .map(
     ([m, t], i) =>
       `<a class="tile" href="#journal/${i}">${cover(i)}<small>${m}</small><h3>${t} ↗</h3></a>`,
   )
   .join(
     "",
   )}</div><div class="journalCta"><a class="outline" href="#journal">${tr("All entries", "Alle Einträge")} ↗</a><a href="#journal/brief">${tr("Build a research briefing", "Forschungsdossier erstellen")} →</a></div></section>`;
}
function foldSearch(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ß", "ss")
    .trim();
}
let directoryQuery = "",
  filters = { keyword: "", source: "", topic: "" };
function profile(i) {
  const prior = document.activeElement;
  const restore = prior.closest("#profile") ? prior.getAttribute("aria-label") : null;

  selected = (i + 32) % 32;
  let person = people[selected];

  const img = portrait(selected);
  if (!$("#profile .headshot")) {
    $("#profile").innerHTML = img + "<div></div>";
  } else {
    $("#profile .headshot").outerHTML = img;
  }
  $("#profile>div").innerHTML =
    `<div class="profileGrid"><div><small>${num(selected)} / 32 · ${tr("Fictional team", "Fiktives Team")}</small><h2>${person[0]}</h2></div><div><h3>${person[de + 1] === "—" ? tr("Role not specified", "Rolle nicht angegeben") : person[de + 1]}</h3><p>${focusText(selected)}</p><div class="flex"><button class="circle" aria-label="Previous" onclick="profile(selected-1)">←</button><button class="circle" aria-label="Next" onclick="profile(selected+1)">→</button><select id="choose" aria-label="Profile" onchange="choose(this.value)">${people.map((p, k) => `<option value="${k}" ${k === selected ? "selected" : ""}>${num(k)} · ${p[0]}</option>`).join("")}</select></div></div></div>`;
  if (restore) $('#profile [aria-label="' + restore + '"]')?.focus({ preventScroll: true });
  if (page === "team" && location.hash.startsWith("#team/") && location.hash !== "#team/" + selected)
    history.replaceState(null, "", "#team/" + selected);
  document
    .querySelectorAll(".roster button")
    .forEach((b) => b.classList.toggle("on", b.dataset.id == selected));
}
function roster() {
  directoryQuery = $("article input").value;
  let q = foldSearch(directoryQuery);
  $(".roster").innerHTML =
    people
      .map((p, i) =>
        foldSearch(p.join(" ") + " " + focusText(i)).includes(q)
          ? `<button data-id="${i}" onclick="profile(${i});$('#profile').scrollIntoView()" class="${i === selected ? "on" : ""}">${portrait(i, true)}<span class="person-name">${p[0]}<span>${p[de + 1] === "—" ? focusText(i) : p[de + 1]}</span></span></button>`
          : "",
      )
      .join("") || tr("No matches", "Keine Treffer");
}
const notes = [
  "ASP.NET · .NET Framework",
  "PQC · Cryptographic agility",
  "PQC · Migration planning",
  "PQC · Research",
  "AI · Defensive security",
  "CORNERSTONE · Public services",
  "AI · Critical infrastructure",
  "Oracle · Patch management",
  "Node2Shell · Security advisory",
  "Nefilim / Hive · Court decision",
  "GMO · Business continuity",
  "UNM Health · Healthcare",
  "AI · Research priorities",
  "SafePay · Ransomware",
  "PQC · TLS",
  "Simulation · Assurance",
  "Spyware · Civil society",
  "Privacy · Civil society",
  "AI · Model distillation",
  "SOC · Evaluation",
  "Gunra · Ransomware",
  "Zimbra · Phishing",
  "Routers · Network security",
];
const journalKey = "ssf.offline.journal.v2";
let localAvailable = true,
  saved = new Set(),
  onlySaved = false,
  monthKey = "",
  currentRows = [];
const months = [...new Set(journal.map(([m]) => m.slice(-10, -3)))].sort();
function loadSelection() {
  try {
    const titles = JSON.parse(localStorage.getItem(journalKey) || "[]");
    if (Array.isArray(titles))
      saved = new Set(titles.map((t) => journal.findIndex((row) => row[1] === t)).filter((i) => i >= 0));
  } catch {
    localAvailable = false;
  }
}
function persistSelection() {
  try {
    if (saved.size) localStorage.setItem(journalKey, JSON.stringify([...saved].map((i) => journal[i][1])));
    else localStorage.removeItem(journalKey);
    localAvailable = true;
  } catch {
    localAvailable = false;
  }
}
loadSelection();
function toggleOptions(btn) {
  const show = btn.closest(".search").classList.toggle("expanded");
  btn.setAttribute("aria-expanded", show);
  btn.textContent = tr("Filters", "Filter") + (show ? " −" : " ＋");
}
function libraryControls() {
  return `<div class="archiveTools">
 <div class="histogram"><div class="chartHead"><small>${tr("Entries by month", "Beiträge pro Monat")} · 2026</small><button onclick="chooseMonth('')" id="everyMonth">${tr("All months", "Alle Monate")}</button></div>
 <div class="months">${months
   .map((m, i) => {
     const text = new Date(m + "-01T00:00:00Z").toLocaleString(de ? "de-DE" : "en-GB", {
       month: "short",
       timeZone: "UTC",
     });
     return `<button onclick="chooseMonth(months[${i}])"><span></span><i></i>${text}</button>`;
   })
   .join("")}</div></div>
 <div class="briefActions">
 <small>${tr("Reading list", "Leseliste")}</small>
 <h3 id="briefCount"></h3>
 <div class="briefButtons"><button id="review" class="primary" onclick="openBrief()">${tr("Build briefing", "Dossier öffnen")} ↗</button><button class="outline" id="pick" onclick="collectRows()"></button></div>
 <div id="storageHint"></div></div></div>`;
}
function chooseMonth(key) {
  monthKey = key === monthKey ? "" : key;
  results();
}
function drawChart(rows) {
  const counts = months.map((m) => rows.filter((i) => journal[i][0].slice(-10, -3) === m).length);
  const max = Math.max(1, ...counts);
  $("#everyMonth").setAttribute("aria-pressed", !monthKey);
  document.querySelectorAll(".months button").forEach((btn, i) => {
    btn.setAttribute("aria-pressed", months[i] === monthKey);
    btn.querySelector("span").textContent = counts[i];
    btn.querySelector("i").style.height = Math.max(2, (counts[i] / max) * 77) + "px";
  });
}
function selectionUI() {
  $("#saved").textContent = saved.size;
  $("#briefCount").textContent = !saved.size
    ? tr("Create a briefing", "Dossier erstellen")
    : saved.size +
      " " +
      (saved.size === 1
        ? tr("entry selected", "Beitrag gewählt")
        : tr("entries selected", "Beiträge gewählt"));
  $("#review").disabled = !saved.size;
  const amount = currentRows.filter((i) => !saved.has(i)).length;
  $("#pick").disabled = !amount;
  $("#pick").textContent = amount
    ? tr("Add results", "Hinzufügen") + " +" + amount
    : currentRows.length
      ? tr("All added", "Alle hinzugefügt")
      : tr("No results", "Keine Treffer");
  $("#storageHint").textContent = localAvailable
    ? tr(
        "Saved in this browser. Reorder entries before printing.",
        "Im Browser gespeichert. Reihenfolge vor dem Druck ändern.",
      )
    : tr("Browser storage unavailable. Saved for this session only.", "Nur in dieser Sitzung verfügbar.");
  document.querySelectorAll("[data-save]").forEach((button) => {
    const on = saved.has(+button.dataset.save);
    button.setAttribute("aria-pressed", on);
    button.textContent = (on ? "★ " : "☆ ") + (on ? tr("Saved", "Gespeichert") : tr("Bookmark", "Merken"));
  });
}
function results() {
  const query = $("article input"),
    source = $("article select");
  filters = { keyword: query.value, source: source.value, topic: $("#topic").value };
  const q = foldSearch(query.value);
  $("#book").setAttribute("aria-pressed", String(onlySaved));
  $("#book").classList.toggle("on", onlySaved);
  const rows = journal
    .map((x, i) => i)
    .filter(
      (i) =>
        (!filters.topic ||
          filters.topic === ([1, 2, 3, 5, 12, 14, 15, 18, 19].includes(i) ? "research" : "assessment")) &&
        (!onlySaved || saved.has(i)) &&
        foldSearch(journal[i].join(" ") + " " + notes[i] + " " + abstracts[i]).includes(q) &&
        (!filters.source || journal[i][0].split(" · ")[0] === filters.source),
    );
  drawChart(rows);
  currentRows = rows.filter((i) => !monthKey || journal[i][0].slice(-10, -3) === monthKey);
  const noResults =
    onlySaved && !saved.size
      ? tr(
          "No bookmarks yet. Open an entry and select Bookmark.",
          "Noch keine Lesezeichen. Öffne einen Eintrag und wähle Merken.",
        )
      : tr("No entries match the current filters.", "Keine passenden Einträge.");
  const open = new Set([...document.querySelectorAll("#list details[open]")].map((e) => +e.dataset.i));
  $("#list").innerHTML =
    '<p role="status">' +
    currentRows.length +
    " / " +
    journal.length +
    "</p>" +
    (currentRows.length ? "" : '<p class="message">' + noResults + "</p>") +
    currentRows
      .map(
        (i) =>
          `<details data-i="${i}" ${open.has(i) || location.hash === "#journal/" + i ? "open" : ""}><summary><small>${journal[i][0]}</small>${journal[i][1]}</summary><p>${abstracts[i]}</p><small>${notes[i]}</small><br><br><button class="outline" onclick="readEntry(${i})">${tr("Reading view", "Leseansicht")} ↗</button><button data-save="${i}" onclick="save(${i})"></button></details>`,
      )
      .join("");
  selectionUI();
}
function save(i) {
  if (saved.has(i)) saved.delete(i);
  else saved.add(i);
  persistSelection();
  if (onlySaved) {
    if ($("#reading").open) $("#reading").close();
    results();
    $("#book").focus({ preventScroll: true });
  } else selectionUI();
}
function collectRows() {
  currentRows.forEach((i) => saved.add(i));
  persistSelection();
  selectionUI();
}
function changeOrder(index, step) {
  const list = [...saved];
  if (step === 0) list.splice(index, 1);
  else {
    const next = index + step;
    if (next < 0 || next >= list.length) return;
    [list[next], list[index]] = [list[index], list[next]];
  }
  saved = new Set(list);
  persistSelection();
  results();
  if (!saved.size) {
    $("#brief").close();
    ($("#pick").disabled ? $("#book") : $("#pick")).focus();
    return;
  }
  const y = $("#brief").scrollTop;
  openBrief();
  $("#brief").scrollTop = y;
  const item = document.querySelectorAll(".paperEntry")[Math.min(index + step, saved.size - 1)];
  const control =
    item.querySelector('[data-move="' + step + '"]:not(:disabled)') ||
    item.querySelector("button:not(:disabled)");
  control.focus({ preventScroll: true });
  control.scrollIntoView({ block: "nearest" });
}
function openBrief() {
  if (!saved.size) return;
  const d = $("#brief");
  const sources = new Set([...saved].map((i) => journal[i][0].split(" · ")[0]));
  const dates = [...saved].map((i) => journal[i][0].slice(-10)).sort();
  d.innerHTML = `<div class="briefTop"><button onclick="this.closest('dialog').close()">← ${tr("Journal", "Zurück")}</button><button class="primary" onclick="window.print()">${tr("Print / Save PDF", "Drucken / PDF")} ↗</button></div>
 <div class="paper"><small>Journal · ${tr("Offline design demo", "Offline-Designstudie")}</small>
 <h2 id="briefTitle">${tr("Research briefing", "Forschungsdossier")}</h2>
 <div class="facts"><span>${dates[0]}${dates.at(-1) !== dates[0] ? " – " + dates.at(-1) : ""}</span><span>${tr("Entries", "Beiträge")} · ${saved.size}</span><span>${tr("Sources", "Quellen")} · ${sources.size}</span></div>
 ${[...saved]
   .map(
     (
       i,
       k,
     ) => `<div class="paperEntry"><small>${num(k)} / ${journal[i][0]}</small><h3>${journal[i][1]}</h3><p>${abstracts[i]}</p>
 <div class="moves"><button data-move="-1" aria-label="${tr("Move up", "Nach oben")}" ${k === 0 ? "disabled" : ""} onclick="changeOrder(${k},-1)">↑</button><button data-move="1" aria-label="${tr("Move down", "Nach unten")}" ${k === saved.size - 1 ? "disabled" : ""} onclick="changeOrder(${k},1)">↓</button><button data-move="0" onclick="changeOrder(${k},0)">${tr("Remove", "Entfernen")}</button></div></div>`,
   )
   .join("")}
 <small>${tr("Editorial summaries · Publication dates as listed", "Redaktionelle Zusammenfassungen · Angegebene Veröffentlichungstermine")}</small></div>`;
  if (!d.open) {
    d.showModal();
    d.scrollTop = 0;
  }
}
const summaries = () =>
  tr(
    [
      [
        "The mission connects technical research with independent review of digital evidence.",
        "The stated goal is greater transparency and responsible handling of security questions.",
        "Record uncertainty and disclose conflicts of interest.",
        "Link findings to material that another reviewer can check.",
        "Limit access to sensitive records.",
        "Bring technical and professional reviewers together.",
        "Review methods as technologies change.",
      ],
      [
        ...descriptions().map((x) => x[1]),
        "Organise technical evidence into a timeline with sources, observations and limitations.",
        "Coordinate specialist review and record the next steps.",
      ],
      [
        "Compare methods for evaluating digital records.",
        "Reconstruct the sequence of digital events.",
        "Discuss governance and responsibility for security decisions.",
        "Review regulatory requirements with qualified specialists.",
        "Consider identity, privacy and appropriate data use.",
        "Assess continuity and resilience across systems.",
        "Share reproducible research between disciplines.",
      ],
    ],
    [
      [
        "Forschung mit unabhängiger Prüfung digitaler Belege verbinden.",
        "Mehr Transparenz und Verantwortung in Sicherheitsfragen.",
        "Unsicherheiten und Interessenkonflikte benennen.",
        "Befunde durch überprüfbare Quellen stützen.",
        "Zugang zu vertraulichen Unterlagen begrenzen.",
        "Fachleute für die gemeinsame Prüfung zusammenbringen.",
        "Methoden regelmäßig aktualisieren.",
      ],
      [
        ...descriptions().map((x) => x[1]),
        "Belege, Zeitachsen und Grenzen dokumentieren.",
        "Fachliche Prüfung und weitere Schritte koordinieren.",
      ],
      [
        "Methoden zur Prüfung digitaler Daten vergleichen.",
        "Ereignisabfolgen rekonstruieren.",
        "Verantwortung für Entscheidungen klären.",
        "Rechtliche Anforderungen prüfen.",
        "Identität und Datenschutz berücksichtigen.",
        "Widerstandsfähigkeit der Systeme bewerten.",
        "Forschung zwischen Fachgebieten austauschen.",
      ],
    ],
  );
function render() {
  stopReplay();
  let [id, n] = location.hash.slice(1).split("/");
  if (id === "journal" && n !== undefined && page !== "journal") {
    monthKey = "";
    onlySaved = false;
    filters = { keyword: "", source: "", topic: "" };
  }
  page = ids.includes(id) ? id : "home";
  let j = ids.indexOf(page),
    isHome = j === 0;
  $("nav").classList.remove("show");
  $("nav").innerHTML =
    [1, 2, 3, 4, 5, 6].map(link).join("") +
    '<button class="portalMenu" onclick="document.getElementById(&quot;portal&quot;).click()">Portal · Demo</button>';
  $(".skip span").textContent = tr("Explore below", "Weiterlesen");
  $("#menu").setAttribute("aria-expanded", "false");
  $("footer").innerHTML =
    `<div class="flex">${$(".brand").outerHTML.replace(/<small[^>]*>.*?<\/small>/, "")}${[1, 2, 3, 4, 5, 6].map(link).join("")}</div><div class="flex">${[7, 8, 9].map(link).join("")}<button onclick="$('#credits').showModal()">Credits</button></div><small>${tr("Independent design project · No affiliation with Swiss Security Foundation", "Unabhängige Designstudie · Keine Verbindung zur Swiss Security Foundation")}</small>`;
  $(".frame").style.height = isHome ? "" : "auto";
  $(".stage").style.cssText = isHome
    ? ""
    : "height:auto;min-height:0;overflow:visible;position:relative;z-index:2";
  $("#hero").hidden = !isHome;
  let title = names()[j],
    body = "";
  if (j === 4)
    body =
      '<div id="profile"></div><div class="flex search"><input aria-label="Search profiles" oninput="roster()" placeholder="' +
      tr("Search by name or role", "Name oder Rolle") +
      '"></div><div class="roster"></div>';
  if (j === 5)
    body = `${photo(5, "panorama")}<div class="flex search"><input aria-label="Search articles" placeholder="${tr("Search 23 entries", "23 Einträge durchsuchen")}" oninput="results()"><button id="options" aria-expanded="false" onclick="toggleOptions(this)">${tr("Filters", "Filter")} ＋</button><select aria-label="Source" onchange="results()"><option value="">${tr("All sources", "Alle Quellen")}</option>${[...new Set(journal.map((x) => x[0].split(" · ")[0]))].map((x) => "<option>" + x + "</option>").join("")}</select><select id="topic" aria-label="Topic" onchange="results()"><option value="">${tr("All topics", "Alle Themen")}</option><option value="research">${tr("Technical research", "Technische Forschung")}</option><option value="assessment">${tr("Security assessment", "Sicherheitsprüfung")}</option></select><button id="unfilter" onclick="monthKey='';onlySaved=false;$('#book').classList.remove('on');$('input').value=$('select').value=$('#topic').value='';results()">${tr("Reset", "Zurücksetzen")}</button><button id="book" aria-label="Bookmarks" onclick="onlySaved=!onlySaved;this.classList.toggle('on',onlySaved);results()">★ <span id="saved">${saved.size}</span></button></div>${libraryControls()}<div id="list"></div>`;
  if (j === 6)
    body = `${photo(0, "panorama")}<div class="split"><div><h3>Swiss Security Foundation</h3><p>${tr("Independent design and development study of Swiss Security Foundation. This portfolio is not an official service. All profiles, portraits and transaction scenarios are fictional.", "Unabhängige Designstudie zur Swiss Security Foundation. Kein offizieller Dienst. Alle Profile, Porträts und Transaktionen sind fiktiv.")}</p></div><div><h3>${tr("Explore the work", "Projekt entdecken")}</h3><p>${tr("Five interactive 3D scenes, a payment investigation and a searchable publication archive. No sign-in or transfer of funds.", "Fünf interaktive 3D-Szenen, eine Zahlungsprüfung und ein durchsuchbares Archiv. Keine Anmeldung oder Geldüberweisung.")}</p><a class="outline" href="https://github.com/fuckpolitics/swiss-security-foundation" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div>`;
  if (data[de][page]) {
    let [heading, ...rows] = data[de][page];
    title = heading;
    body = reader(j, rows, n);
    if (j === 2) {
      body +=
        '<div class="serviceNav"><a href="#home/lab">' +
        tr("Try the evidence check", "Belegprüfung starten") +
        ' ↗</a><a href="#working-groups">' +
        names()[3] +
        " →</a></div>";
    }
    if (j === 7)
      body =
        "<p>" +
        tr(
          "The prototype stores only your reading list in this browser. Remove all entries from the list to clear it.",
          "Der Prototyp speichert nur die Leseliste in diesem Browser. Entferne alle Einträge, um sie zu löschen.",
        ) +
        "</p>" +
        body;
  }
  $("main").innerHTML = isHome
    ? home()
    : `<article><a href="#home" class="label">← ${names()[0]}</a><h2>${title}</h2>${body}</article>`;
  if (j === 4 && /^\d+$/.test(n) && +n < 32) selected = +n;
  if (isHome || j === 4) profile(selected);
  if (j === 4) {
    $("article input").value = directoryQuery;
    roster();
  }
  if (j === 5) {
    $("article input").value = filters.keyword;
    $("article select").value = filters.source;
    $("#topic").value = filters.topic;
    results();
  }
  prepPage();
  if (isHome) {
    size();
    setScene(scene);
    start();
  }
  document.title = (isHome ? "" : title + " — ") + "Swiss Security Foundation · " + tr("Design concept", "Designkonzept");
  const targetHash = location.hash;
  requestAnimationFrame(() => {
    if (targetHash === location.hash && (location.hash.slice(1).split("/")[0] || "home") === page)
      focusItem();
  });
}
let sourceIndex = 2;
let selectedEntry = -1;
let replayTimer = null;
let resumeReview = false;
const chf = value => "CHF " + value.toLocaleString(de ? "de-CH" : "en-US");
const activityStatus = entry => entry.posted ? tr("Posted", "Gebucht") : tr("Pending", "Vorgemerkt");
const caseState = () => reconcileCase(caseFile.activity[selectedEntry]);

function sourceRecords() {
  const { payment, supplier, notice, activity } = caseFile;
  const docs = [
    { ...payment, title: tr("Payment receipt", "Zahlungsbeleg"),
      party: tr("Buyer", "Käufer"), kind: tr("Debited", "Belastet"),
      note: tr("The debit confirms how much left the buyer’s account. It does not show how much reached the supplier.",
        "Die Belastung belegt den Abgang beim Käufer. Sie zeigt noch keinen Eingang beim Lieferanten.") },
    { ...supplier, title: tr("Supplier statement", "Lieferantenauszug"),
      party: tr("Supplier", "Lieferant"), kind: tr("Credited", "Gutgeschrieben"),
      note: tr(`The payment reference matches. The supplier received ${chf(payment.amount - supplier.amount)} less than the buyer paid.`,
        `Die Zahlungsreferenz stimmt überein. Beim Lieferanten kamen ${chf(payment.amount - supplier.amount)} weniger an.`) },
    { ...notice, title: tr("Refund notice", "Erstattungsbeleg"),
      party: tr("Processor", "Zahlungsdienst"), kind: tr("Initiated", "Veranlasst"),
      note: tr(`The processor initiated a refund. Look for ${notice.id} on the buyer’s account to check whether it arrived.`,
        `Der Zahlungsdienst hat die Erstattung veranlasst. Prüfe im Konto des Käufers, ob ${notice.id} gebucht wurde.`) },
  ];
  if (caseState().returned) docs.push({
    ...activity[selectedEntry], title: tr("Bank credit", "Gutschrift"),
    party: tr("Buyer", "Käufer"), kind: tr("Posted", "Gebucht"),
    note: tr(`The buyer’s bank posted the refund. The net debit now matches the supplier’s credit of ${chf(supplier.amount)}.`,
      `Die Erstattung wurde gebucht. Die Nettobelastung entspricht der Gutschrift von ${chf(supplier.amount)} beim Lieferanten.`),
  });
  return docs;
}

function stopReplay(resume = false) {
  clearInterval(replayTimer);
  replayTimer = null;
  resumeReview = resume;
  if ($("#replay")) $("#replay").textContent = resume
    ? tr("▷ Resume", "▷ Weiter") : tr("▷ Replay", "▷ Abspielen");
}
function replay() {
  if (replayTimer !== null) return stopReplay(true);
  if (!resumeReview) sourceIndex = 0;
  resumeReview = false;
  paintLab();
  $("#replay").textContent = tr("Ⅱ Pause", "Ⅱ Pause");
  replayTimer = setInterval(() => {
    if (document.hidden || !$("#case")) return stopReplay();
    sourceIndex++;
    paintLab();
    if (sourceIndex === sourceRecords().length - 1) stopReplay();
  }, 4800);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden && replayTimer !== null) stopReplay(true);
});
function reviewSource(index) {
  stopReplay();
  sourceIndex = index;
  paintLab();
}
function reviewCredit(index) {
  stopReplay();
  selectedEntry = index;
  sourceIndex = caseState().returned ? 3 : 2;
  paintLab();
  if (index >= 0) $("#caseResult").scrollIntoView({ block: "nearest" });
}
function resetCase() {
  reviewCredit(-1);
  $("#case .sourcePick[aria-pressed=true]").focus({ preventScroll: true });
  $("#case").scrollIntoView();
}

function trailGraphic() {
  // Ribbons are proportional to the supplier credit and the disputed remainder.
  const share = caseFile.supplier.amount / caseFile.payment.amount;
  const split = 70 + 160 * share;
  return `<svg class="ribbons" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="paidBand"><stop stop-color="var(--gold)" stop-opacity=".12"/><stop offset="1" stop-color="var(--gold)" stop-opacity=".68"/></linearGradient>
      <linearGradient id="gapBand"><stop stop-color="var(--gold)" stop-opacity=".12"/><stop offset="1" stop-color="var(--refund)" stop-opacity=".55"/></linearGradient>
    </defs>
    <path d="M0 70 C200 70 200 15 400 15 v${160*share} C200 ${15+160*share} 200 ${split} 0 ${split}Z" fill="url(#paidBand)"/>
    <path d="M0 ${split} C200 ${split} 200 ${265-160*(1-share)} 400 ${265-160*(1-share)} V265 C200 265 200 230 0 230Z" fill="url(#gapBand)"/>
    ${Array.from({length: 24}, (_, i) => {
      const t = (i + 0.5) / 24;
      const start = 70 + t * 160;
      const end = t < share ? 15 + t * 160 : 265 - (1-t) * 160;
      return `<path class="thread" d="M0 ${start} C200 ${start} 200 ${end} 400 ${end}" stroke="var(--${t < share ? 'gold' : 'refund'})"/>`;
    }).join("")}
    <path stroke="var(--gold)" stroke-width="8" d="M0 70V230 M400 15v${160*share}"/>
    <path stroke="var(--refund)" stroke-width="8" d="M400 265v-${160*(1-share)}"/>
  </svg>`;
}

function lab() {
  const { payment, supplier, activity } = caseFile;
  const { gap } = caseState();
  const picks = tr(["Payment", "Supplier", "Refund", "Credit"],["Zahlung","Eingang","Erstattung","Buchung"]);
  return `<section class="lab" id="case" aria-labelledby="caseTitle">
    <div class="label">${tr("Case study · Simulated records", "Fallstudie · Simulierte Belege")}</div>
    <div class="labTitle"><h2 id="caseTitle" tabindex="-1">${tr("Where did the <em>funds go?</em>", "Wohin ging <em>das Geld?</em>")}</h2>
      <p>${tr(`A buyer paid ${chf(payment.amount)}. The supplier received ${chf(supplier.amount)}. Did the buyer get the difference back? Check the records below.`,
        `Der Käufer zahlte ${chf(payment.amount)}. Beim Lieferanten kamen ${chf(supplier.amount)} an. Wurde die Differenz erstattet? Prüfe die Belege.`)}</p></div>
    <div class="caseDesk">
      <div class="caseTrack">
        <div class="deskLine"><small>${tr("Payment trail", "Zahlungsweg")} · CHF</small><button id="replay" onclick="replay()">${tr("▷ Replay", "▷ Abspielen")}</button></div>
        <div class="transferMap">
          ${trailGraphic()}
          <button onclick="reviewSource(0)" class="routeStart"><span>${tr("Buyer paid", "Gezahlt")}</span><b>${chf(payment.amount).slice(4)}</b><small>100%</small></button>
          <button onclick="reviewSource(1)" class="routePaid"><span>${tr("Supplier", "Lieferant")}</span><b>${chf(supplier.amount).slice(4)}</b><small>${100 * supplier.amount / payment.amount}%</small></button>
          <button onclick="reviewSource(caseState().returned ? 3 : 2)" class="routeGap"><span></span><b>${chf(gap).slice(4)}</b><small>${100 * gap / payment.amount}%</small></button>
        </div>
        <div class="sourceList" role="group" aria-label="${tr('Source records','Belege')}">
          ${picks.map((name,i)=>`<button class="sourcePick" onclick="reviewSource(${i})"><small>0${i+1}</small>${name}</button>`).join("")}
        </div>
      </div>
      <div class="casePaper" aria-live="polite" aria-atomic="true"></div>
    </div>
    <div class="caseReview">
      <div><small>${tr("Buyer’s account · 14 May · UTC", "Käuferkonto · 14. Mai · UTC")}</small>
        <h3>${tr(`Which entry confirms the ${chf(gap)} refund?`, `Welche Zeile belegt die Erstattung von ${chf(gap)}?`)}</h3>
        <p>${tr("Select one entry. Compare its reference, amount and booking status with the refund notice.", "Wähle einen Eintrag. Vergleiche Referenz, Betrag und Buchungsstatus mit dem Erstattungsbeleg.")}</p>
      </div>
      <div class="bankRows">${activity.map((row,i) => `<button onclick="reviewCredit(${i})"><time>${row.time}</time><b>${row.id}</b><span>${activityStatus(row)}</span><strong>+ ${chf(row.amount)}</strong><i aria-hidden="true"></i></button>`).join("")}</div>
    </div>
    <div id="caseResult" role="status" aria-atomic="true"></div>
    <div class="caseActions">
      <button onclick="report()" class="outline">${tr("Save case notes", "Bericht speichern")} ↓</button>
      <button onclick="resetCase()" id="resetCase">↺ ${tr("Start over","Neu starten")}</button>
    </div>
  </section>`;
}
function caseFinding() {
  const { result, net, gap } = caseState();
  const entry = caseFile.activity[selectedEntry];
  const {id} = caseFile.notice;
  if (result === "reference") return [
    tr("Same amount, different reference", "Gleicher Betrag, andere Referenz"),
    tr(`This credit belongs to ${entry.id}. The refund notice lists ${id}. A matching amount alone cannot link the two records.`,
       `Die Gutschrift gehört zu ${entry.id}. Auf dem Erstattungsbeleg steht ${id}. Der Betrag allein reicht als Nachweis nicht aus.`)
  ];
  if (result === "pending") return [
    tr("Right reference, still pending", "Richtige Referenz, noch vorgemerkt"),
    tr(`At ${entry.time}, the bank had recorded ${id} as pending. Look for its posted status. Two updates to one refund do not mean two credits.`,
       `Um ${entry.time} war ${id} nur vorgemerkt. Suche die endgültige Buchung. Zwei Statusmeldungen sind keine zwei Gutschriften.`)
  ];
  if (result === "matched") return [
    tr(`Refund confirmed · ${chf(gap)}`, `Erstattung bestätigt · ${chf(gap)}`),
    tr(`At ${entry.time} UTC the bank posted ${id}. The buyer’s net payment was ${chf(net)}, exactly what the supplier received. Count the pending and posted entries only once.`,
      `Um ${entry.time} UTC wurde ${id} gebucht. Der Käufer zahlte netto ${chf(net)}, genau den Eingang beim Lieferanten. Vormerkung und Buchung zählen zusammen nur einmal.`)
  ];
  return [tr("Refund unconfirmed", "Erstattung unbestätigt"),
    tr(`The notice alone cannot prove that the buyer received ${chf(gap)}.`, `Der Beleg allein beweist keinen Eingang von ${chf(gap)} beim Käufer.`)];
}
function paintLab() {
  const { returned } = caseState();
  const docs = sourceRecords();
  const doc = docs[sourceIndex];
  const root = $("#case");
  root.classList.toggle("settled", Boolean(returned));
  $(".routeGap span").textContent = returned ? tr("Refunded","Erstattet") : tr("Unverified","Ungeklärt");
  root.querySelectorAll(".sourcePick").forEach((el,i) => {
    el.hidden = i >= docs.length;
    el.setAttribute("aria-pressed", i === sourceIndex);
    el.setAttribute("aria-controls", "sourceReceipt");
  });
  root.querySelectorAll(".transferMap button").forEach((el,i) =>
    el.setAttribute("aria-pressed", i === Math.min(2,sourceIndex)));
  $(".casePaper").innerHTML = `<div id="sourceReceipt">
    <div class="deskLine"><small>${tr("Record","Beleg")} 0${sourceIndex+1}</small><small>${tr("14 May","14. Mai")} · ${doc.time} UTC</small></div>
    <h3>${doc.title}</h3><div class="docAmount">${chf(doc.amount)}</div>
    <dl><dt>${tr("Source","Quelle")}</dt><dd>${doc.party}</dd>
      <dt>Status</dt><dd>${doc.kind}</dd>
      <dt>${tr("Payment","Zahlung")}</dt><dd>${caseFile.payment.id}</dd>
      ${sourceIndex >= 2 ? `<dt>${tr("Refund","Erstattung")}</dt><dd><mark>${doc.id}</mark></dd>` : ""}</dl>
    <p>${doc.note}</p></div>`;
  root.querySelectorAll(".bankRows button").forEach((el,i) => {
    el.setAttribute("aria-pressed", selectedEntry === i);
    el.querySelector("i").textContent = selectedEntry === i ? (returned ? "✓" : "×") : "";
  });
  const [title, detail] = caseFinding();
  $("#caseResult").innerHTML = selectedEntry < 0 ? "" : `<strong>${title}</strong><p>${detail}</p>`;
  $("#resetCase").hidden = selectedEntry < 0 && sourceIndex === 2;
}
function report() {
  const { gap, unresolved, returned } = caseState();
  const notes = [
    tr("Payment review · Simulated records · 14 May · UTC", "Zahlungsprüfung · Simulierte Belege · 14. Mai · UTC"),
    "",
    ...sourceRecords().map(d => [d.time, d.title, d.kind, chf(d.amount), d.id, d.parent].filter(Boolean).join("  ")),
    "",
    tr("Buyer’s account · Status history", "Käuferkonto · Statusverlauf"),
    ...caseFile.activity.map((d,i) => [i === selectedEntry ? "→" : " ", d.time, d.id, chf(d.amount), activityStatus(d)].join("  ")),
    "",
    tr("Difference","Differenz") + "  " + chf(gap),
    tr("Verified refund","Belegte Erstattung") + "  " + chf(returned),
    tr("Still to verify","Noch zu prüfen") + "  " + chf(unresolved),
    ...caseFinding(),
    "",
    tr("Review checklist", "Checkliste"),
    tr("1. Match the payment reference on the debit and the supplier credit.", "1. Zahlungsreferenz bei Belastung und Eingang abgleichen."),
    tr("2. Link the refund notice to the original payment and compare the amount.", "2. Erstattungsbeleg der Zahlung zuordnen und Betrag vergleichen."),
    tr("3. Verify that the bank posted the matching refund. Count each refund once.", "3. Buchung der Erstattung prüfen. Jede Erstattung nur einmal zählen."),
  ];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([notes.join("\n")], { type: "text/plain;charset=utf-8" }));
  a.download = "case-PAY-8041.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function findContent() {
  const box = $("#finder"),
    query = $("#query"),
    out = $("#matches");
  query.value = "";
  query.placeholder = tr("Search the site", "Website durchsuchen");
  const index = [
    [tr("Research briefing", "Forschungsdossier"), "Journal · PDF", "journal/brief"],
    ...ids.map((x, i) => [names()[i], tr("Page", "Seite"), x]),
    [tr("Where did the funds go? · Refund review", "Wohin ging das Geld? · Erstattung"), "Demo", "home/lab"],
    ...people.map((p, i) => [p[0], p[de + 1], "team/" + i]),
    ...journal.map(([m, t], i) => [t, "Journal · " + m.split(" · ").pop(), "journal/" + i]),
    ...Object.entries(data[de]).flatMap(([key, rows]) =>
      rows.slice(1).map((t, i) => [t, rows[0], key + "/" + i]),
    ),
  ];
  const fold = foldSearch;
  const refresh = () => {
    let q = fold(query.value);
    const items = index.filter(([name, group, key]) => {
      const [type, n] = key.split("/");
      let extra = "";
      if (type === "journal" && /^\d+$/.test(n)) extra = notes[n] + " " + abstracts[n];
      if (type === "team" && /^\d+$/.test(n)) extra = focusText(+n);
      return fold(name + " " + group + " " + extra).includes(q);
    });
    out.replaceChildren();
    items.forEach(([name, group, key]) => {
      let a = document.createElement("a"),
        caption = document.createElement("small");
      caption.textContent = group;
      a.append(name, caption);
      a.href = "#" + key;
      a.onclick = () => {
        if (key.startsWith("journal/")) {
          monthKey = "";
          filters = { keyword: "", source: "", topic: "" };
          onlySaved = false;
        }
        if (key.startsWith("team/")) directoryQuery = "";
        box.close();
        if (location.hash === "#" + key) {
          render();
          scrollTo(0, 0);
        }
      };
      out.append(a);
    });
    if (!items.length) out.textContent = tr("No matches", "Keine Treffer");
    out.scrollTop = 0;
  };
  query.oninput = refresh;
  refresh();
  box.showModal();
  query.focus();
}
document.querySelectorAll("dialog").forEach((d) =>
  d.addEventListener("click", (event) => {
    if (event.target !== d) return;
    const { left, right, top, bottom } = d.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)
      d.close();
  }),
);
$("#finder").onkeydown = (e) => {
  let links = [...document.querySelectorAll("#matches a")],
    i = links.indexOf(document.activeElement);
  if (e.key === "Enter" && i < 0 && e.target === $("#query")) {
    e.preventDefault();
    links[0]?.click();
  }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    (links[i + (e.key === "ArrowDown" ? 1 : -1)] || $("#query")).focus();
  }
};
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !$("dialog[open]")) {
    e.preventDefault();
    findContent();
  }
});
function showCase() {
  if (!$("#case")) return;
  $("#case").scrollIntoView();
  $("#caseTitle")?.focus({ preventScroll: true });
}
function prepPage() {
  if (page === "home") paintLab();
  if (page === "journal")
    $("#book").title = tr("Show bookmarked entries", "Gespeicherte Einträge anzeigen");
  $("nav a.on")?.setAttribute("aria-current", "page");
  $("#find").setAttribute("aria-label", tr("Search site", "Website durchsuchen"));
  $("#theme").setAttribute("aria-pressed", document.body.classList.contains("light"));
  $("#find").title = tr("Search", "Suche") + " · ⌘ K";
  document
    .querySelectorAll(".demo")
    .forEach((x) => (x.textContent = tr("Design concept", "Designkonzept")));
  if (page === "home") return;
  $("article>h2").setAttribute("tabindex", "-1");
}
function frontView(i) {
  if (!reduce.matches) {
    $(".copy").animate(
      [
        { opacity: 0.3, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ],
      { duration: 380, easing: "ease-out", composite: "add" },
    );
  }
  document.querySelectorAll(".tabs button").forEach((el, k) => {
    el.setAttribute("aria-pressed", i === k);
    el.setAttribute(
      "aria-label",
      tr(
        ["Foundation", "Asset intelligence", "Tracing", "Risk", "Evidence"],
        ["Stiftung", "Analyse", "Spuren", "Risiko", "Belege"],
      )[k],
    );
  });
}

$("#lang").onclick = () => {
  de = 1 - de;
  document.documentElement.lang = de ? "de" : "en";
  $("#lang").textContent = de ? "EN" : "DE";
  render();
};
$("#theme").onclick = () =>
  $("#theme").setAttribute("aria-pressed", document.body.classList.toggle("light"));
$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("show"));
$("nav").onclick = () => $("nav").classList.remove("show");
$("#portal").onclick = () => {
  $("#blocked p").textContent = tr(
    "The client portal is currently unavailable in this demo.",
    "Das Kundenportal ist in dieser Demo derzeit nicht verfügbar.",
  );
  $("#blocked").showModal();
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("nav").classList.contains("show")) {
    $("#menu").focus();
    $("nav").classList.remove("show");
    $("#menu").setAttribute("aria-expanded", "false");
  }
});
function updateReturnButton() {
  const box = $("#case")?.getBoundingClientRect();
  const overlaps = box && box.top < innerHeight - 16 && box.bottom > innerHeight - 72;
  $(".return").style.display = scrollY > innerHeight * 0.75 && !overlaps ? "block" : "none";
}
addEventListener("resize", updateReturnButton);
addEventListener("resize", size);
document.addEventListener("visibilitychange", start);
addEventListener(
  "scroll",
  () => {
    updateReturnButton();
    if (page === "home") start();
  },
  { passive: true },
);
addEventListener("hashchange", () => {
  document.querySelectorAll("dialog[open]").forEach((x) => x.close());
  scene = 0;
  render();
  scrollTo(0, 0);
  $("article>h2")?.focus({ preventScroll: true });
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) {
    $("nav").classList.remove("show");
    $("#menu").setAttribute("aria-expanded", "false");
  }
});
render();
// Limit swipe gestures to the image. Keep horizontal gestures away from browser edges.
let touchOrigin = null;
document.addEventListener(
  "touchstart",
  (e) => {
    const target = e.target.closest("#profile .headshot,#reading .cover");
    const t = e.touches[0];
    touchOrigin =
      target && e.touches.length === 1 && t.clientX > 24 && t.clientX < innerWidth - 24
        ? { target, x: t.clientX, y: t.clientY }
        : null;
  },
  { passive: true },
);
document.addEventListener("touchcancel", () => (touchOrigin = null), { passive: true });
document.addEventListener(
  "touchend",
  (e) => {
    const from = touchOrigin;
    touchOrigin = null;
    if (!from || !from.target.isConnected || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - from.x,
      dy = e.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) < 54 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    if (from.target.closest("#reading"))
      $("#reading .flex").querySelectorAll("button")[dx < 0 ? 1 : 0].click();
    else profile(selected + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);
