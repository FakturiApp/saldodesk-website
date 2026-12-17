---
title: How do I enter the lines with a barcode reader?
topic: documents
screens: [documents.new.invoice, documents.new.delivery, documents.new.offer, documents.new.proforma, documents.new.fiscal_sale, documents.new.export_invoice, documents.new.receipt, documents.new.receipt_invoice, documents.new.import_invoice, documents.new.transfer, documents.new.writeoff, documents.new.adjustment]
module: null
top: false
related: [napravi-faktura, vnesi-priemnica, seriski-broevi, nov-proizvod, popis]
---
<!-- English translation of src/content/help/skeniraj-stavki.md. Translate again when that file changes. -->

With a barcode reader, the lines are entered in the same **Product** field where you type the next product: the empty row at the bottom of the lines.

1. Click in the **Product** field of the empty row.
2. Scan the barcode with the reader (or type the barcode and press Enter right away).
3. If the product is not on the document yet, it fills the row with quantity 1, with the price and discount as if you had chosen it by hand. A new empty row opens, and the cursor goes to its **Product** field, so you can scan the next product right away.
4. If the product is already on the document, the quantity of its last line goes up by 1. The empty row stays empty, and the cursor stays in it.
5. Under the lines it says what happened, for example “+1 Coffee 500 g, now 3 pcs”.

The field recognizes the main barcode, the extra barcodes and the product code. The QR code for a box adds as many pieces as there are in the box.

If you choose the product from the list (with a click, or with the arrows and Enter), the cursor goes to **Qty**, as before. If the cursor is in the quantity or the price, the reader types there. First click in the **Product** field of the empty row.

Enter in the **Product** field never issues the document.

## With a camera
Under the lines, next to **+ add line**, there is **Scan with the camera**. The camera window stays open and reads code after code. Each code it reads goes into the empty row, the same as if you had scanned it with a reader. What the last read did is written in the window. The same code once more: move the camera away from it for a moment, then bring it back. When you are done, click **Close**.

## Serial numbers

On an invoice, dispatch note, fiscal receipt, write-off or transfer, you can scan the sticker with the serial number. The device is added to the line of its product, and the quantity goes up if needed. If the device is already on the document, is not in stock or is in another warehouse, that is written under the lines and nothing is added.

On a goods receipt and the other documents that bring goods in, the serial number is entered in the field under the product. Scanning on the empty row only tells you that it is a serial number.

## An unknown code

If the code is not on any product, under the lines it says that it is unknown, and the app beeps briefly. Then you can:

- **Add to a product**: choose the product and click **Add**. The code becomes its extra barcode, and the product is added to the document. Next time it is recognized by itself.
- **This is it**: under the message, similar products are shown, those whose code, barcode or name contains the code (for “12345” it finds “k12345”). Click next to the right one. It is the same as **Add to a product**, only without asking.
- **New product**: a new product opens with the code already in **Barcode**. On an invoice it opens in a new tab, so that you do not lose the lines; once you save it, scan the code again. On a goods receipt, a supplier's invoice and an import invoice, the small window for a new product opens, and the product is added to the document right away.

Only a user who may change products sees these options. A code that another product already has cannot be added.

If the code is on a document, a service ticket or a machine, under the lines it says what it is and nothing is added.
