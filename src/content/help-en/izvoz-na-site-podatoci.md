---
title: How do I export all the company's data?
topic: settings
screens: [dataimport.settings]
refusals: [company_export.owner_only, company_export.wrong_password, company_export.too_many, company_export.busy, company_export.not_ready, company_export.expired, company_export.not_found, company_export.interrupted, company_export.disk_full, company_export.failed]
module: null
top: false
related: [vchitaj-podatoci]
---
<!-- English translation of src/content/help/izvoz-na-site-podatoci.md. Translate again when that file changes. -->

The company's data is yours. With “Export all the data” you get one ZIP with all the company's records: documents, partners, products, stock, payments, history, settings and attachments.

The files open without SaldoDesk too:
- `pregled.xlsx` - the company as you read it: partners, products and stock, documents with their lines, payments.
- One CSV file for every table, with all the columns.
- `datoteki` - the attachments and pictures, each in a file of its own.
- `PROCITAJ.txt` - what is in each file and how to read it.

Passwords, PINs and connection keys are not exported. The export changes nothing in the app.

Only the company's main administrator can do this.

1. At the top right, click your name, then **Settings**.
2. Click **Import data**.
3. At the bottom is **Export all the data**. Click the button.
4. In **Your password**, enter your password and click **Export**.
5. It says “Being made…”. Wait a few minutes. You can also close the page - the export goes on on the server.
6. When it says “Ready”, click **Download**. The ZIP is saved in the downloads folder.

Under the button are the last five exports: who asked for it, when, how big it is and whether it has been downloaded. An export that SaldoDesk asked for (for example when the company leaves) says “asked by: SaldoDesk”.

> **Important**
> A finished export can be downloaded for 7 days. After that the file is deleted, so ask for a new export.

The export works also when the company may only read (for example, an unpaid or ended subscription). On a computer that works without a connection to the server, the section is not there - the export is made on the server.

## When it does not work
- “Wrong password.” - enter your password again. After several wrong tries, wait a little.
- “At most three exports a day - try again tomorrow.” - the company has already asked for three exports today. Download the last finished one.
- “The company's data export is already being made…” - wait for the previous one to finish.
- “The download time of this export is over…” - 7 days have passed. Ask for a new export.
- “The export was cut off twice…” or “The export failed because of a server error.” - ask for a new export. If it fails again, contact support.
- “There is not enough space on the server for the export…” - contact support.
- The section is not there: your account is not the company's main administrator.
