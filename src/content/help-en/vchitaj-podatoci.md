---
title: How do I bring in products, stock and partners from my old program?
topic: dataimport
screens: [dataimport.settings]
module: null
top: false
related: [podatoci-za-firmata, pochetna-sostojba]
---
<!-- English translation of src/content/help/vchitaj-podatoci.md. Translate again when that file changes. -->

You do not have to type products, stock and partners one by one. Export them from the old program to Excel (.xls or .xlsx) or .csv and import them in **Settings** → **Import data** — an "Excel" file that old programs save as a web page is read too. Nothing is written until you have seen the preview.

At the top of the screen are the three steps, in the order that is easiest: 1. **Products**, 2. **Opening stock**, 3. **Customers and suppliers**. Click the step you are doing; under the steps it says what it imports.

1. At the top right, click your name, then **Settings**.
2. Click **Import data**.
3. Click the step (or in **What to import**, choose **Partners** or **Products**).
4. Under **File**, choose the Excel file. If you do not have one, click **Download template** and fill it in.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/600"><img src="/help-img/en/settings-vchitaj.webp" alt="Import data" width="1280" height="600" loading="lazy" decoding="async"><span class="shot-ring" style="left:3.83%;top:69.02%;width:7.89%;height:6.50%"></span><span class="shot-tag is-above is-right" style="bottom:30.98%;left:7.77%">Click here</span></span><figcaption>Import data</figcaption></figure>

5. **Columns** opens: for each column of the file, the **Field in the app** it goes into is already chosen. Fix the wrong ones. Leave a column you do not need on **— do not import —**. The choice is remembered for next time.
6. Click **Preview**.
7. **Preview** shows how many records are **New**, **Changed**, **Unchanged** and **Rejected**. For the rejected ones, **Details** says why (for example "no code").
8. If it is all right, click **Import** and confirm.

Records are recognized by **Code**. If you import the file again, an existing partner or product with the same code is updated, not made twice. An empty cell for VAT or unit of measure does not change them on an existing product. A new product without them gets 18 % VAT and the unit of measure **pcs**.

For the preview, you must be able to see the partners or products you are importing. A partner's bank account, payment term and credit limit are shown and written only if you have the **View payments & debt** permission. Without it, those columns are not imported, and **Details** says why.

For products, categories and brands the app does not have are created if **Create the categories and brands the app does not have yet** is ticked.

## What the file does not say
If the file has no column for something, the program asks once for the whole file, in the **For the whole file** section:
- **The partners in this file are** — Customers, Suppliers or Both customers and suppliers. If the file has a "Type" column (Customer / Supplier / Both), the column applies.
- **VAT for every product in the file** — for example 5 % for a price list "For 5% tax". If the file has a "VAT" column, the column applies.

A "Resource" or "Type" column (Item / Service) imports the services as services, without stock.

## Alternate barcodes
A product can have several barcodes: one main barcode (the **Barcode** column) and up to 20 alternate ones (the **Alternate barcodes** column). In one cell, write all the alternate ones, separated by a semicolon, a comma or a new line in the cell. A space does not separate them.

- A new product gets all the barcodes from the cell.
- On an existing product, the barcodes from the cell are added to the ones it has. No barcode entered on the product is deleted. An empty cell changes nothing.
- One code belongs to one product. A barcode that another product already has (as a barcode or as a code), or that is repeated in the file, rejects the row. **Details** says which code. A row is also rejected when the product would have more than 20 alternate barcodes, or when an alternate one is the same as the main one.
- A barcode of 8, 12 or 13 digits with a wrong last (check) digit is only a note in **Details**, together with the code that is most likely correct. The row is still imported.

After that, the product is found by each of its barcodes, in the search at the top too.

## Opening stock
Importing products does not set the stock. That is step 2. **Opening stock**, from the stock list. Click **Check first** — the program shows how many rows and what value will go in, without entering anything. If it is all right, click **Set opening balance**. The serial numbers and the batches with their expiry dates come in with the same file, in the **Serial numbers**, **Batch** and **Expiry** columns. They are not written on the product, only on the opening stock. Each product gets an opening balance only once. The opening stock can be entered until you click **Finish setup**, also when you have already issued documents — see [How do I enter my opening stock when I start with the app?](../pochetna-sostojba/).

## Finish setup
Until then, the opening balance can be entered even when you are already issuing invoices — for example, if you finish the stocktake a few days after you start. When everything is entered, click **Finish setup** and confirm. After that the opening balance can no longer be entered; corrections go through **Adjustment** and the usual documents. Only "Start over", which deletes all documents, opens it again.

## Fill from UJP
In the **Fill from UJP** section, click **Fill from UJP**. For every partner with a tax number, the app fetches the official name, address and whether they are registered for VAT. For this, the company needs an EPDD ID entered in **Company**. Where they differ, the UJP (Public Revenue Office) data replaces yours. A partner that has no VAT number in UJP will no longer have a VAT number on invoices, even if you entered one. The app asks first, and records every change in a list you can download.

All past imports are in **Past imports**. With **Download** you get the list of what was changed.
