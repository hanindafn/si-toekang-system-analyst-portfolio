# Interactive Demo Guide

## Run locally

Open index.html in a modern browser. No installation, database, or backend is required. The demo uses HTML, CSS and JavaScript.

## Walk through the process

1. Start on the admin dashboard and review the sample report counts.
2. Open the account menu in the top right and switch the role to Pelapor and select Tambah Laporan.
3. Choose a building, date, damage type and priority. Enter a description and optionally attach an image up to 2 MB.
4. Save and open the report list. The new report starts at Menunggu.
5. Switch to Admin, open Tindak lanjut and add a follow-up for the report.
6. Choose a technician, enter the repair details and select a status. For Selesai, provide an end date.
7. Return to Dashboard or Laporan to see the updated status.
8. Use the reference data pages to create, view, edit or remove records. Records referenced elsewhere cannot be removed until their references are removed.
9. Select Reset demo to restore the initial sample data.

## Demo behavior

All changes and optional images are held in page memory. Reloading or closing the page discards them. Role selection is a simulation for exploring workflows. The demo does not connect to the Laravel application or a database. Names and locations are fictional.

The demo simplifies the original workflow to one follow-up record per report. It is a portfolio representation and has not been validated as a production implementation.

## Publish with GitHub Pages

Place the portfolio files in the repository root. In the repository Settings, open Pages and choose deployment from a branch, then select the branch and root directory. After GitHub publishes the site, append /demo/ to the Pages address to open the demo. The README also links to demo/index.html for local browsing and repository navigation.

The interface follows the original Filament layout using the project logo, grouped sidebar, role colors, dashboard cards and full-page forms. The demo uses a static recreation of the layout.
