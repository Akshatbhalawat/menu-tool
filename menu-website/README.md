# Menu PDF Builder

Browser-first menu PDF builder for catering event bookings. The first version creates one English PDF with a cover page, multiple event menus, reusable dishes and sections, saved bookings, templates, watermarks, live preview, and direct download.

## Commands

```bash
npm install
npm run dev
npm run build
```

## Running Without Install

The static fallback runs with only Node.js:

```bash
npm run dev
```

If the environment blocks local server sockets, open `public/index.html` directly in a browser.

If `npm install` appears to hang, check registry access:

```bash
npm ping
```

`ENOTFOUND registry.npmjs.org` means DNS/network/proxy access is blocking package install, not the app startup.

## Scope

Included: public access, local saved records, reusable food library, settings defaults, preview, and PDF download.

Excluded from v1: login, customer approval links, costing, bilingual output, automatic translation, spreadsheet import, and mobile app.
