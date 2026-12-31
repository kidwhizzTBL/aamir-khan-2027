/* The library: all technologies, setup steps, products and sources in words. */
(function () {
  "use strict";

  const SEC = window.SEC || {};
  const evidence = SEC.evidence || {};
  const frame = SEC.frame || {};
  const evidenceCaps = Array.isArray(evidence.capabilities) ? evidence.capabilities : [];
  const suppliedCaps = Array.isArray(SEC.caps) ? SEC.caps : [];
  const fullById = new Map(suppliedCaps.map(function (cap) {
    return [String(cap.id), cap];
  }));
  const evidenceById = new Map(evidenceCaps.map(function (cap) {
    return [String(cap.id), cap];
  }));
  const caps = evidenceCaps.length
    ? evidenceCaps.map(function (item) {
        return Object.assign({}, item, fullById.get(String(item.id)) || {});
      })
    : suppliedCaps.slice();

  suppliedCaps.forEach(function (cap) {
    if (!caps.some(function (item) { return item.id === cap.id; })) caps.push(cap);
  });

  const capById = new Map(caps.map(function (cap) {
    return [String(cap.id), cap];
  }));

  const domains = [
    ["govern", "Governance and people"],
    ["identity", "Identity and access"],
    ["devices", "Devices and email"],
    ["network", "Networks and access"],
    ["apps", "Applications and cloud"],
    ["data", "Data and recovery"],
    ["operations", "Security operations"]
  ];

  const functions = ["Govern", "Identify", "Protect", "Detect", "Respond", "Recover"];
  const views = [
    ["caps", "Technologies"],
    ["strategy", "Strategy"],
    ["architecture", "Architecture"],
    ["vendors", "Suppliers"],
    ["platforms", "Compare"],
    ["run", "Daily run"],
    ["roadmap", "Roadmap"],
    ["sources", "Sources"]
  ];
  const allowedViews = new Set(views.map(function (v) { return v[0]; }).concat("cap"));

  const labels = {
    id: "Identifier",
    name: "Name",
    domain: "Domain",
    plain: "In plain words",
    stops: "What it stops",
    what: "How it works",
    parts: "Parts",
    place: "Placement and exchanges",
    links: "Connected capabilities",
    setup: "Setup",
    step: "Step",
    do: "Action",
    done: "Completion evidence",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    quarterly: "Quarterly",
    owner: "Accountable owner",
    team: "Delivery team",
    teams: "Teams",
    kpis: "Measures and starting targets",
    target: "Starting target",
    why: "Why it matters",
    pitfalls: "Pitfalls",
    csf: "NIST CSF functions",
    wave: "Starting wave",
    vendors: "Vendor mappings",
    product: "Product",
    m: "Module or feature",
    j: "Generic part",
    fit: "When to choose it",
    watch: "Limits and traps",
    docs: "Official documentation",
    promise: "The promise",
    threats: "Threat paths",
    how: "How it starts",
    path: "Attack path",
    stage: "Stage",
    caps: "Capabilities",
    cap: "Capability",
    principles: "Design principles",
    means: "What it means",
    soWhat: "What to do",
    objectives: "Security objectives",
    measure: "Measure",
    crownJewels: "Crown jewels",
    example: "Example",
    protect: "Protection",
    maturity: "Maturity by NIST function",
    fn: "NIST function",
    question: "Assessment question",
    levels: "Maturity levels",
    fix: "First repair",
    governance: "Decision forums",
    forum: "Forum",
    chair: "Chair",
    rhythm: "Rhythm",
    decides: "Decisions",
    policies: "Policies",
    says: "Policy requirement",
    decisions: "Choices to make",
    q: "Question",
    options: "Options",
    advice: "Recommended approach",
    idea: "Design idea",
    planes: "Architecture planes, bottom to top",
    job: "Job",
    holds: "What it holds",
    zones: "Trust zones",
    rule: "Rule",
    flows: "End-to-end flows",
    steps: "Steps",
    at: "At this point",
    does: "Action",
    logs: "Log sources and retention",
    source: "Source",
    keep: "Keep",
    rules: "Design rules",
    model: "Operating model",
    size: "How to size the team",
    calendar: "Operating calendar",
    hour: "Each hour",
    day: "Day",
    week: "Each week",
    month: "Each month",
    quarter: "Each quarter",
    year: "Each year",
    task: "Task",
    output: "Evidence produced",
    severity: "Incident severity",
    level: "Level",
    respond: "Response starting target",
    who: "Who responds",
    incident: "Incident response steps",
    playbooks: "First-hour playbooks",
    first: "First-hour actions",
    raci: "Responsibilities",
    activity: "Activity",
    R: "Responsible",
    A: "Accountable",
    C: "Consulted",
    I: "Informed",
    formula: "Calculation",
    audience: "Audience",
    sourcing: "Sourcing decisions",
    service: "Service",
    buy: "Buy",
    waves: "Delivery waves",
    n: "Wave number",
    months: "Months",
    goal: "Goal",
    actions: "Delivery actions",
    proof: "Completion evidence",
    exit: "Exit tests",
    needs: "Dependencies",
    first30: "The first 30 days",
    risks: "Delivery risks",
    risk: "Risk",
    answer: "Response",
    budget: "Build the investment case",
    covers: "Mapped coverage",
    gaps: "Gaps",
    good: "Strengths",
    choose: "Choose this approach when",
    market: "Market",
    edition: "Edition",
    kind: "Evidence type",
    note: "Placement note",
    placement: "Placement",
    asOf: "Data as of",
    frameworks: "Frameworks",
    sources: "Sources"
  };

  let root = document.getElementById("library-root");
  if (!root) {
    root = document.createElement("div");
    root.id = "library-root";
    document.body.appendChild(root);
  }

  function node(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text !== undefined && text !== null) result.textContent = String(text);
    return result;
  }

  function add(parent) {
    Array.prototype.slice.call(arguments, 1).forEach(function append(child) {
      if (child === undefined || child === null || child === false) return;
      if (Array.isArray(child)) {
        child.forEach(append);
      } else if (child instanceof Node) {
        parent.appendChild(child);
      } else {
        parent.appendChild(document.createTextNode(String(child)));
      }
    });
    return parent;
  }

  function array(value) {
    if (Array.isArray(value)) return value;
    return value === undefined || value === null || value === "" ? [] : [value];
  }

  function label(key) {
    return labels[key] || String(key)
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/[_-]+/g, " ")
      .replace(/^./, function (letter) { return letter.toUpperCase(); });
  }

  function text(value) {
    if (value === undefined || value === null) return "";
    if (Array.isArray(value)) return value.map(text).join(", ");
    if (typeof value === "object") {
      return Object.keys(value).map(function (key) {
        return label(key) + ": " + text(value[key]);
      }).join("; ");
    }
    return String(value);
  }

  function button(title, action, className) {
    const result = node("button", className, title);
    result.type = "button";
    result.addEventListener("click", action);
    return result;
  }

  function paragraph(value, className) {
    return node("p", className, text(value));
  }

  function routeHash(view, id) {
    return "#lib/" + encodeURIComponent(view) +
      (id === undefined || id === null || id === "" ? "" : "/" + encodeURIComponent(String(id)));
  }

  function viewLink(title, view, id, className) {
    const result = node("a", className, title);
    result.href = routeHash(view, id);
    result.dataset.lib = view + (id === undefined || id === null || id === "" ? "" : "/" + id);
    return result;
  }

  function capLink(id, className) {
    const cap = capById.get(String(id));
    return viewLink(cap ? cap.name : String(id), "cap", id, className);
  }

  function capLinks(ids) {
    const result = node("div", "lib-cap-links");
    array(ids).forEach(function (id) { add(result, capLink(id)); });
    if (!result.childNodes.length) add(result, paragraph("No capability mapping supplied.", "lib-muted"));
    return result;
  }

  function safeURL(value) {
    try {
      const url = new URL(String(value));
      return /^(https?:)$/.test(url.protocol) ? url.href : null;
    } catch (error) {
      return null;
    }
  }

  function externalLink(url, title) {
    const href = safeURL(url);
    if (!href) return node("span", "lib-muted", title || String(url));
    const result = node("a", "", title || String(url));
    result.href = href;
    result.target = "_blank";
    result.rel = "noopener noreferrer";
    return result;
  }

  function sourceLinks(urls, descriptive) {
    const list = node("ul", descriptive ? "lib-docs" : "lib-source-list");
    array(urls).forEach(function (entry, index) {
      const object = entry && typeof entry === "object";
      const url = object ? entry.url : entry;
      let title = object && entry.title ? entry.title : String(url || "");
      if (descriptive && !(object && entry.title)) {
        try {
          title = "Documentation " + (index + 1) + " · " + new URL(String(url)).hostname;
        } catch (error) {
          title = "Documentation " + (index + 1);
        }
      }
      add(list, add(node("li"), externalLink(url, title)));
    });
    if (!list.childNodes.length) {
      add(list, node("li", "lib-muted", descriptive
        ? "No readable public page was found. Confirm each step in the product documentation."
        : "No link supplied."));
    }
    return list;
  }

  function listOf(values, ordered) {
    const list = node(ordered ? "ol" : "ul");
    array(values).forEach(function (value) {
      add(list, add(node("li"), typeof value === "object"
        ? renderValue(value, "", 3)
        : paragraph(value)));
    });
    return list;
  }

  function fieldList(entries) {
    const list = node("dl", "lib-fields");
    entries.forEach(function (entry) {
      if (entry[1] === undefined || entry[1] === null) return;
      const row = node("div", "lib-field");
      const value = node("dd");
      add(value, entry[1] instanceof Node ? entry[1] : paragraph(entry[1]));
      add(row, node("dt", "", entry[0]), value);
      add(list, row);
    });
    return list;
  }

  function table(headers, rows, className, captionText) {
    const box = node("div", "lib-table-box");
    box.tabIndex = 0;
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", captionText || "Scrollable table");
    const result = node("table", className);
    if (captionText) add(result, node("caption", "", captionText));
    const head = node("thead");
    const headRow = node("tr");
    headers.forEach(function (title) {
      const cell = node("th", "", title);
      cell.scope = "col";
      add(headRow, cell);
    });
    add(head, headRow);
    const body = node("tbody");
    rows.forEach(function (values) {
      if (values instanceof Node) {
        add(body, values);
        return;
      }
      const row = node("tr");
      values.forEach(function (value, index) {
        const cell = node(index === 0 ? "th" : "td");
        if (index === 0) cell.scope = "row";
        add(cell, value instanceof Node ? value : text(value));
        add(row, cell);
      });
      add(body, row);
    });
    add(result, head, body);
    add(box, result);
    return box;
  }

  const dialog = node("dialog", "lib");
  dialog.setAttribute("aria-label", "Security library");
  dialog.setAttribute("aria-modal", "true");
  dialog.tabIndex = -1;

  const header = node("header", "lib-header");
  const headerInner = node("div", "lib-header-inner");
  const toolbar = node("div", "lib-toolbar");
  const brand = node("div", "lib-brand", "The security library");
  add(brand, node("span", "", "24 technologies"));
  const searchForm = node("form", "lib-search-form");
  searchForm.setAttribute("role", "search");
  const searchLabel = node("label", "lib-sr", "Search capabilities, vendors, products and setup");
  searchLabel.htmlFor = "lib-search";
  const search = node("input");
  search.id = "lib-search";
  search.type = "search";
  search.placeholder = "Search technologies, suppliers and steps";
  search.autocomplete = "off";
  search.spellcheck = false;
  search.setAttribute("aria-controls", "lib-main");
  const clearSearch = button("Clear", function () {
    clearTimeout(searchTimer);
    search.value = "";
    clearSearch.hidden = true;
    renderRoute(false);
    search.focus();
  });
  clearSearch.hidden = true;
  add(searchForm, searchLabel, search, clearSearch);
  const closeButton = button("Close", function () { closeLibrary(); }, "lib-close");
  closeButton.setAttribute("aria-label", "Close the library");
  add(toolbar, brand, searchForm, closeButton);

  const tabs = node("nav", "lib-tabs");
  tabs.setAttribute("aria-label", "Library views");
  const tabLinks = new Map();
  views.forEach(function (view) {
    const link = viewLink(view[1], view[0]);
    tabLinks.set(view[0], link);
    add(tabs, link);
  });
  add(headerInner, toolbar, tabs);
  add(header, headerInner);
  const scroller = node("div", "lib-scroll");
  const main = node("main", "lib-main");
  main.id = "lib-main";
  main.tabIndex = -1;
  add(scroller, main);
  const live = node("div", "lib-sr");
  live.setAttribute("role", "status");
  live.setAttribute("aria-live", "polite");
  live.setAttribute("aria-atomic", "true");
  add(dialog, header, scroller, live);
  add(root, dialog);

  let isOpen = false;
  let route = { view: "caps", id: "" };
  let returnFocus = null;
  let returnHash = "";
  let scrollState = null;
  let inertState = [];
  let searchTimer = 0;
  let uniqueId = 0;
  let fallback = false;
  const filters = { domain: "", wave: "", csf: "", vendor: "" };

  function nextId(prefix) {
    uniqueId += 1;
    return "lib-" + prefix + "-" + uniqueId;
  }

  function announce(message) {
    live.textContent = message;
  }

  function evidenceFor(cap) {
    return evidenceById.get(String(cap.id)) || cap;
  }

  function vendorsFor(cap) {
    const detailed = array(cap.vendors);
    return detailed.length ? detailed : array(evidenceFor(cap).vendors);
  }

  function waveFor(cap) {
    if (cap.wave !== undefined) return cap.wave;
    const waves = array(frame.roadmap && frame.roadmap.waves);
    const wave = waves.find(function (item) {
      return array(item.caps).includes(cap.id);
    });
    return wave ? wave.n : "";
  }

  function planeFor(cap) {
    return array(frame.architecture && frame.architecture.planes).find(function (plane) {
      return array(plane.caps).includes(cap.id);
    });
  }

  function domainName(id) {
    const entry = domains.find(function (domain) { return domain[0] === id; });
    return entry ? entry[1] : label(id || "Unspecified");
  }

  function pageHead(title, lead, kicker) {
    const result = node("header", "lib-page-head");
    if (kicker) add(result, paragraph(kicker, "lib-kicker"));
    const heading = node("h1", "", title);
    heading.id = "lib-view-title";
    add(result, heading);
    if (lead) add(result, paragraph(lead, "lib-lead"));
    const actions = node("div", "lib-actions");
    add(actions, button("Print this view", function () {
      clearTimeout(searchTimer);
      if (search.value.trim()) renderSearch();
      window.print();
    }));
    add(result, actions);
    add(main, result);
    return result;
  }

  function addFooter() {
    const footer = node("footer", "lib-footer");
    add(footer, paragraph("by Aamir Khan · AMK v0.1"));
    if (evidence.asOf) add(footer, paragraph("Data as of " + evidence.asOf + "."));
    add(footer, viewLink("Sources, and what they do not say", "sources"));
    add(main, footer);
  }

  function focusElement(element) {
    try {
      element.focus({ preventScroll: true });
    } catch (error) {
      element.focus();
    }
  }

  function jumpTo(element) {
    if (!element) return;
    const heading = element.querySelector("h2, h3, h4, h5, h6") || element;
    if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
    focusElement(heading);
    element.scrollIntoView({ block: "start", behavior: "auto" });
  }

  function sectionMenu(titles) {
    const nav = node("nav", "lib-toc");
    nav.setAttribute("aria-label", "In this view");
    const sections = titles.map(function (title) {
      const section = node("section", "lib-section");
      section.id = nextId("section");
      const heading = node("h2", "", title);
      heading.id = nextId("heading");
      section.setAttribute("aria-labelledby", heading.id);
      add(section, heading);
      const control = button(title, function () { jumpTo(section); });
      control.setAttribute("aria-controls", section.id);
      add(nav, control);
      return section;
    });
    if (sections.length) add(main, nav);
    return sections;
  }

  function empty(parent, message) {
    add(parent, paragraph(message || "No reference data supplied for this part.", "lib-empty"));
  }

  /*
   * Frame rendering keeps each field visible.
   * Capability references become internal links, and repeated objects become
   * labelled rows rather than JSON or nested cards.
   */
  const recordTableKeys = new Set([
    "path", "decisions", "governance", "policies", "zones", "steps", "logs",
    "hour", "day", "week", "month", "quarter", "year", "severity", "incident",
    "raci", "kpis", "sourcing", "first30", "risks"
  ]);

  function visibleKey(key) {
    return !["id", "n"].includes(key) && !key.startsWith("_");
  }

  function recordTable(records, key, depth) {
    const keys = Array.from(new Set(records.flatMap(function (record) {
      return Object.keys(record).filter(visibleKey);
    })));
    const headers = keys.map(function (field) {
      if (field === "keep" && key === "logs") return "Retention starting target";
      if (field === "day" && key === "first30") return "Days";
      if (field === "respond") return "Response starting target";
      return label(field);
    });
    return table(headers, records.map(function (record) {
      return keys.map(function (field) {
        return renderValue(record[field], field, depth + 1);
      });
    }), "lib-record-table", label(key));
  }

  function renderValue(value, key, depth) {
    depth = depth || 2;

    if (key === "caps" || key === "links" || key === "gaps") return capLinks(value);
    if (key === "cap" && typeof value === "string") return capLinks([value]);
    if (key === "docs" || key === "sources") return sourceLinks(value, key === "docs");

    if (value === null || value === undefined) {
      return paragraph("Not supplied.", "lib-muted");
    }

    if (key === "covers" && typeof value === "object" && !Array.isArray(value)) {
      return table(
        ["Capability", "Mapped product"],
        Object.keys(value).map(function (id) { return [capLink(id), value[id]]; }),
        "",
        "Product mappings"
      );
    }

    if (Array.isArray(value)) {
      const holder = node("div");
      if (!value.length) {
        add(holder, paragraph("None listed.", "lib-muted"));
        return holder;
      }
      if (["threats", "flows", "playbooks"].includes(key)) {
        value.forEach(function (item, index) {
          const details = node("details", "lib-details");
          details.open = index === 0;
          add(details, node("summary", "", item.name || label(key) + " " + (index + 1)));
          add(details, renderObject(item, depth + 1, ["name"]));
          add(holder, details);
        });
        return holder;
      }
      if (recordTableKeys.has(key) && value.every(function (item) {
        return item && typeof item === "object" && !Array.isArray(item);
      })) {
        return recordTable(value, key, depth);
      }
      if (key === "levels") {
        value.forEach(function (level, index) {
          const item = node("div", "lib-item");
          add(item, node("h" + Math.min(depth + 1, 6), "", "Level " + index), paragraph(level));
          add(holder, item);
        });
        return holder;
      }

      const allSimple = value.every(function (item) {
        return item === null || typeof item !== "object";
      });

      if (allSimple) {
        const ordered = ["first", "steps", "setup"].includes(key);
        return listOf(value, ordered);
      }

      value.forEach(function (item, index) {
        if (!item || typeof item !== "object" || Array.isArray(item)) {
          add(holder, renderValue(item, "", depth + 1));
          return;
        }
        const itemNode = node("article", "lib-item");
        const identityKeys = [
          "name", "stage", "fn", "forum", "level", "step",
          "activity", "service", "source", "at", "risk", "q", "day", "task"
        ];
        const titleKey = identityKeys.find(function (candidate) {
          return item[candidate] !== undefined &&
            item[candidate] !== null &&
            typeof item[candidate] !== "object";
        });
        let title = titleKey ? text(item[titleKey]) : label(key || "Item") + " " + (index + 1);
        if (titleKey === "day") title = "Days " + title;
        if (key === "waves" && item.n !== undefined) title = "Wave " + item.n + ": " + title;
        if (key === "planes") title = (index + 1) + ". " + title;
        if (key === "path" || key === "steps" || key === "incident") {
          title = (index + 1) + ". " + title;
        }
        add(itemNode, node("h" + Math.min(depth + 1, 6), "", title));
        add(itemNode, renderObject(item, depth + 1, titleKey ? [titleKey] : []));
        add(holder, itemNode);
      });
      return holder;
    }

    if (typeof value === "object") return renderObject(value, depth, []);
    if (safeURL(value)) return add(node("p"), externalLink(value));
    if (key === "kind") return paragraph(evidenceType(value));
    return paragraph(value);
  }

  function renderObject(object, depth, exclude) {
    const entries = Object.keys(object).filter(function (key) {
      return visibleKey(key) && !exclude.includes(key);
    }).map(function (key) {
      let fieldLabel = label(key);
      if (key === "keep" && Object.prototype.hasOwnProperty.call(object, "source")) {
        fieldLabel = "Retention starting target";
      }
      if (key === "day" && typeof object[key] === "object") fieldLabel = "Each day";
      return [fieldLabel, renderValue(object[key], key, depth + 1)];
    });
    return fieldList(entries);
  }

  function evidenceType(kind) {
    if (kind === "mq") return "Magic Quadrant";
    if (kind === "guide") return "Market Guide";
    if (kind === "none") return "None: no Magic Quadrant found";
    return text(kind) || "Not supplied";
  }

  function architectureDiagram() {
    const box = node("section", "lib-diagram-section");
    const heading = node("h2", "", "The whole defence on one page");
    const wrap = node("div", "lib-diagram-box");
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", "Scrollable whole-defence diagram");
    const ns = "http://www.w3.org/2000/svg";
    function svgNode(tag, attributes, content) {
      const element = document.createElementNS(ns, tag);
      Object.keys(attributes || {}).forEach(function (key) {
        element.setAttribute(key, attributes[key]);
      });
      if (content !== undefined) element.textContent = content;
      return element;
    }
    const svg = svgNode("svg", { viewBox: "0 0 1240 920", class: "lib-diagram" });
    const titleId = nextId("diagram-title");
    const descId = nextId("diagram-desc");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-labelledby", titleId);
    svg.setAttribute("aria-describedby", descId);
    add(svg,
      svgNode("title", { id: titleId }, "The whole defence on one page"),
      svgNode("desc", { id: descId },
        "Callers pass entry controls and an access decision before reaching workloads and information. " +
        "Governance spans the system. Amber log paths feed security operations and the asset base. " +
        "Dashed coral containment paths return from incident response to endpoint, sign-in and firewall controls. " +
        "Each capability box opens its reference.")
    );
    const defs = svgNode("defs");
    const markerIds = {};
    [["access", "#5cf0dc"], ["logs", "#ffb454"], ["contain", "#ff7f6b"]].forEach(function (entry) {
      const id = nextId("arrow-" + entry[0]);
      markerIds[entry[0]] = id;
      const marker = svgNode("marker", {
        id: id, viewBox: "0 0 10 10", refX: "9", refY: "5",
        markerWidth: "7", markerHeight: "7", orient: "auto"
      });
      add(marker, svgNode("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: entry[1] }));
      add(defs, marker);
    });
    add(svg, defs);
    const backgrounds = svgNode("g");
    const arrows = svgNode("g", { fill: "none", "stroke-width": "1.5" });
    const foreground = svgNode("g");
    add(svg, backgrounds, arrows, foreground);

    function rect(parent, x, y, width, height, className) {
      add(parent, svgNode("rect", {
        x: x, y: y, width: width, height: height, rx: 10, class: className
      }));
    }
    function words(x, y, lines, className) {
      const textNode = svgNode("text", { x: x, y: y, class: className || "" });
      array(lines).forEach(function (line, index) {
        add(textNode, svgNode("tspan", { x: x, dy: index ? 22 : 0 }, line));
      });
      add(foreground, textNode);
    }
    function path(d, kind) {
      const colours = { access: "#5cf0dc", logs: "#ffb454", contain: "#ff7f6b" };
      const attributes = {
        d: d, stroke: colours[kind], "marker-end": "url(#" + markerIds[kind] + ")"
      };
      if (kind === "contain") attributes["stroke-dasharray"] = "6 5";
      add(arrows, svgNode("path", attributes));
    }
    const shortNames = {
      grc: "Governance and risk", tprm: "Supplier risk", human: "People", ai: "AI governance",
      iam: "Sign-in", iga: "Access lifecycle", pam: "Privileged access", keys: "Keys and secrets",
      asset: "Assets and patching", epp: "Endpoint", email: "Email", cps: "OT and devices",
      firewall: "Firewalls and zones", sse: "Web and private access", ndr: "Network detection",
      waap: "Web app and API", appsec: "Secure software", cloud: "Cloud security",
      data: "Data protection", backup: "Backup and recovery", exposure: "Exposure",
      siem: "Monitoring", intel: "Threat intelligence", ir: "Incident response"
    };
    function capability(id, x, y, width, height) {
      height = height || 34;
      const link = svgNode("a", {
        href: routeHash("cap", id), "data-lib": "cap/" + id, tabindex: "0",
        class: "lib-diagram-cap", "aria-label": shortNames[id] + ": open capability"
      });
      rect(link, x, y, width, height, "lib-diagram-control");
      add(link, svgNode("text", { x: x + 10, y: y + height / 2 + 6 }, shortNames[id]));
      add(foreground, link);
    }
    rect(backgrounds, 20, 20, 1200, 120, "lib-diagram-panel");
    words(36, 48, "Governance across every path", "lib-diagram-heading");
    ["grc", "tprm", "human", "ai"].forEach(function (id, index) {
      capability(id, 40 + index * 290, 76, 270, 42);
    });

    words(20, 172, "Callers", "lib-diagram-heading");
    words(210, 172, "Entry controls", "lib-diagram-heading");
    words(710, 172, "Workloads", "lib-diagram-heading");
    words(1010, 172, "Information", "lib-diagram-heading");
    rect(backgrounds, 480, 190, 190, 510, "lib-diagram-panel");
    words(495, 222, "Access decision", "lib-diagram-heading");
    capability("iam", 492, 340, 166);
    capability("iga", 492, 400, 166);
    capability("keys", 492, 460, 166);

    [
      [230, ["Staff and", "devices"]],
      [330, ["Administrators"]],
      [430, ["Customers"]],
      [530, ["Suppliers"]],
      [640, ["Sites and", "machines"]]
    ].forEach(function (row) {
      rect(backgrounds, 20, row[0] - 30, 165, 66, "lib-diagram-panel");
      words(30, row[0] - (row[1].length > 1 ? 4 : -5), row[1]);
      path("M185 " + row[0] + " H210", "access");
      path("M440 " + row[0] + " H480", "access");
      path("M670 " + row[0] + " H710", "access");
    });
    capability("email", 210, 190, 230, 28);
    capability("sse", 210, 224, 230, 28);
    capability("epp", 210, 258, 230, 28);
    capability("pam", 210, 313, 230);
    capability("waap", 210, 413, 230);
    rect(backgrounds, 210, 503, 230, 60, "lib-diagram-panel");
    words(220, 528, ["Supplier route via", "web and private access"]);
    capability("cps", 210, 602, 230);
    capability("firewall", 210, 654, 230);
    path("M465 118 V238 H440", "access");
    path("M210 530 H198 V238 H210", "access");

    [
      [200, 80, ["SaaS applications"]],
      [302, 78, ["Data centre and", "private applications"]],
      [400, 168, ["Cloud workloads"]],
      [602, 86, ["Operational technology"]]
    ].forEach(function (workload) {
      rect(backgrounds, 710, workload[0], 265, workload[1], "lib-diagram-panel");
      words(725, workload[0] + 30, workload[2]);
    });
    capability("cloud", 725, 447, 235);
    capability("appsec", 725, 494, 235);
    rect(backgrounds, 1010, 190, 210, 510, "lib-diagram-panel");
    capability("data", 1020, 350, 190, 42);
    capability("backup", 1020, 440, 190, 42);
    path("M975 240 H1010", "access");
    path("M975 640 H1010", "access");
    [275, 375, 563, 683].forEach(function (y) {
      path("M975 " + y + " H990 V740", "logs");
    });
    path("M1205 700 V724 H990 V740", "logs");

    rect(backgrounds, 20, 740, 1200, 100, "lib-diagram-panel");
    words(36, 766, "Security operations", "lib-diagram-heading");
    ["exposure", "siem", "intel", "ndr", "ir"].forEach(function (id, index) {
      capability(id, 40 + index * 235, 785, 215, 38);
    });
    capability("asset", 40, 854, 260, 34);
    const baseNote = svgNode("text", { x: 320, y: 877 }, "The base for every control");
    baseNote.style.fontSize = "14px";
    add(foreground, baseNote);
    path("M1087 823 V845 H496 V716 H450 V272 H440", "contain");
    path("M1087 823 V845 H500 V722 H470 V357 H492", "contain");
    path("M1087 823 V845 H504 V728 H460 V671 H440", "contain");
    path("M40 904 H80", "access");
    words(90, 910, "Access");
    path("M260 904 H300", "logs");
    words(310, 910, "Logs");
    path("M470 904 H510", "contain");
    words(520, 910, "Containment");
    add(wrap, svg);
    add(box, heading, wrap);
    return box;
  }

  function roadmapChart() {
    const waves = array(frame.roadmap && frame.roadmap.waves);
    const section = node("section", "lib-roadmap-chart");
    add(section, node("h2", "", "Set up, then run and improve"));
    const headers = ["Capability"].concat(waves.map(function (wave) {
      return "Wave " + wave.n + " · Months " + wave.months;
    }));
    const rows = [];
    waves.forEach(function (wave, startIndex) {
      const group = node("tr", "lib-wave-group");
      const heading = node("th", "", "Wave " + wave.n + ": " + wave.name);
      heading.colSpan = headers.length;
      add(group, heading);
      rows.push(group);
      array(wave.caps).forEach(function (id) {
        rows.push([capLink(id)].concat(waves.map(function (_, column) {
          if (column < startIndex) return node("span", "lib-muted", "Not started");
          return node("span", column === startIndex ? "lib-wave-start" : "lib-wave-run",
            column === startIndex ? "Set up" : "Run and improve");
        })));
      });
    });
    add(section, table(headers, rows, "lib-roadmap-table", "Capability delivery by starting wave"));
    return section;
  }

  function renderFrameView(key, title, introduction) {
    pageHead(title, introduction, "Organisation-wide reference");
    const object = frame[key];
    if (!object || typeof object !== "object") {
      empty(main);
      return;
    }
    if (key === "architecture") add(main, architectureDiagram());
    if (key === "roadmap") add(main, roadmapChart());
    const keys = Object.keys(object).filter(visibleKey);
    const sections = sectionMenu(keys.map(label));
    keys.forEach(function (field, index) {
      const content = renderValue(object[field], field, 2);
      if (!recordTableKeys.has(field) &&
          !["calendar", "flows", "waves", "threats", "playbooks"].includes(field)) {
        content.classList.add("lib-reading");
      }
      add(sections[index], content);
      add(main, sections[index]);
    });
  }

  function picture(id) {
    const e = node("i", "lpic");
    e.setAttribute("aria-hidden", "true");
    const n = window.GUIDE && window.GUIDE.ICON[id];
    if (n) e.style.backgroundImage = "url(ic/" + n + ".webp)";
    return e;
  }

  function renderCaps() {
    pageHead(
      "All 24 technologies, in detail",
      "Find the owner, the setup steps, the daily tasks and three products for each one.",
      caps.length + " technologies · " + caps.reduce(function (sum, cap) {
        return sum + vendorsFor(cap).length;
      }, 0) + " products"
    );

    const filterForm = node("form", "lib-filters");
    filterForm.setAttribute("aria-label", "Filter capabilities");
    filterForm.addEventListener("submit", function (event) { event.preventDefault(); });
    const selectElements = {};

    function selectFilter(key, title, options) {
      const wrap = node("label", "lib-filter", title);
      const select = node("select");
      select.name = key;
      add(select, node("option", "", key === "csf" ? "All CSF functions" : "All " + title.toLowerCase()));
      select.firstChild.value = "";
      options.forEach(function (option) {
        const entry = node("option", "", option[1]);
        entry.value = String(option[0]);
        add(select, entry);
      });
      select.value = filters[key];
      select.addEventListener("change", function () {
        filters[key] = select.value;
        updateResults();
      });
      selectElements[key] = select;
      add(wrap, select);
      add(filterForm, wrap);
    }

    const vendorNames = Array.from(new Set(caps.flatMap(function (cap) {
      return vendorsFor(cap).map(function (vendor) { return vendor.name; });
    }))).filter(Boolean).sort(function (a, b) { return a.localeCompare(b); });

    selectFilter("domain", "Domains", domains);
    selectFilter("wave", "Waves", [1, 2, 3, 4].map(function (wave) {
      return [wave, "Wave " + wave];
    }));
    selectFilter("csf", "CSF functions", functions.map(function (fn) { return [fn, fn]; }));
    selectFilter("vendor", "Vendors", vendorNames.map(function (name) { return [name, name]; }));

    add(filterForm, button("Reset filters", function () {
      Object.keys(filters).forEach(function (key) {
        filters[key] = "";
        selectElements[key].value = "";
      });
      updateResults();
    }));

    const count = paragraph("", "lib-meta");
    count.setAttribute("role", "status");
    const results = node("div");
    add(main, filterForm, count, results);

    function updateResults() {
      const matching = caps.filter(function (cap) {
        return (!filters.domain || cap.domain === filters.domain) &&
          (!filters.wave || String(waveFor(cap)) === filters.wave) &&
          (!filters.csf || array(cap.csf).includes(filters.csf)) &&
          (!filters.vendor || vendorsFor(cap).some(function (vendor) {
            return vendor.name === filters.vendor;
          }));
      });
      count.textContent = matching.length + " of " + caps.length + " technologies shown.";
      results.replaceChildren();
      if (!matching.length) {
        empty(results, "No capabilities match these filters. Reset a filter to widen the list.");
        return;
      }

      const presentDomains = domains.slice();
      matching.forEach(function (cap) {
        if (!presentDomains.some(function (domain) { return domain[0] === cap.domain; })) {
          presentDomains.push([cap.domain, domainName(cap.domain)]);
        }
      });

      presentDomains.forEach(function (domain) {
        const items = matching.filter(function (cap) { return cap.domain === domain[0]; });
        if (!items.length) return;
        const section = node("section", "lib-domain");
        add(section, node("h2", "", domain[1]));
        items.forEach(function (cap) {
          const row = node("article", "lib-cap-row");
          const left = node("div");
          add(left, picture(cap.id), add(node("h3"), capLink(cap.id)));
          const details = [];
          if (waveFor(cap) !== "") details.push("Wave " + waveFor(cap));
          if (array(cap.csf).length) details.push(array(cap.csf).join(", "));
          add(left, paragraph(details.join(" · "), "lib-meta"));
          const right = node("div");
          if (cap.plain) add(right, paragraph(cap.plain));
          if (cap.stops) {
            add(right, add(node("p", "lib-muted"), node("strong", "", "Why: "), cap.stops));
          }
          add(right, paragraph(vendorsFor(cap).map(function (vendor) {
            return vendor.name;
          }).join(" · "), "lib-meta"));
          add(row, left, right);
          add(section, row);
        });
        add(results, section);
      });
    }

    updateResults();
  }

  function renderSetup(steps) {
    const list = node("ol", "lib-steps");
    array(steps).forEach(function (step) {
      const item = node("li");
      if (step && typeof step === "object") {
        if (step.step) add(item, node("h3", "", step.step));
        if (step.do) add(item, paragraph(step.do));
        if (step.done) {
          add(item, add(node("p", "lib-proof"), node("strong", "", "Proof: "), step.done));
        }
        Object.keys(step).filter(function (key) {
          return !["step", "do", "done"].includes(key);
        }).forEach(function (key) {
          add(item, fieldList([[label(key), renderValue(step[key], key, 3)]]));
        });
      } else {
        add(item, paragraph(step));
      }
      add(list, item);
    });
    return list;
  }

  function renderCapability(id) {
    const cap = capById.get(String(id));
    if (!cap) {
      pageHead("Capability unavailable", "The supplied data does not contain this capability.");
      add(main, viewLink("Open all capabilities", "caps", "", "lib-action-link"));
      return;
    }

    const ev = evidenceFor(cap);
    const head = pageHead(cap.name, cap.plain, domainName(cap.domain));
    const h1 = main.querySelector("h1"); if (h1) h1.prepend(picture(cap.id));
    if (cap.stops) {
      const note = node("div", "lib-note");
      add(note, add(node("p"), node("strong", "", "Why you need it. "), cap.stops));
      add(head, note);
    }

    const sections = sectionMenu([
      "How it works", "Where it sits", "Setup", "Daily run", "Vendor mapping"
    ]);
    const works = sections[0];
    if (cap.what) add(works, paragraph(cap.what));
    if (cap.parts) add(works, node("h3", "", "The parts"), listOf(cap.parts));

    const placement = sections[1];
    const plane = planeFor(cap);
    const wave = array(frame.roadmap && frame.roadmap.waves).find(function (item) {
      return String(item.n) === String(waveFor(cap));
    });
    if (cap.place) add(placement, paragraph(cap.place));
    add(placement, fieldList([
      ["Architecture plane", plane
        ? viewLink(plane.name, "architecture", "", "lib-action-link")
        : paragraph("No plane mapping supplied.", "lib-muted")],
      ["Roadmap wave", wave
        ? viewLink("Wave " + wave.n + ": " + wave.name + " · Months " + wave.months,
          "roadmap", "", "lib-action-link")
        : waveFor(cap) !== "" ? "Wave " + waveFor(cap) : "No wave mapping supplied."],
      ["NIST CSF functions", array(cap.csf).join(", ") || "No function mapping supplied."],
      ["Connected capabilities", capLinks(cap.links)]
    ]));

    const setup = sections[2];
    add(setup, paragraph("Use this order for all products. Keep the proof of each step.", "lib-muted"));
    if (array(cap.setup).length) add(setup, renderSetup(cap.setup));
    else empty(setup, "No generic setup supplied.");

    const run = sections[3];
    add(run, fieldList([
      ["Accountable owner", cap.owner || "Not supplied."],
      ["Delivery team", text(cap.team) || "Not supplied."]
    ]));
    ["daily", "weekly", "monthly", "quarterly"].forEach(function (cadence) {
      const group = node("section", "lib-subgroup lib-reading");
      add(group, node("h3", "", label(cadence)));
      const tasks = cap.run && cap.run[cadence];
      if (array(tasks).length) add(group, listOf(tasks));
      else empty(group, "No tasks supplied.");
      add(run, group);
    });

    add(run, node("h3", "", "Measures and starting targets"));
    if (array(cap.kpis).length) {
      add(run, table(
        ["Measure", "Starting target", "Why it matters"],
        array(cap.kpis).map(function (kpi) { return [kpi.name, kpi.target, kpi.why]; }),
        "lib-kpi-table",
        "Recommended starting targets for this capability"
      ));
    } else {
      empty(run, "No measures supplied.");
    }
    add(run, node("h3", "", "Pitfalls"), listOf(cap.pitfalls));

    const mapping = sections[4];
    add(mapping, fieldList([
      ["Gartner market", ev.market || "Not supplied."],
      ["Edition", ev.edition || "Not supplied."],
      ["Evidence type", evidenceType(ev.kind)],
      ["Placement note", ev.note || "No placement note supplied."]
    ]));
    if (evidence.rule) add(mapping, add(node("div", "lib-note"), paragraph(evidence.rule)));
    add(mapping, paragraph(
      "A product mapping describes a role. Confirm scope, licences, integration and operating evidence before purchase.",
      "lib-muted"
    ));

    add(mapping, paragraph(
      "“In vendor docs” means the step was checked against the vendor’s own page; “General practice” means it is guidance to confirm in the product documentation.",
      "lib-muted"
    ));
    const grid = node("div", "lib-vendor-grid");
    vendorsFor(cap).forEach(function (vendor, vendorIndex) {
      const vendorEvidence = array(ev.vendors).find(function (item) {
        return item.name === vendor.name;
      }) || array(ev.vendors)[vendorIndex] || {};
      const column = node("article", "lib-vendor");
      add(column,
        node("h3", "", vendor.name),
        paragraph(vendor.product, "lib-product"),
        paragraph(vendor.placement || vendorEvidence.placement || "Placement not supplied.", "lib-meta")
      );

      add(column, node("h4", "", "Module to generic part"));
      if (array(vendor.parts).length) {
        add(column, table(
          ["Module or feature", "Generic part"],
          array(vendor.parts).map(function (part) { return [part.m, part.j]; }),
          "lib-module-table",
          vendor.name + " product components"
        ));
      } else {
        empty(column, "No module mapping supplied.");
      }

      add(column, node("h4", "", "Product setup"));
      if (array(vendor.setup).length) {
        const steps = node("ol", "lib-steps");
        array(vendor.setup).forEach(function (step) {
          const structured = step && typeof step === "object";
          const checked = structured && step.s === true;
          const content = paragraph(structured ? step.t : step);
          add(content, " ", node("span",
            "lib-step-mark " + (checked ? "lib-good" : "lib-muted"),
            checked ? "In vendor docs" : "General practice"));
          add(steps, add(node("li"), content));
        });
        add(column, steps);
      } else {
        empty(column, "No product setup supplied.");
      }

      add(column, node("h4", "", "When to choose it"), paragraph(vendor.fit || "Not supplied."));
      add(column, node("h4", "", "Limits and traps"),
        paragraph(vendor.watch || "Not supplied.", "lib-warning"));
      add(column, node("h4", "", "Official documentation"), sourceLinks(vendor.docs, true));
      add(grid, column);
    });
    add(mapping, grid);
    if (array(ev.sources).length) {
      add(mapping, node("h3", "", "Placement sources"), sourceLinks(ev.sources));
    }

    sections.forEach(function (section) { add(main, section); });

    const index = caps.findIndex(function (item) { return item.id === cap.id; });
    const navigation = node("nav", "lib-prev-next");
    navigation.setAttribute("aria-label", "Adjacent capabilities");

    if (index > 0) {
      const previous = caps[index - 1];
      const link = viewLink("", "cap", previous.id, "lib-action-link");
      add(link, add(node("div"), node("span", "", "Previous capability"), previous.name));
      add(navigation, link);
    }
    if (index < caps.length - 1) {
      const next = caps[index + 1];
      const link = viewLink("", "cap", next.id, "lib-action-link");
      add(link, add(node("div"), node("span", "", "Next capability"), next.name));
      add(navigation, link);
    }
    add(main, navigation);
  }

  function marketRecords() {
    return evidenceCaps.length ? evidenceCaps : caps;
  }

  function vendorIndex() {
    const index = new Map();
    marketRecords().forEach(function (cap) {
      array(cap.vendors).forEach(function (vendor) {
        if (!vendor.name) return;
        if (!index.has(vendor.name)) index.set(vendor.name, []);
        index.get(vendor.name).push({
          cap: cap,
          vendor: vendor
        });
      });
    });
    return index;
  }

  function renderVendors(selectedVendor) {
    pageHead(
      "Read the market evidence",
      "Compare the evidence type and edition before you compare the products.",
      marketRecords().length + " capability markets"
    );
    if (evidence.rule) add(main, add(node("div", "lib-note"), paragraph(evidence.rule)));
    const sections = sectionMenu(["All markets", "Index by vendor"]);
    const index = vendorIndex();
    const targets = new Map();
    let selectedTarget = null;

    Array.from(index.keys()).sort(function (a, b) {
      return a.localeCompare(b);
    }).forEach(function (name) {
      const section = node("section", "lib-vendor-entry");
      section.id = nextId("vendor");
      targets.set(name, section);
      if (name === selectedVendor) selectedTarget = section;
      add(section, node("h3", "", name));
      index.get(name).forEach(function (entry) {
        const row = node("div", "lib-item");
        add(row, add(node("h4"), capLink(entry.cap.id)));
        add(row, paragraph(entry.vendor.product));
        if (entry.vendor.placement) add(row, paragraph(entry.vendor.placement, "lib-meta"));
        add(section, row);
      });
      add(sections[1], section);
    });

    const rows = marketRecords().map(function (cap) {
      const market = node("div");
      add(market, add(node("p"), capLink(cap.id)));
      add(market, paragraph(cap.market || "No market supplied.", "lib-meta"));
      if (cap.note) add(market, paragraph(cap.note, "lib-meta"));
      const edition = node("div");
      add(edition, paragraph(cap.edition || "Not supplied."), paragraph(evidenceType(cap.kind), "lib-meta"));
      const vendorCells = [0, 1, 2].map(function (number) {
        const vendor = array(cap.vendors)[number];
        if (!vendor) return "No mapping supplied.";
        const cell = node("div");
        const jump = button(vendor.name, function () { jumpTo(targets.get(vendor.name)); });
        add(cell, jump, paragraph(vendor.product), paragraph(vendor.placement || "", "lib-meta"));
        return cell;
      });
      return [market, edition].concat(vendorCells);
    });

    add(sections[0], table(
      ["Capability and market", "Edition and evidence type", "Vendor 1", "Vendor 2", "Vendor 3"],
      rows,
      "lib-market-table",
      "Vendor order follows the supplied evidence. It does not express a rank."
    ));
    sections.forEach(function (section) { add(main, section); });
    return selectedTarget;
  }

  function platformCoverage(platform, id) {
    const partial = platform.partial || {};
    if (Object.prototype.hasOwnProperty.call(partial, id)) {
      return { state: "Partial", product: partial[id].product, limit: partial[id].limit };
    }
    const covers = platform.covers || {};
    if (Object.prototype.hasOwnProperty.call(covers, id)) {
      return { state: "Full", product: covers[id] };
    }
    return { state: "Gap" };
  }

  function platformCounts(platform) {
    const counts = { Full: 0, Partial: 0, Gap: 0 };
    caps.forEach(function (cap) { counts[platformCoverage(platform, cap.id).state] += 1; });
    return counts.Full + " full · " + counts.Partial + " partial · " +
      counts.Gap + (counts.Gap === 1 ? " gap" : " gaps");
  }

  function renderPlatforms() {
    const platforms = array(frame.platforms);
    pageHead(
      "Compare four ways to build it",
      "See the gaps, the work to connect the products and the skills that your team needs.",
      "Platform approaches"
    );
    if (evidence.rule) add(main, add(node("div", "lib-note"), paragraph(evidence.rule)));
    if (!platforms.length) {
      empty(main);
      return;
    }

    const titles = ["Coverage matrix"].concat(platforms.map(function (platform) {
      return platform.name;
    }));
    const sections = sectionMenu(titles);
    const matrixRows = caps.map(function (cap) {
      const values = [capLink(cap.id)];
      platforms.forEach(function (platform) {
        const coverage = platformCoverage(platform, cap.id);
        const cell = node("div", "lib-coverage");
        add(cell, node("strong", coverage.state === "Gap" ? "lib-warning" : "", coverage.state));
        if (coverage.product) add(cell, paragraph(coverage.product));
        if (coverage.state === "Partial") {
          add(cell, paragraph(coverage.limit || "Confirm the scope of this partial mapping.", "lib-meta"));
        }
        values.push(cell);
      });
      return values;
    });

    add(sections[0],
      paragraph("A mapped product does not prove that a control works. Test each required control and retain the evidence.", "lib-muted"),
      table(
        ["Capability"].concat(platforms.map(function (platform) {
          return platform.name + " · " + platformCounts(platform);
        })),
        matrixRows,
        "lib-matrix",
        caps.length + " capabilities × " + platforms.length + " platform approaches"
      )
    );

    platforms.forEach(function (platform, index) {
      const section = sections[index + 1];
      add(section, paragraph(platformCounts(platform) + " across " + caps.length + " capabilities.", "lib-lead"));
      add(section, renderObject(platform, 2, ["name", "covers", "partial"]));
      const partialIds = Object.keys(platform.partial || {});
      if (partialIds.length) {
        add(section, table(
          ["Capability", "Partial product mapping", "Limit"],
          partialIds.map(function (id) {
            const mapping = platform.partial[id];
            return [capLink(id), mapping.product, mapping.limit];
          }),
          "",
          "Partial coverage"
        ));
      }

      const unknownIds = Object.keys(platform.covers || {}).filter(function (id) {
        return !capById.has(id);
      });
      if (unknownIds.length) {
        const extra = {};
        unknownIds.forEach(function (id) { extra[id] = platform.covers[id]; });
        add(section, node("h3", "", "Additional supplied mappings"), renderValue(extra, "covers", 3));
      }
    });
    sections.forEach(function (section) { add(main, section); });
  }

  function renderSources() {
    pageHead(
      "Sources, and what they do not say",
      "Use the links to check each product. The full analyst reports can need a licence.",
      evidence.asOf ? "Data as of " + evidence.asOf : "Evidence register"
    );
    if (evidence.rule) add(main, add(node("div", "lib-note"), paragraph(evidence.rule)));
    add(main, paragraph(
      "107 of 432 product steps match a public vendor page that was read on 31 Dec 2026. The other steps are general practice written from product knowledge. Confirm them in the documentation for your version.",
      "lib-muted"
    ));

    const sections = sectionMenu(["Frameworks", "Market evidence"]);
    const frameworkList = node("ul", "lib-source-list");
    array(evidence.frameworks).forEach(function (entry) {
      const item = node("li");
      if (Array.isArray(entry)) {
        add(item, paragraph(entry[0]), externalLink(entry[1]));
        if (entry.length > 2) add(item, listOf(entry.slice(2)));
      } else if (entry && typeof entry === "object") {
        add(item, renderValue(entry, "", 3));
      } else {
        add(item, paragraph(entry));
      }
      add(frameworkList, item);
    });
    add(sections[0], frameworkList);

    marketRecords().forEach(function (cap) {
      const article = node("article", "lib-item");
      add(article, add(node("h3"), capLink(cap.id)));
      add(article, fieldList([
        ["Market", cap.market || "Not supplied."],
        ["Edition", cap.edition || "Not supplied."],
        ["Evidence type", evidenceType(cap.kind)],
        ["Placement note", cap.note || "Not supplied."]
      ]));
      const placements = node("ul");
      array(cap.vendors).forEach(function (vendor) {
        add(placements, node("li", "",
          vendor.name + " · " + vendor.product + " · " + (vendor.placement || "Placement not supplied.")));
      });
      add(article, placements, sourceLinks(cap.sources));
      add(sections[1], article);
    });
    sections.forEach(function (section) { add(main, section); });
  }

  function normalise(value) {
    return String(value).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function collectLeaves(value, path, output) {
    if (value === null || value === undefined) return;
    if (Array.isArray(value)) {
      value.forEach(function (item, index) {
        let part = String(index + 1);
        if (item && typeof item === "object" && !Array.isArray(item)) {
          part = item.name || item.step || item.stage || part;
        }
        collectLeaves(item, path.concat(part), output);
      });
      return;
    }
    if (typeof value === "object") {
      Object.keys(value).forEach(function (key) {
        if (key === "sources" || key === "s") return;
        collectLeaves(value[key], path.concat(key === "t" ? "Step" : label(key)), output);
      });
      if (Object.prototype.hasOwnProperty.call(value, "t")) {
        collectLeaves(value.s === true ? "In vendor docs" : "General practice",
          path.concat("Step evidence"), output);
      }
      return;
    }
    const valueText = String(value);
    output.push({
      label: path.join(" › "),
      text: valueText,
      normalised: normalise(valueText)
    });
  }


  const searchIndex = caps.map(function (cap) {
    const fields = [];
    collectLeaves(cap, [], fields);
    const ev = evidenceFor(cap);
    ["market", "edition", "note", "kind"].forEach(function (key) {
      if (ev[key] !== undefined && ev[key] !== cap[key]) {
        collectLeaves(ev[key], [label(key)], fields);
      }
    });
    const unique = [];
    const seen = new Set();
    fields.forEach(function (field) {
      const key = field.label + "\u0000" + field.text;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(field);
      }
    });
    return {
      cap: cap,
      fields: unique,
      all: unique.map(function (field) { return field.normalised; }).join("\n")
    };
  });

  function snippet(value, tokens) {
    const normalised = normalise(value);
    let first = Infinity;
    tokens.forEach(function (token) {
      const found = normalised.indexOf(token);
      if (found !== -1 && found < first) first = found;
    });
    if (!Number.isFinite(first)) first = 0;
    const start = Math.max(0, first - 65);
    const end = Math.min(value.length, start + 260);
    return (start ? "…" : "") + value.slice(start, end) + (end < value.length ? "…" : "");
  }

  function highlighted(value, tokens) {
    const span = node("span");
    const comparable = normalise(value);
    const ranges = [];
    tokens.forEach(function (token) {
      if (!token) return;
      let at = comparable.indexOf(token);
      while (at !== -1) {
        ranges.push([at, at + token.length]);
        at = comparable.indexOf(token, at + token.length);
      }
    });
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    const merged = [];
    ranges.forEach(function (range) {
      const last = merged[merged.length - 1];
      if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
      else merged.push(range.slice());
    });
    let position = 0;
    merged.forEach(function (range) {
      add(span, value.slice(position, range[0]), node("mark", "", value.slice(range[0], range[1])));
      position = range[1];
    });
    add(span, value.slice(position));
    return span;
  }

  function renderSearch() {
    const query = search.value.trim();
    if (!query) {
      clearSearch.hidden = true;
      renderRoute(false);
      return;
    }

    clearSearch.hidden = false;
    main.replaceChildren();
    scroller.scrollTop = 0;
    const tokens = Array.from(new Set(normalise(query).split(/\s+/).filter(Boolean)));
    const matching = searchIndex.filter(function (entry) {
      return tokens.every(function (token) { return entry.all.includes(token); });
    }).map(function (entry) {
      const hits = entry.fields.filter(function (field) {
        return tokens.some(function (token) { return field.normalised.includes(token); });
      });
      function score(field) {
        let result = tokens.filter(function (token) { return field.normalised.includes(token); }).length * 10;
        if (field.label === "Name") result += 10;
        if (/Vendor mappings|Product/.test(field.label)) result += 5;
        if (/Setup/.test(field.label)) result += 4;
        return result;
      }
      hits.sort(function (a, b) { return score(b) - score(a); });
      return { cap: entry.cap, hits: hits, score: hits.length ? score(hits[0]) : 0 };
    }).sort(function (a, b) { return b.score - a.score; });

    pageHead(
      "Search the reference",
      matching.length + (matching.length === 1 ? " capability matches “":" capabilities match “") + query + "”.",
      "Capabilities, vendors, products and setup"
    );
    add(main, paragraph(
      "Each result names the matched part. Open the capability for its full instructions and evidence.",
      "lib-muted"
    ));
    if (!matching.length) {
      empty(main, "No matches found. Try a capability, vendor, product name or setup term.");
    }

    matching.forEach(function (entry) {
      const article = node("article", "lib-search-result");
      add(article, add(node("h2"), capLink(entry.cap.id)));
      add(article, paragraph(
        domainName(entry.cap.domain) +
        (waveFor(entry.cap) !== "" ? " · Wave " + waveFor(entry.cap) : ""),
        "lib-meta"
      ));
      entry.hits.slice(0, 4).forEach(function (hit) {
        const match = node("p", "lib-match");
        add(match,
          node("span", "lib-match-label", hit.label),
          highlighted(snippet(hit.text, tokens), tokens)
        );
        add(article, match);
      });
      if (entry.hits.length > 4) {
        add(article, paragraph((entry.hits.length - 4) + " more matched parts in this capability.", "lib-meta"));
      }
      add(main, article);
    });

    addFooter();
    announce(matching.length + " capabilities match " + query + ".");
  }

  function updateTabs() {
    const current = route.view === "cap" ? "caps" : route.view;
    tabLinks.forEach(function (link, key) {
      if (key === current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function renderRoute(moveFocus) {
    main.replaceChildren();
    scroller.scrollTop = 0;
    updateTabs();
    let target = null;

    switch (route.view) {
      case "cap":
        renderCapability(route.id);
        break;
      case "strategy":
        renderFrameView(
          "strategy",
          "Repair the weakest side first",
          "The promise, the attacks, the rules and the decisions."
        );
        break;
      case "architecture":
        renderFrameView(
          "architecture",
          "Give each defence a place",
          "Read the layers from the bottom to the top. Then follow the zones, the flows and the logs."
        );
        break;
      case "vendors":
        target = renderVendors(route.id);
        break;
      case "platforms":
        renderPlatforms();
        break;
      case "run":
        renderFrameView(
          "run",
          "Do the work each day",
          "The calendar, the owners and the steps of an incident."
        );
        break;
      case "roadmap":
        renderFrameView(
          "roadmap",
          "Four waves, each with a test",
          "Give each action an owner, and keep the proof before you start the next one."
        );
        break;
      case "sources":
        renderSources();
        break;
      default:
        renderCaps();
    }

    addFooter();
    const title = main.querySelector("h1");
    announce(title ? title.textContent : "24 technologies");
    if (moveFocus) focusElement(main);
    if (target) {
      requestAnimationFrame(function () {
        if (isOpen && main.contains(target)) jumpTo(target);
      });
    }
  }

  function parseRoute(hash) {
    if (!/^#lib(?:\/|$)/.test(hash)) return null;
    const parts = hash.replace(/^#lib\/?/, "").split("/");
    let view;
    let id;
    try {
      view = decodeURIComponent(parts.shift() || "caps");
      id = decodeURIComponent(parts.join("/"));
    } catch (error) {
      return { view: "caps", id: "" };
    }
    return { view: allowedViews.has(view) ? view : "caps", id: id || "" };
  }

  function parseArguments(view, id) {
    view = String(view || "caps");
    if (view.startsWith("#lib")) return parseRoute(view) || { view: "caps", id: "" };
    if (view.includes("/") && (id === undefined || id === null)) {
      const divider = view.indexOf("/");
      id = view.slice(divider + 1);
      view = view.slice(0, divider);
    }
    return {
      view: allowedViews.has(view) ? view : "caps",
      id: id === undefined || id === null ? "" : String(id)
    };
  }

  function writeHash(hash, replace) {
    if (window.location.hash === hash) return;
    try {
      const url = window.location.pathname + window.location.search + hash;
      window.history[replace ? "replaceState" : "pushState"](null, "", url);
    } catch (error) {
      if (replace) {
        window.location.replace(window.location.href.split("#")[0] + hash);
      } else {
        window.location.hash = hash;
      }
    }
  }

  function lockScroll() {
    const body = document.body;
    const properties = ["position", "top", "left", "right", "width", "overflow", "padding-right"];
    const styles = {};
    properties.forEach(function (property) {
      styles[property] = [
        body.style.getPropertyValue(property),
        body.style.getPropertyPriority(property)
      ];
    });
    scrollState = {
      x: window.scrollX,
      y: window.scrollY,
      styles: styles,
      htmlOverflow: [
        document.documentElement.style.getPropertyValue("overflow"),
        document.documentElement.style.getPropertyPriority("overflow")
      ]
    };
    const scrollbar = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    const padding = parseFloat(window.getComputedStyle(body).paddingRight) || 0;
    body.style.setProperty("position", "fixed");
    body.style.setProperty("top", -scrollState.y + "px");
    body.style.setProperty("left", "0");
    body.style.setProperty("right", "0");
    body.style.setProperty("width", "100%");
    body.style.setProperty("overflow", "hidden");
    if (scrollbar) body.style.setProperty("padding-right", padding + scrollbar + "px");
    document.documentElement.style.setProperty("overflow", "hidden");
    body.classList.add("lib-open");
  }

  function restoreProperty(style, property, saved) {
    if (saved[0]) style.setProperty(property, saved[0], saved[1]);
    else style.removeProperty(property);
  }

  function unlockScroll() {
    document.body.classList.remove("lib-open");
    if (!scrollState) return;
    const saved = scrollState;
    scrollState = null;
    Object.keys(saved.styles).forEach(function (property) {
      restoreProperty(document.body.style, property, saved.styles[property]);
    });
    restoreProperty(document.documentElement.style, "overflow", saved.htmlOverflow);
    const previousBehavior = [
      document.documentElement.style.getPropertyValue("scroll-behavior"),
      document.documentElement.style.getPropertyPriority("scroll-behavior")
    ];
    document.documentElement.style.setProperty("scroll-behavior", "auto", "important");
    window.scrollTo(saved.x, saved.y);
    restoreProperty(document.documentElement.style, "scroll-behavior", previousBehavior);
  }

  function disableBackground() {
    inertState = [];
    let current = dialog;
    while (current && current.parentElement) {
      const parent = current.parentElement;
      Array.from(parent.children).forEach(function (sibling) {
        if (sibling === current || ["SCRIPT", "STYLE", "LINK"].includes(sibling.tagName)) return;
        inertState.push({
          element: sibling,
          inert: sibling.hasAttribute("inert"),
          aria: sibling.getAttribute("aria-hidden")
        });
        sibling.setAttribute("inert", "");
        sibling.setAttribute("aria-hidden", "true");
      });
      if (parent === document.body) break;
      current = parent;
    }
  }

  function enableBackground() {
    inertState.forEach(function (state) {
      if (!state.inert) state.element.removeAttribute("inert");
      if (state.aria === null) state.element.removeAttribute("aria-hidden");
      else state.element.setAttribute("aria-hidden", state.aria);
    });
    inertState = [];
  }

  function openLibrary(view, id, options) {
    options = options || {};
    const next = parseArguments(view, id);
    const wasOpen = isOpen;
    const sameRoute = route.view === next.view && route.id === next.id;

    if (!wasOpen) {
      returnFocus = document.activeElement;
      returnHash = parseRoute(window.location.hash) ? "" : window.location.hash;
      isOpen = true;
      lockScroll();
      fallback = false;
      try {
        if (typeof dialog.showModal !== "function") throw new Error("No modal dialog");
        dialog.showModal();
      } catch (error) {
        fallback = true;
        dialog.setAttribute("open", "");
        dialog.classList.add("lib-fallback");
        dialog.setAttribute("role", "dialog");
      }
      disableBackground();
    }

    route = next;
    clearTimeout(searchTimer);
    if (!options.keepSearch) {
      search.value = "";
      clearSearch.hidden = true;
    }
    if (!options.fromHash) writeHash(routeHash(route.view, route.id), false);

    if (!wasOpen || !sameRoute || !options.skipSame || search.value) {
      if (search.value.trim()) renderSearch();
      else renderRoute(wasOpen);
    }

    if (!wasOpen) {
      focusElement(closeButton);
    }
    requestAnimationFrame(function () {
      if (!isOpen) return;
      const active = tabLinks.get(route.view === "cap" ? "caps" : route.view);
      if (!active) return;
      const rowRect = tabs.getBoundingClientRect();
      const linkRect = active.getBoundingClientRect();
      if (linkRect.left < rowRect.left) tabs.scrollLeft += linkRect.left - rowRect.left;
      else if (linkRect.right > rowRect.right) tabs.scrollLeft += linkRect.right - rowRect.right;
    });
  }

  function finishClose(restoreHash) {
    if (!isOpen) return;
    isOpen = false;
    clearTimeout(searchTimer);
    enableBackground();
    dialog.classList.remove("lib-fallback");
    dialog.removeAttribute("role");
    unlockScroll();
    if (restoreHash !== false && parseRoute(window.location.hash)) writeHash(returnHash, true);
    const target = returnFocus;
    returnFocus = null;
    if (target && target.isConnected && typeof target.focus === "function") {
      focusElement(target);
    }
  }

  function closeLibrary(options) {
    const restoreHash = !(options && options.restoreHash === false);
    if (!isOpen) return;
    if (!fallback && typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    finishClose(restoreHash);
  }

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    closeLibrary();
  });

  dialog.addEventListener("close", function () {
    if (!dialog.hasAttribute("open")) finishClose(true);
  });

  function focusableElements() {
    return Array.from(dialog.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), ' +
      'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (element) {
      return !element.closest("[hidden], [inert]") && element.getClientRects().length > 0;
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!isOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeLibrary();
      return;
    }
    if (event.key !== "Tab") return;
    const items = focusableElements();
    if (!items.length) {
      event.preventDefault();
      focusElement(dialog);
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    const index = items.indexOf(active);
    if (event.shiftKey && (active === first || index === -1)) {
      event.preventDefault();
      focusElement(last);
    } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
      event.preventDefault();
      focusElement(first);
    }
  }, true);

  document.addEventListener("focusin", function (event) {
    if (isOpen && !dialog.contains(event.target)) focusElement(closeButton);
  });

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    const target = event.target instanceof Element ? event.target : event.target.parentElement;
    if (!target) return;
    const control = target.closest("[data-lib]");
    if (!control || control.hasAttribute("disabled") || control.getAttribute("aria-disabled") === "true") return;
    if (control.localName === "a" && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    openLibrary(control.getAttribute("data-lib") || "caps");
  });

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearTimeout(searchTimer);
    renderSearch();
  });

  search.addEventListener("input", function () {
    clearTimeout(searchTimer);
    clearSearch.hidden = !search.value;
    searchTimer = window.setTimeout(function () {
      if (isOpen) renderSearch();
    }, 160);
  });

  search.addEventListener("search", function () {
    clearTimeout(searchTimer);
    if (isOpen) renderSearch();
  });

  function syncHash() {
    const requested = parseRoute(window.location.hash);
    if (requested) {
      openLibrary(requested.view, requested.id, {
        fromHash: true,
        skipSame: true
      });
    } else if (isOpen) {
      closeLibrary({ restoreHash: false });
    }
  }

  window.addEventListener("hashchange", syncHash);
  window.addEventListener("popstate", syncHash);

  window.LIB = {
    open: function (view, id) { openLibrary(view, id); },
    close: function () { closeLibrary(); }
  };

  if (parseRoute(window.location.hash)) syncHash();
}());
