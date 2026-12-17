---
title: How do I check a document by scanning?
topic: documents
screens: [documents.window.scan_check, documents.view.receipt, documents.view.receipt_invoice, documents.view.import_invoice, documents.view.delivery, documents.view.invoice, documents.view.writeoff, documents.view.transfer]
module: null
top: false
related: [skeniraj-stavki, vnesi-priemnica, seriski-broevi, nov-proizvod]
---
<!-- English translation of src/content/help/proveri-so-skeniranje.md. Translate again when that file changes. -->

When the goods arrive or when you pack them for the customer, you can scan them and see whether they match the document: what is missing and what is extra.

The **Check by scanning** button is at the top of the document. It is on a goods receipt, receipt invoice, import invoice, dispatch note, invoice, write-off and transfer, both when the document is a draft and when it is issued. A document without goods (only services) does not have the button.

1. Open the document and click **Check by scanning**.
2. The cursor is in the **Code** field. Scan the products one after another. The reader presses Enter by itself; if you type the code by hand, press Enter. With **Scan with the camera** next to the field, you scan with the phone's camera: the window reads code after code, each code counts the same as one scanned with a reader, and what happened is written in the window.
3. Each product from the document is in its own row, with the **Scanned** and **On the document** columns. The **Status** column says “Complete”, how many are missing or how many are extra.
4. At the top there is a short summary: whether everything is complete, or for how many products something is missing or extra.

If the same product is on two or more lines, they are checked together, in one row. The quantities are added up, and under the name it says how many lines the row is from.

You scan a barcode, an extra barcode or a product code: that is one piece. A QR code from a box adds the whole quantity of the box.

## Serial numbers
If the serial numbers are written on the line, the check is by number. Scan the serial number of each piece. Each scanned number gets a ✓ in the row. A number of the same product that is not on the document is written under the row as extra.

The barcode of such a product does not count. The app reminds you to scan the serial number.

If some of the pieces have no serial number (on a goods receipt that is allowed), the product is counted by quantity.

## What is not on the document
A product you scan that is not on the document appears under the table, under **Scanned but not on the document**.

An unknown code appears under **Unknown codes**. If you may change products, the **Add to a product** and **New product** buttons are here, and under them similar products with **This is it** (products whose code, barcode or name contains the code). Once you add the code to a product, all its scans count for that product.

If the check cannot ask the server (for example, there is no connection), that is written next to the field. The code is then not counted, so scan it again.

When the scan is extra, unknown or not on the document, a short sound plays, if the browser allows it.

## The scanned quantities on a draft
On a goods receipt or dispatch note that is still a draft, the window also has the **Apply the scanned quantities** button.

1. Scan the goods.
2. Click **Apply the scanned quantities**. The app first says which lines will get the scanned quantity and what does not change.
3. Click **Apply**. The window closes and **Edit** opens on the document, with the scanned quantities in the lines.
4. Check the lines and click **Save**. Until then nothing is saved.

Only the quantities of the lines already on the document change. These do not change:
- a product that was not scanned at all: the line stays as it is;
- a product that is on two or more lines: correct it by hand;
- a product whose pieces are named by serial number: its quantity follows the numbers.

A product that is not on the document is not added.

## The end of the check
With **Copy as text**, the result is copied, so you can paste it into a message or a note. With **Print**, the result is printed on a separate sheet: each product with the scanned quantity, the quantity on the document and the status, then what is not on the document and the unknown codes. Only the sheet is printed, not the document behind the window. With **Scan again**, the count starts from zero.

The count exists only while the window is open. If you have scanned and click **Close** or ✕, the app asks first. **Continue** closes the window, **Cancel** takes you back to the count.

> **Important**
> The check itself changes nothing: neither the stock nor the lines of the document. The lines change only when you click **Save** in **Edit**, on a draft with **Apply the scanned quantities** or by hand.
