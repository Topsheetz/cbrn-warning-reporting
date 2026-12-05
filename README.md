# CBRN Warning and Reporting

A field tool for CBRN 1 to 6 reports, ATP-45 hazard plots, a status board and an incident log, built as a single web app that installs on PC, Android and iPhone and works with no network.

**Open the app:** https://topsheetz.github.io/cbrn-warning-reporting/

## Install it

Open the link once while online, then:

| Device | How |
|---|---|
| **Windows or Mac (Chrome or Edge)** | Click the install icon at the right of the address bar, or menu, then **Install CBRN Warning and Reporting**. |
| **Android (Chrome)** | Menu (three dots), then **Install app** or **Add to Home screen**. |
| **iPhone or iPad (Safari)** | Share button, then **Add to Home Screen**. |

It then opens from its own icon and runs fully offline.

## Updates

When a new version is published here, the app shows **Update available** the next time it is opened with a network connection. Tap **Update now**. Incidents, logs and settings stay on the device.

## Your data stays on your device

Everything you enter is kept only in that device's browser storage. Nothing is sent to GitHub or anywhere else. Clearing the browser's site data, or uninstalling the app, deletes it, so use **File, Save all data** after each incident.

## What it does

- Log-first entry: plain-text log entries (typed or dictated) are read into the report fields, with changes shown for review and a revert for the last applied entry.
- Several incidents at once, each on its own tab labelled with its ISN.
- CBRN 1 to 6 reports in ATP-45 format, MGRS throughout, with a converter for other location formats.
- ATP-45 chemical, biological, radiological and nuclear hazard areas, including moving releases, earliest arrival lines, and decon and colpro sites.
- Weather import from CDR and EDR messages.
- Status board, Google Earth (KML), Google My Maps (CSV) and Excel exports.

## Limits

For training and exercise use. It has not been accredited for operational use or for classified or protected information. Hazard predictions follow ATP-45(F) Version 2 and CAF CBRN defence publications as interpreted by this tool. Check them against the publications and your chain of command.

## Publishing a new version

1. Edit `src/index.html`.
2. Run `node build.js`.
3. Commit and push. GitHub Pages republishes within a few minutes.
