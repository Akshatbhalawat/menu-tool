const storeKey = "menu-pdf-builder.static.v4";

const categories = ["Sweets", "Savory", "Beverages", "Indian Bread", "Rice / Pulao", "Live Counters", "Other"];

const initialBooking = () => ({
  company: {
    name: "Shree Caterers",
    person: "",
    phone: "",
    logo: "",
    footer: ""
  },
  event: {
    name: "Shree Caterers Event Menu",
    start: "2024-07-19",
    end: "",
    members: "150 Members",
    venue: "Venue / Location"
  },
  template: "classic",
  watermark: "none",
  menus: [
    {
      date: "2024-07-19",
      time: "",
      name: "Breakfast",
      guests: "150 Members",
      sections: [
        { name: "Sweets", items: ["Saffron Jalebi", "Malai Sandesh", "Milk Rasgulla"] },
        {
          name: "Savory",
          items: [
            "Upma with Pickle",
            "Indori Poha with Sev",
            "Khaman with Fried Chilli",
            "Aloo Bada",
            "Kadhi Kachori",
            "Khakhra with Butter",
            "Dal Pakwan",
            "Bread, Butter and Jam",
            "Idli with Sambhar and Coconut Chutney",
            "Masala Dosa",
            "Bhavnagari Gathiya",
            "Fresh Fruit - 3 Types"
          ]
        },
        { name: "Beverages", items: ["Live Juice", "Saffron Milk", "Tea, Coffee and Cookies", "Bottled Water and Water Jars"] }
      ]
    },
    {
      date: "2024-07-19",
      time: "",
      name: "Lunch",
      guests: "150 Members",
      sections: [
        {
          name: "Menu",
          items: [
            "Badam Churma",
            "Plain Churma",
            "Rose Churma",
            "Saffron Shrikhand",
            "Mixed Dal",
            "Jaipuri Kadhi",
            "Jodhpuri Gatta",
            "Kadhai Paneer",
            "Tomato Mirchi",
            "Jagra Bati",
            "Mogar Bati",
            "Tawa Chapati",
            "Cucumber Chilli Pakodi",
            "Roasted Papad",
            "Green Chutney",
            "Masala Chaas",
            "Kachumber Salad",
            "Boondi Jaljeera Water"
          ]
        },
        { name: "Other", items: ["Kulfi", "Bottled Water", "Water Jars"] }
      ]
    },
    {
      date: "2024-07-19",
      time: "",
      name: "Lunch Menu 2",
      guests: "150 Members",
      sections: [
        { name: "Sweets", items: ["Moong Badam Halwa", "Saffron Rasmalai", "Kaju Biscuit"] },
        { name: "Vegetables", items: ["Kadhai Paneer", "Mixed Vegetable", "Dal Bhagat Tarachand", "Live Green Vegetables"] },
        {
          name: "Savory",
          items: ["Corn Pakodi", "Jeera Rice", "Roasted Papad / Masala Khichiya", "Veg Raita / Boondi Raita", "Green and Navratan Chutney"]
        },
        { name: "Indian Bread", items: ["Tawa Chapati", "Live Puri"] },
        { name: "Other", items: ["Bombay Kulfi", "Bottled Water", "Water Jars"] }
      ]
    },
    {
      date: "2024-07-19",
      time: "",
      name: "Engagement",
      guests: "150 Members",
      sections: [
        {
          name: "Menu",
          items: [
            "Dry Fruits - Cashew, Chocolate Cashew, Almond, Raisin and Pistachio",
            "Starters - Paneer 65, Spring Roll and Mini Pizza",
            "Oreo Shake",
            "Ice Cream - American Nuts",
            "Bottled Water"
          ]
        }
      ]
    },
    {
      date: "2024-07-19",
      time: "",
      name: "Dinner",
      guests: "500 Members",
      sections: [
        { name: "Salad", items: ["Green Salad", "Sprout Salad", "Penne Pasta Salad", "Pickle - 2 Types"] },
        {
          name: "Welcome Drinks",
          items: [
            "Live Juice - Fruit Punch Juice, Jamun Shots",
            "Shakes - Paan Shake, Cold Coffee",
            "Mocktails - Blue Lychee Angel, Coconut Orange, Classic Mint, Lemon Mojito"
          ]
        },
        {
          name: "Sweets",
          items: [
            "Dry Fruit Panchratna Halwa / Kaju Akhrot Halwa",
            "Ghevar with Rabdi and Dry Fruit Saffron",
            "Coconut Delight",
            "Kaju Anjeer Cutlet / Mini Badam Katli / Mango Cream",
            "Rasranjan Bengali Sweet"
          ]
        },
        {
          name: "Savory",
          items: [
            "Khasta Hing Kachori",
            "Jodhpuri Mirchi Bada",
            "Rajbhog Dahi Bada",
            "Veg Pulao",
            "Kabuli Pulao",
            "Papad Katran",
            "Masala Khichiya",
            "Navratan Chutney",
            "Green Chutney"
          ]
        },
        {
          name: "Vegetables",
          items: ["Paneer Tikka Masala", "Golden Kaju Curry / Malai Kofta", "Veg Jaipuri", "Dal Fry - Jain + Onion", "Live - Sev Tomato and Bhindi"]
        },
        { name: "Indian Bread", items: ["Tawa Chapati", "Tandoori Roti", "Lachha Paratha", "Butter Naan"] },
        {
          name: "Stalls",
          items: ["Thin Crust Pizza", "Red and White Pasta", "Butter Pav Bhaji", "Chole and Kulche", "Bombay Dosa - Jini Dosa and Dilkhush Dosa", "Pani Puri - 3 Flavours"]
        },
        { name: "Cold Counter", items: ["Baraf Gola and Rabdi Gola / Rabdi Falooda", "Ice Cream - Dewli Patta Ice Cream", "Bottled Water and Water Jars"] }
      ]
    }
  ]
});

let route = "builder";
let state = load();

function load() {
  try {
    return normalizeState(JSON.parse(localStorage.getItem(storeKey)) || { bookings: [], current: initialBooking(), dishes: [] });
  } catch {
    return normalizeState({ bookings: [], current: initialBooking(), dishes: [] });
  }
}

function saveState() {
  state = normalizeState(state);
  localStorage.setItem(storeKey, JSON.stringify(state));
}

function normalizeState(nextState) {
  return {
    bookings: Array.isArray(nextState?.bookings) ? nextState.bookings.map(normalizeBooking) : [],
    current: normalizeBooking(nextState?.current || initialBooking()),
    dishes: Array.isArray(nextState?.dishes) ? nextState.dishes : []
  };
}

function isShreeSample(booking) {
  return [booking?.company?.name, booking?.event?.name].some((value) => String(value ?? "").toLowerCase().includes("shree caterers"));
}

function normalizeBooking(booking) {
  const sample = isShreeSample(booking);
  const event = { ...initialBooking().event, ...(booking.event || {}) };
  if (sample && (!event.start || /^2026-/.test(event.start))) event.start = "2024-07-19";
  const eventStart = event.start || "2024-07-19";

  return {
    ...booking,
    company: { ...initialBooking().company, ...(booking.company || {}) },
    event,
    template: booking.template || "classic",
    watermark: booking.watermark || "none",
    menus: Array.isArray(booking.menus)
      ? booking.menus.map((menu) => ({
          ...menu,
          date: !menu.date || (sample && /^2026-/.test(menu.date)) ? eventStart : menu.date,
          time: menu.time || "",
          name: menu.name || "Event Menu",
          guests: menu.guests || event.members || "",
          sections: Array.isArray(menu.sections)
            ? menu.sections.map((section) => ({
                ...section,
                name: section.name || "Menu",
                items: parseItemLines(Array.isArray(section.items) ? itemLinesText(section.items) : section.items),
                subSections: Array.isArray(section.subSections)
                  ? section.subSections.map((subSection) => ({
                      ...subSection,
                      name: subSection.name || "Sub Section",
                      items: parseItemLines(Array.isArray(subSection.items) ? itemLinesText(subSection.items) : subSection.items)
                    }))
                  : []
              }))
            : []
        }))
      : []
  };
}

function field(label, value, oninput, type = "text") {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `<label for="${id}">${label}<input id="${id}" type="${type}" value="${escapeHtml(value || "")}" data-field="${id}"></label>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function itemLinesText(items) {
  return items.map((item) => String(item ?? "").replace(/\\n/g, "\n")).join("\n");
}

function parseItemLines(value) {
  return String(value ?? "")
    .replace(/\\n/g, "\n")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function subSectionLinesText(subSections = []) {
  return subSections.map((subSection) => `${subSection.name}: ${itemLinesText(subSection.items).replace(/\n/g, " | ")}`).join("\n");
}

function parseSubSections(value) {
  return String(value ?? "")
    .split(/\r?\n/)
    .map((line) => {
      if (!line.trim()) return undefined;
      const separator = line.indexOf(":");
      const name = separator >= 0 ? line.slice(0, separator).trim() : line.trim();
      const items = separator >= 0 ? line.slice(separator + 1) : "";
      return { name: name || "Sub Section", items: parseItemLines(items.replace(/\s*\|\s*/g, "\n")) };
    })
    .filter(Boolean);
}

function displayDate(value) {
  const text = String(value ?? "").trim();
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return text;
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  const month = months[Number(match[2]) - 1];
  if (!month) return text;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

function dateRangeDisplay(start, end) {
  return [displayDate(start), displayDate(end)].filter(Boolean).join(" to ");
}

function formatGuestCount(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  return /\b(member|members|guest|guests)\b/i.test(text) ? text : `${text} guests`;
}

function companyMenuSubline(booking) {
  const name = String(booking.company.person || "").trim();
  const phone = String(booking.company.phone || "").trim();
  return name && phone ? `${name} - ${phone}` : phone;
}

function render() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <div class="shell">
      <aside class="side">
        <h1>Menu PDF Builder</h1>
        <button class="${route === "dashboard" ? "active" : ""}" data-route="dashboard">Dashboard</button>
        <button class="${route === "builder" ? "active" : ""}" data-route="builder">Builder</button>
        <button class="${route === "settings" ? "active" : ""}" data-route="settings">Settings</button>
      </aside>
      <main class="main">${routeView()}</main>
    </div>
  `;
  bind();
  refreshPreview();
}

function routeView() {
  if (route === "dashboard") return dashboard();
  if (route === "settings") return settings();
  return builder();
}

function dashboard() {
  return `
    <div class="stack">
      <div class="toolbar"><button class="btn primary" data-action="new">Create New Event PDF</button></div>
      ${
        state.bookings.length
          ? state.bookings
              .map(
                (booking, index) => `
        <article class="card">
          <h2>${escapeHtml(booking.event.name || "Untitled Event")}</h2>
          <p class="muted">${escapeHtml(displayDate(booking.event.start))} | ${booking.menus.length} menu(s)</p>
          <div class="toolbar">
            <button class="btn primary" data-open="${index}">Open</button>
            <button class="btn" data-copy="${index}">Copy</button>
            <button class="btn danger" data-delete="${index}">Delete</button>
          </div>
        </article>`
              )
              .join("")
          : `<section class="panel"><h2>No saved menus yet</h2><p>Create a booking, save it, and it will appear here.</p></section>`
      }
    </div>
  `;
}

function settings() {
  return `
    <div class="grid">
      <section class="panel stack">
        <h2>Saved Dishes</h2>
        <div class="toolbar"><input placeholder="Dish name" data-new-dish><button class="btn" data-action="add-dish">Save Dish</button></div>
        <ul>${state.dishes.map((dish) => `<li>${escapeHtml(dish)}</li>`).join("")}</ul>
      </section>
      <section class="panel stack">
        <h2>Default Categories</h2>
        <p class="muted">${categories.join(", ")}</p>
      </section>
    </div>
  `;
}

function builder() {
  const b = state.current;
  return `
    <div class="grid">
      <section class="stack">
        <div class="toolbar">
          <button class="btn primary" data-action="save">Save Booking</button>
          <button class="btn" data-action="download">Download PDF</button>
          <button class="btn" data-action="add-menu">Add Event Menu</button>
        </div>
        <section class="panel fields">
          <h2>Cover Page</h2>
          ${field("Company Name", b.company.name)}
          ${field("Person Name", b.company.person)}
          ${field("Phone", b.company.phone)}
          ${field("Event Name", b.event.name)}
          ${field("Start Date", b.event.start, null, "date")}
          ${field("End Date", b.event.end, null, "date")}
          ${field("Approximate Members", b.event.members)}
          ${field("Venue", b.event.venue)}
          <label>Template
            <select data-select="template">${["classic", "premium-wedding", "corporate", "simple-print", "festival-special"].map((t) => `<option ${b.template === t ? "selected" : ""}>${t}</option>`).join("")}</select>
          </label>
          <label>Watermark
            <select data-select="watermark">${["none", "logo-watermark", "pattern-watermark"].map((w) => `<option ${b.watermark === w ? "selected" : ""}>${w}</option>`).join("")}</select>
          </label>
        </section>
        ${b.menus.map(menuEditor).join("")}
      </section>
      <section data-preview>${preview()}</section>
    </div>
  `;
}

function menuEditor(menu, index) {
  return `
    <section class="panel fields deletable">
      <button class="icon-delete" type="button" title="Delete menu" aria-label="Delete menu" data-delete-menu="${index}">&times;</button>
      <h2>${escapeHtml(menu.name)}</h2>
      <label>Menu Date<input type="date" value="${escapeHtml(menu.date)}" data-menu="${index}" data-prop="date"></label>
      <label>Menu Time<input value="${escapeHtml(menu.time)}" data-menu="${index}" data-prop="time"></label>
      <label>Meal Name<input value="${escapeHtml(menu.name)}" data-menu="${index}" data-prop="name"></label>
      <label>Guest Count<input value="${escapeHtml(menu.guests)}" data-menu="${index}" data-prop="guests"></label>
      ${menu.sections
        .map(
          (section, sectionIndex) => `
        <div class="card fields deletable">
          <button class="icon-delete" type="button" title="Delete section" aria-label="Delete section" data-delete-section="${index}:${sectionIndex}">&times;</button>
          <label>Section<input value="${escapeHtml(section.name)}" data-menu="${index}" data-section="${sectionIndex}" data-section-prop="name"></label>
          <label>Items<textarea rows="3" data-menu="${index}" data-section="${sectionIndex}" data-section-prop="items">${escapeHtml(itemLinesText(section.items))}</textarea></label>
          <label>Sub Sections<textarea rows="3" placeholder="Title: dish 1 | dish 2" data-menu="${index}" data-section="${sectionIndex}" data-section-prop="subSections">${escapeHtml(subSectionLinesText(section.subSections))}</textarea></label>
        </div>`
        )
        .join("")}
      <button class="btn" data-add-section="${index}">Add Section</button>
    </section>
  `;
}

function preview() {
  return `<div class="normal-preview" data-normal-preview>${normalPreviewHtml(state.current)}</div>`;
}

function refreshPreview() {
  const previewRoot = document.querySelector("[data-preview]");
  if (!previewRoot) return;
  previewRoot.innerHTML = preview();
}

function normalPreviewHtml(booking) {
  const pages = bookingPdfPages(booking);
  return pages.map((page, pageIndex) => page.type === "cover" ? coverPreview(booking, page, pageIndex) : menuPreview(booking, page, pageIndex)).join("");
}

function coverPreview(booking, page, pageIndex) {
  const details = [
    ["Date", dateRangeDisplay(booking.event.start, booking.event.end)],
    ["Venue", booking.event.venue]
  ].filter((item) => item[1]);

  return `
    <article class="preview-page template-${escapeHtml(booking.template)}" style="${previewPageStyle(booking)}">
      <div class="preview-frame">
        <header class="preview-cover-header">
          <h2>${escapeHtml(booking.company.name || "Company")}</h2>
          ${(booking.company.phone || booking.company.person) ? `<div class="preview-cover-contact-row"><span>${escapeHtml(booking.company.person || "")}</span><b>|</b><span>${escapeHtml(booking.company.phone || "")}</span></div>` : ""}
          <div class="preview-rule"></div>
          <strong>${escapeHtml(page.title)}</strong>
        </header>
        <div class="preview-detail-grid">
          ${details.map(([label, value]) => `<div class="preview-detail"><span>${escapeHtml(label)}</span><b>${escapeHtml(value)}</b></div>`).join("")}
        </div>
        <footer>Page ${pageIndex + 1}</footer>
      </div>
    </article>
  `;
}

function menuPreview(booking, page, pageIndex) {
  const itemCount = page.sections.reduce((count, section) => count + section.items.length, 0);
  const columns = page.sections.length > 1 || itemCount > 12 ? "two" : "one";
  const meta = page.meta.filter((metaItem) => ![booking.company.name, booking.company.phone].includes(metaItem)).join(" | ");
  return `
    <article class="preview-page template-${escapeHtml(booking.template)}" style="${previewPageStyle(booking)}">
      <div class="preview-frame">
        <header class="preview-menu-header">
          <div>
            <strong>${escapeHtml(booking.company.name || "Company")}</strong>
            ${companyMenuSubline(booking) ? `<p>${escapeHtml(companyMenuSubline(booking))}</p>` : ""}
          </div>
          <div class="preview-event-chip">
            <b>${escapeHtml(page.eventLabel || page.title)}</b>
            <span>${escapeHtml(meta)}</span>
          </div>
        </header>
        <div class="preview-menu-meta">
          ${(page.chips?.length ? page.chips : meta ? [meta] : []).map((chip) => `<span>${escapeHtml(chip)}</span>`).join("")}
        </div>
        ${sectionColumnsHtml(page.sections, columns)}
        <footer>Page ${pageIndex + 1}</footer>
      </div>
    </article>
  `;
}

function rgbCss(rgb) {
  return `rgb(${rgb.join(", ")})`;
}

function darkenRgb(rgb, amount = 0.14) {
  return rgb.map((channel) => Math.max(0, Math.round(channel * (1 - amount))));
}

function previewPageStyle(booking) {
  const theme = templateTheme(booking.template);
  return [
    `--preview-paper: ${rgbCss(theme.paper)}`,
    `--preview-accent: ${rgbCss(theme.accent)}`,
    `--preview-title: ${rgbCss(darkenRgb(theme.accent))}`,
    `--preview-section: ${rgbCss(theme.section)}`
  ].join("; ");
}

function sectionPreviewHtml(section) {
  return `
    <section>
      <h3>${escapeHtml(section.title || "Menu")}</h3>
      <ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      ${(section.subSections ?? [])
        .map(
          (subSection) => `
        <div class="preview-subsection">
          <h4>${escapeHtml(subSection.title || subSection.name || "Sub Section")}</h4>
          <ul>${subSection.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>`
        )
        .join("")}
    </section>
  `;
}

function sectionColumnsHtml(sections, columns) {
  if (columns !== "two") {
    return `<div class="preview-sections preview-columns-one"><div class="preview-column">${sections.map(sectionPreviewHtml).join("")}</div></div>`;
  }

  const lanes = splitSectionsByColumnHeight(sections, columns);
  return `
    <div class="preview-sections preview-columns-two">
      <div class="preview-column">${lanes[0].map(sectionPreviewHtml).join("")}</div>
      <div class="preview-column">${lanes[1].map(sectionPreviewHtml).join("")}</div>
    </div>
  `;
}

function splitSectionsByColumnHeight(sections, columns) {
  const lanes = [[], []];
  let activeLane = 0;
  let activeHeight = 0;
  const maxColumnHeight = 590;

  sections.forEach((section) => {
    const sectionHeight = estimateSectionHeight(section, columns);
    if (columns === 2 && activeLane === 0 && lanes[0].length > 0 && activeHeight + sectionHeight > maxColumnHeight) {
      activeLane = 1;
      activeHeight = 0;
    }
    lanes[activeLane].push(section);
    activeHeight += sectionHeight;
  });

  return lanes;
}

function pdfSafe(value) {
  return String(value ?? "")
    .replace(/\u2022/g, "\\200")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "");
}

function wrapPdfText(text, max = 82) {
  const words = String(text ?? "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > max) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

function estimateSectionHeight(section, columns) {
  const itemWidth = columns === 2 ? 34 : 68;
  return (
    30 +
    section.items.reduce((height, item) => height + wrapPdfText(item, itemWidth).length * 17 + 3, 0) +
    (section.subSections ?? []).reduce((height, subSection) => height + 20 + subSection.items.reduce((itemHeight, item) => itemHeight + wrapPdfText(item, itemWidth).length * 17 + 3, 0), 0)
  );
}

function paginateMenuSections(menuPage) {
  const itemCount = menuPage.sections.reduce((count, section) => count + section.items.length + (section.subSections ?? []).reduce((subCount, subSection) => subCount + subSection.items.length, 0), 0);
  const columns = menuPage.sections.length > 1 || itemCount > 12 ? 2 : 1;
  const maxColumnHeight = 590;
  const pages = [];
  let sections = [];
  let heights = [0, 0];
  let activeColumn = 0;

  const flush = () => {
    if (!sections.length) return;
    pages.push({
      ...menuPage,
      title: pages.length ? `${menuPage.title} (continued)` : menuPage.title,
      eventLabel: pages.length ? `${menuPage.eventLabel} (continued)` : menuPage.eventLabel,
      sections
    });
    sections = [];
    heights = [0, 0];
    activeColumn = 0;
  };

  menuPage.sections.forEach((section) => {
    const sectionHeight = estimateSectionHeight(section, columns);
    if (columns === 2 && activeColumn === 0 && sections.length > 0 && heights[0] + sectionHeight > maxColumnHeight) activeColumn = 1;
    if (sections.length && heights[activeColumn] + sectionHeight > maxColumnHeight) flush();
    const nextColumn = columns === 1 ? 0 : activeColumn;
    sections.push(section);
    heights[nextColumn] += sectionHeight;
  });

  flush();
  return pages;
}

function bookingPdfPages(booking) {
  const cover = {
    type: "cover",
    title: booking.event.name || "Untitled Event",
    meta: [
      booking.company.name,
      booking.company.phone,
      dateRangeDisplay(booking.event.start, booking.event.end),
      booking.event.venue
    ].filter((line) => String(line ?? "").trim()),
    sections: []
  };

  const menuPages = booking.menus.flatMap((menu) => {
    const menuDate = displayDate(menu.date || booking.event.start);
    const guestCount = formatGuestCount(menu.guests);
    const page = {
      type: "menu",
      title: menu.name || "Event Menu",
      menuDate,
      eventLabel: menu.name || "Event Menu",
      chips: [guestCount, menu.time].filter(Boolean),
      meta: [
        booking.company.name,
        booking.company.phone,
        [menuDate, menu.time, guestCount].filter(Boolean).join(" | ")
      ].filter((line) => String(line ?? "").trim()),
      sections: menu.sections
        .map((section) => ({
          title: section.name,
          items: section.items.filter((item) => item?.trim()),
          subSections: (section.subSections ?? [])
            .map((subSection) => ({
              title: subSection.name,
              items: subSection.items.filter((item) => item?.trim())
            }))
            .filter((subSection) => subSection.title?.trim() || subSection.items.length)
        }))
        .filter((section) => section.title?.trim() || section.items.length || section.subSections.length)
    };
    return paginateMenuSections(page);
  });

  return [cover, ...menuPages];
}

function pdfColorForTemplate(template) {
  return {
    classic: "0.09 0.42 0.30",
    "premium-wedding": "0.62 0.24 0.33",
    corporate: "0.19 0.35 0.49",
    "simple-print": "0.13 0.13 0.13",
    "festival-special": "0.70 0.37 0.12"
  }[template] || "0.09 0.42 0.30";
}

function templateRgb(template) {
  return {
    classic: [111, 43, 31],
    "premium-wedding": [158, 61, 85],
    corporate: [49, 90, 124],
    "simple-print": [34, 34, 34],
    "festival-special": [179, 95, 31]
  }[template] || [111, 43, 31];
}

function makeJsPdf(booking) {
  const jsPdf = window.jspdf?.jsPDF;
  if (!jsPdf) return null;

  const pdf = new jsPdf({ unit: "pt", format: "a4" });
  const pages = bookingPdfPages(booking);
  const theme = templateTheme(booking.template);
  const lightBorder = [215, 195, 164];
  const titleColor = darkenRgb(theme.accent);
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;

  function frame(pageIndex) {
    pdf.setFillColor(...theme.paper);
    pdf.rect(0, 0, pageWidth, pageHeight, "F");

    if (booking.watermark !== "none") {
      pdf.setTextColor(...theme.watermark);
      pdf.setFont("times", "bold");
      pdf.setFontSize(46);
      pdf.text(booking.watermark === "pattern-watermark" ? "MENU" : booking.company.name || "MENU", pageWidth / 2, 430, {
        align: "center",
        angle: -18
      });
    }

    pdf.setDrawColor(...theme.border);
    pdf.setLineWidth(0.65);
    pdf.rect(36, 36, pageWidth - 72, pageHeight - 72);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(77, 67, 58);
    pdf.text(`Page ${pageIndex + 1}`, pageWidth / 2, pageHeight - 42, { align: "center" });
  }

  function textLines(text, x, y, width, lineHeight, options = {}) {
    const lines = pdf.splitTextToSize(String(text || ""), width);
    pdf.text(lines, x, y, options);
    return y + lines.length * lineHeight;
  }

  function renderCover(page) {
    let y = 86;
    pdf.setFont("times", "bold");
    pdf.setFontSize(30);
    pdf.setTextColor(...titleColor);
    y = textLines(booking.company.name || "Company", pageWidth / 2, y, contentWidth - 48, 34, { align: "center" });

    if (booking.company.phone || booking.company.person) {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.setTextColor(77, 67, 58);
      pdf.text([booking.company.person, booking.company.phone].filter(Boolean).join("  |  "), pageWidth / 2, y + 10, { align: "center" });
      y += 18;
    }

    pdf.setDrawColor(...theme.accent);
    pdf.setLineWidth(0.7);
    pdf.line(112, y + 12, pageWidth - 112, y + 12);
    y += 70;

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(20);
    pdf.setTextColor(...titleColor);
    pdf.text(page.title, pageWidth / 2, y, { align: "center" });
    y += 20;
    y += 18;

    const details = [
      ["Date", dateRangeDisplay(booking.event.start, booking.event.end)],
      ["Venue", booking.event.venue]
    ].filter((item) => item[1]);
    const boxWidth = 218;
    const boxHeight = 64;
    details.forEach(([label, value], index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const x = margin + col * (boxWidth + 28);
      const boxY = y + row * (boxHeight + 16);
      pdf.setFillColor(255, 253, 248);
      pdf.setDrawColor(...lightBorder);
      pdf.setLineWidth(0.45);
      pdf.roundedRect(x, boxY, boxWidth, boxHeight, 6, 6, "FD");
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(9);
      pdf.setTextColor(...theme.section);
      pdf.text(label.toUpperCase(), x + 14, boxY + 20);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(11);
      pdf.setTextColor(...theme.text);
      pdf.text(pdf.splitTextToSize(value, boxWidth - 28), x + 14, boxY + 40);
    });
  }

  function renderMenu(page) {
    pdf.setFont("times", "bold");
    pdf.setFontSize(26);
    pdf.setTextColor(...titleColor);
    pdf.text(booking.company.name || "Company", margin, 82);

    const companySubline = companyMenuSubline(booking);
    if (companySubline) {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);
      pdf.setTextColor(77, 67, 58);
      pdf.text(pdf.splitTextToSize(companySubline, 260), margin, 100);
    }

    pdf.setFont("times", "bold");
    pdf.setFontSize(22);
    pdf.setTextColor(...titleColor);
    const menuMeta = page.meta.filter((meta) => ![booking.company.name, booking.company.phone].includes(meta)).join(" | ");
    pdf.text(page.eventLabel || page.title, pageWidth - margin, 78, { align: "right" });
    if (menuMeta) {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(9);
      pdf.setTextColor(74, 58, 45);
      pdf.text(pdf.splitTextToSize(menuMeta, 230), pageWidth - margin, 98, { align: "right" });
    }

    pdf.setDrawColor(...theme.accent);
    pdf.setLineWidth(0.85);
    pdf.line(margin, 122, pageWidth - margin, 122);

    const chips = page.chips?.length ? page.chips : menuMeta ? [menuMeta] : [];
    let chipX = margin;
    let chipY = 146;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    chips.forEach((chip) => {
      const text = String(chip);
      const chipWidth = Math.min(pdf.getTextWidth ? pdf.getTextWidth(text) + 20 : text.length * 5.2 + 20, contentWidth);
      if (chipX + chipWidth > pageWidth - margin) {
        chipX = margin;
        chipY += 24;
      }
      pdf.setFillColor(255, 253, 248);
      pdf.setDrawColor(...lightBorder);
      pdf.setLineWidth(0.45);
      if (pdf.roundedRect) pdf.roundedRect(chipX, chipY - 13, chipWidth, 20, 10, 10, "FD");
      else pdf.rect(chipX, chipY - 13, chipWidth, 20, "FD");
      pdf.setTextColor(74, 53, 36);
      pdf.text(text, chipX + 10, chipY);
      chipX += chipWidth + 8;
    });

    const itemCount = page.sections.reduce((count, section) => count + section.items.length + (section.subSections ?? []).reduce((subCount, subSection) => subCount + subSection.items.length, 0), 0);
    const columns = page.sections.length > 1 || itemCount > 12 ? 2 : 1;
    const gap = 30;
    const colWidth = columns === 2 ? (contentWidth - gap) / 2 : contentWidth;
    const startY = chipY + 32;
    const yPositions = [startY, startY];

    let activeColumn = 0;
    let activeColumnHeight = 0;
    page.sections.forEach((section, index) => {
      const sectionHeight = estimateSectionHeight(section, columns);
      if (columns === 2 && activeColumn === 0 && index > 0 && activeColumnHeight + sectionHeight > 590) {
        activeColumn = 1;
        activeColumnHeight = 0;
      }
      const col = columns === 1 ? 0 : activeColumn;
      const x = margin + col * (colWidth + gap);
      let y = yPositions[col];

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(12);
      pdf.setTextColor(...theme.section);
      pdf.text((section.title || "Menu").toUpperCase(), x, y);
      pdf.setDrawColor(...lightBorder);
      pdf.setLineWidth(0.35);
      pdf.line(x, y + 5, x + colWidth, y + 5);
      y += 18;

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(11);
      pdf.setTextColor(...theme.text);
      section.items.forEach((item) => {
        const lines = pdf.splitTextToSize(item, colWidth - 16);
        pdf.text("\u2022", x, y);
        pdf.text(lines, x + 12, y);
        y += lines.length * 13.5 + 3;
      });
      (section.subSections ?? []).forEach((subSection) => {
        y += 5;
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(10.5);
        pdf.setTextColor(...titleColor);
        pdf.text(subSection.title || "Sub Section", x + 10, y);
        y += 13;
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);
        pdf.setTextColor(...theme.text);
        subSection.items.forEach((item) => {
          const lines = pdf.splitTextToSize(item, colWidth - 26);
          pdf.text("\u2022", x + 10, y);
          pdf.text(lines, x + 22, y);
          y += lines.length * 13.5 + 3;
        });
      });
      yPositions[col] = y + 10;
      activeColumnHeight += sectionHeight;
    });
  }

  pages.forEach((page, pageIndex) => {
    if (pageIndex > 0) pdf.addPage();
    frame(pageIndex);
    if (page.type === "cover") renderCover(page);
    else renderMenu(page);
  });

  return pdf;
}

function templateTheme(template) {
  const accent = templateRgb(template);
  const themes = {
    classic: { paper: [255, 250, 240], company: [31, 23, 18], section: [11, 91, 82], border: [111, 43, 31], softBorder: [176, 138, 83], text: [31, 25, 21], watermark: [226, 211, 190] },
    "premium-wedding": { paper: [255, 247, 248], company: [44, 25, 29], section: [98, 66, 16], border: [126, 45, 65], softBorder: [184, 128, 140], text: [35, 27, 27], watermark: [237, 216, 222] },
    corporate: { paper: [248, 251, 253], company: [24, 38, 52], section: [35, 54, 72], border: [37, 75, 105], softBorder: [146, 170, 190], text: [28, 34, 40], watermark: [224, 233, 240] },
    "simple-print": { paper: [255, 255, 255], company: [18, 18, 18], section: [38, 38, 38], border: [34, 34, 34], softBorder: [130, 130, 130], text: [20, 20, 20], watermark: [235, 235, 235] },
    "festival-special": { paper: [255, 248, 237], company: [46, 26, 12], section: [11, 91, 82], border: [143, 71, 19], softBorder: [184, 129, 62], text: [34, 25, 18], watermark: [236, 219, 193] }
  };
  return { accent, ...(themes[template] || themes.classic) };
}

function pdfRgb(rgb) {
  return rgb.map((channel) => (channel / 255).toFixed(3).replace(/0+$/, "").replace(/\.$/, "")).join(" ");
}

function textCommand(text, x, y, size = 11, font = "F1", color = null) {
  return [color ? `${color} rg` : "", "BT", `/${font} ${size} Tf`, `${x} ${y} Td`, `(${pdfSafe(text)}) Tj`, "ET"].filter(Boolean).join("\n");
}

function lineCommand(x1, y1, x2, y2, width = 0.8, color = "0.75 0.78 0.80") {
  return `${color} RG\n${width} w\n${x1} ${y1} m\n${x2} ${y2} l\nS`;
}

function rectCommand(x, y, width, height, stroke = "0.70 0.73 0.76", fill = null, lineWidth = 0.8) {
  if (fill) return `${fill} rg\n${stroke} RG\n${lineWidth} w\n${x} ${y} ${width} ${height} re\nB`;
  return `${stroke} RG\n${lineWidth} w\n${x} ${y} ${width} ${height} re\nS`;
}

function createPdfBytes(pages, booking) {
  const objects = [];
  const addObject = (body) => {
    objects.push(body);
    return objects.length;
  };

  const fontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const boldFontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
  const pageIds = [];
  const theme = templateTheme(booking.template);
  const accent = pdfRgb(theme.accent);
  const titleColor = pdfRgb(darkenRgb(theme.accent));
  const sectionColor = pdfRgb(theme.section);
  const paper = pdfRgb(theme.paper);
  const textColor = pdfRgb(theme.text);
  const mutedText = "0.302 0.263 0.227";
  const lightBorder = "0.843 0.765 0.643";

  pages.forEach((page, pageIndex) => {
    const commands = [
      rectCommand(0, 0, 595, 842, paper, paper, 0),
      rectCommand(36, 36, 523, 770, accent, null, 0.65),
      lineCommand(56, 742, 539, 742, 0.7, accent)
    ];

    if (booking.watermark !== "none") {
      commands.push(textCommand(booking.watermark === "pattern-watermark" ? "MENU" : booking.company.name, 180, 430, 42, "F2", "0.92 0.94 0.92"));
    }

    let y = 762;
    commands.push(textCommand(page.type === "cover" ? booking.company.name || "Company" : page.title, 56, y, page.type === "cover" ? 24 : 20, "F2", titleColor));
    y -= 26;
    if (page.type === "cover") {
      commands.push(textCommand([booking.company.person, booking.company.phone].filter(Boolean).join("  |  "), 190, y, 10, "F2", mutedText));
      if (booking.company.phone || booking.company.person) y -= 16;
      commands.push(textCommand(page.title, 56, y, 18, "F2", titleColor));
      y -= 24;
    }
    page.meta.forEach((meta) => {
      wrapPdfText(meta, 72).forEach((line) => {
        commands.push(textCommand(line, 56, y, 10, "F1", mutedText));
        y -= 14;
      });
    });

    y -= 12;
    const itemCount = page.sections.reduce((count, section) => count + section.items.length + (section.subSections ?? []).reduce((subCount, subSection) => subCount + subSection.items.length, 0), 0);
    const columns = page.type === "menu" && (page.sections.length > 1 || itemCount > 12) ? 2 : 1;
    const xPositions = columns === 2 ? [56, 308] : [56];
    const yPositions = columns === 2 ? [y, y] : [y];
    const textWidth = columns === 2 ? 34 : 68;

    let activeColumn = 0;
    let activeColumnHeight = 0;
    page.sections.forEach((section, sectionIndex) => {
      const sectionHeight = estimateSectionHeight(section, columns);
      if (columns === 2 && activeColumn === 0 && sectionIndex > 0 && activeColumnHeight + sectionHeight > 590) {
        activeColumn = 1;
        activeColumnHeight = 0;
      }
      const column = columns === 1 ? 0 : activeColumn;
      const x = xPositions[column];
      let columnY = yPositions[column];
      if (columnY < 120) return;
      commands.push(lineCommand(x, columnY + 10, x + (columns === 2 ? 220 : 483), columnY + 10, 0.35, lightBorder));
      commands.push(textCommand(section.title, x, columnY, 14, "F2", sectionColor));
      columnY -= 19;
      section.items.forEach((item) => {
        wrapPdfText(item, textWidth).forEach((line, index) => {
          commands.push(textCommand(`${index === 0 ? "\u2022 " : "  "}${line}`, x + 16, columnY, 12, "F1", textColor));
          columnY -= 17;
        });
      });
      (section.subSections ?? []).forEach((subSection) => {
        columnY -= 5;
        commands.push(textCommand(subSection.title || "Sub Section", x + 10, columnY, 11, "F2", titleColor));
        columnY -= 17;
        subSection.items.forEach((item) => {
          wrapPdfText(item, textWidth - 4).forEach((line, index) => {
            commands.push(textCommand(`${index === 0 ? "\u2022 " : "  "}${line}`, x + 26, columnY, 12, "F1", textColor));
            columnY -= 17;
          });
        });
      });
      yPositions[column] = columnY - 8;
      activeColumnHeight += sectionHeight;
    });

    commands.push(textCommand(`Page ${pageIndex + 1}`, 500, 56, 9, "F1", mutedText));
    const stream = commands.join("\n");
    const contentId = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(
      `<< /Type /Page /Parent 0 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontId} 0 R /F2 ${boldFontId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  });

  const pagesId = addObject(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);
  const catalogId = addObject(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

  pageIds.forEach((pageId) => {
    objects[pageId - 1] = objects[pageId - 1].replace("/Parent 0 0 R", `/Parent ${pagesId} 0 R`);
  });

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((body, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return pdf;
}

function downloadBookingPdf(booking) {
  const blob = createPdfBlob(booking);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const fileName = `${booking.event.name || "menu"}.pdf`.replace(/[^a-z0-9.-]+/gi, "-").toLowerCase();
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function createPdfBlob(booking) {
  const jsPdf = makeJsPdf(booking);
  if (jsPdf) return jsPdf.output("blob");
  return new Blob([createPdfBytes(bookingPdfPages(booking), booking)], { type: "application/pdf" });
}

function bind() {
  document.querySelectorAll("[data-route]").forEach((button) =>
    button.addEventListener("click", () => {
      route = button.dataset.route;
      render();
    })
  );
  document.querySelectorAll("[data-field]").forEach((input) =>
    input.addEventListener("input", () => {
      const map = {
        "company-name": ["company", "name"],
        "person-name": ["company", "person"],
        phone: ["company", "phone"],
        "event-name": ["event", "name"],
        "start-date": ["event", "start"],
        "end-date": ["event", "end"],
        "approximate-members": ["event", "members"],
        venue: ["event", "venue"]
      };
      const [group, prop] = map[input.dataset.field] || [];
      if (group) state.current[group][prop] = input.value;
      saveState();
      refreshPreview();
    })
  );
  document.querySelectorAll("[data-select]").forEach((select) =>
    select.addEventListener("change", () => {
      state.current[select.dataset.select] = select.value;
      saveState();
      render();
    })
  );
  document.querySelectorAll("[data-menu][data-prop]").forEach((input) =>
    input.addEventListener("input", () => {
      state.current.menus[Number(input.dataset.menu)][input.dataset.prop] = input.value;
      saveState();
      if (input.dataset.prop === "name") {
        input.closest(".panel")?.querySelector("h2")?.replaceChildren(input.value || "Event Menu");
      }
      refreshPreview();
    })
  );
  document.querySelectorAll("[data-section-prop]").forEach((input) =>
    input.addEventListener("input", () => {
      const section = state.current.menus[Number(input.dataset.menu)].sections[Number(input.dataset.section)];
      if (input.dataset.sectionProp === "items") section.items = parseItemLines(input.value);
      else if (input.dataset.sectionProp === "subSections") section.subSections = parseSubSections(input.value);
      else section.name = input.value;
      saveState();
      refreshPreview();
    })
  );
  document.querySelectorAll("[data-action]").forEach((button) =>
    button.addEventListener("click", () => actions[button.dataset.action]?.())
  );
  document.querySelectorAll("[data-add-section]").forEach((button) =>
    button.addEventListener("click", () => {
      state.current.menus[Number(button.dataset.addSection)].sections.push({ name: "Other", items: [""], subSections: [] });
      saveState();
      render();
    })
  );
  document.querySelectorAll("[data-delete-section]").forEach((button) =>
    button.addEventListener("click", () => {
      const [menuIndex, sectionIndex] = button.dataset.deleteSection.split(":").map(Number);
      state.current.menus[menuIndex].sections.splice(sectionIndex, 1);
      saveState();
      render();
    })
  );
  document.querySelectorAll("[data-delete-menu]").forEach((button) =>
    button.addEventListener("click", () => {
      state.current.menus.splice(Number(button.dataset.deleteMenu), 1);
      saveState();
      render();
    })
  );
  document.querySelectorAll("[data-open]").forEach((button) =>
    button.addEventListener("click", () => {
      state.current = structuredClone(state.bookings[Number(button.dataset.open)]);
      route = "builder";
      render();
    })
  );
  document.querySelectorAll("[data-copy]").forEach((button) =>
    button.addEventListener("click", () => {
      state.current = structuredClone(state.bookings[Number(button.dataset.copy)]);
      state.current.event.name += " Copy";
      route = "builder";
      render();
    })
  );
  document.querySelectorAll("[data-delete]").forEach((button) =>
    button.addEventListener("click", () => {
      state.bookings.splice(Number(button.dataset.delete), 1);
      saveState();
      render();
    })
  );
}

const actions = {
  new() {
    state.current = initialBooking();
    route = "builder";
    saveState();
    render();
  },
  save() {
    state.bookings.unshift(structuredClone(state.current));
    saveState();
    route = "dashboard";
    render();
  },
  download() {
    downloadBookingPdf(state.current);
  },
  "add-menu"() {
    state.current.menus.push({
      date: state.current.event.start || "2024-07-19",
      time: "",
      name: "Dinner",
      guests: "",
      sections: [{ name: "Main", items: [""], subSections: [] }]
    });
    saveState();
    render();
  },
  "add-dish"() {
    const input = document.querySelector("[data-new-dish]");
    if (input?.value.trim()) state.dishes.push(input.value.trim());
    saveState();
    render();
  }
};

render();
