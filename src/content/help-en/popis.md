---
title: How do I do a stocktake?
topic: documents
screens: [documents.new.stocktake, documents.view.stocktake, documents.window.stocktake_refs, documents.window.stocktake_serials]
refusals: [document.stocktake_units_left, document.stocktake_counted_again]
module: null
top: false
related: [trebovanje-nivelacija-otpis, prenos-megju-magacini, popisni-preseci]
---
<!-- English translation of src/content/help/popis.md. Translate again when that file changes. -->

With a stocktake you count the goods in one warehouse. The app compares what you counted with what it has on record, and fixes the differences by itself. While the stocktake is running, sales can go on.

## Start
1. At the top, click **Documents**, then **Internal**.
2. Click **Stocktake**, then the blue “+” button. **New stocktake** opens.
3. If the company has several warehouses, choose in **Warehouse** which one you are counting. Check the **Date**.
4. In **Products on the sheet**, choose which products go on the sheet:
   - **In stock**: the products that are in the warehouse (this is the default).
   - **All products**: all of the company's products, including those not in the warehouse (with 0). Services are not on the sheet.
5. Click **New stocktake**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/600"><img src="/help-img/buy-popis-nov.webp" alt="Starting a new stocktake" width="1280" height="600" loading="lazy" decoding="async"><span class="shot-ring" style="left:55.70%;top:54.09%;width:7.99%;height:6.00%"></span><span class="shot-tag is-above is-left" style="bottom:45.91%;right:40.31%">Click here</span></span><figcaption>Starting a new stocktake</figcaption></figure>

The sheet opens. **In system** shows how much there is according to the app.

A warehouse that also counts machines rented out to customers (for example M4 Rental) expects only the machines that stand in it. Those at customers are not in **In system**. Next to the number it says “at clients N”, so you know they are not missing, and after the stocktake the stock counts them too. A machine that comes back while you are counting is not written off: the app adds it as if it arrived after the count. The same goes for a machine from the old program whose contract ended and that is waiting for **Returned** or **Passed to the client**: the stocktake does not expect it, and next to the number it says “contract ended N”.

## Counting
6. In **Counted qty**, enter how much you really counted. An empty field means “not counted yet”. If there isn't a single piece on the shelf, enter 0.
7. You look for a product in the **Search…** field, by code, name or barcode. **Only uncounted** shows only the products that are not counted yet.
8. With a barcode reader: in **Scanning**, scan the codes, one per line (“code quantity” works too), then click **Add scanned**.
9. Click **Save this page** often. With **Next** and **Previous** you go to another page, and the page you leave is saved.

If you scan a product that isn't on the sheet, it is added to the stocktake and counted. At the top it says “Added to the stocktake:” and its code. “The code … is not known” means the code isn't on any product, or it is on a service. It isn't counted. If the code belongs to a product that just doesn't have that barcode, click **Add to a product** next to the code, choose the product and click **Add**: the code becomes its extra barcode and goes back into the **Scanning** field, then click **Add scanned** to count it. Under the message, the program itself shows similar products: those whose code, barcode or name contains the code (for “12345” it finds “k12345”). If it is one of them, click **This is it** next to it: it is the same as **Add to a product**, only without asking. A code that two products have isn't counted. Enter it by hand.

## Counting with a phone
On a phone, the stocktake opens in **Scan mode** by itself. On a computer, click **Scan mode** at the top, next to the number counted. The same button takes you back to the sheet.

1. In the **Scan or type a code** field, scan the code with a reader, or type it and press Enter. Each scan counts 1. The QR code for a box counts how many pieces are in the box, and “code quantity” counts as many as it says.
2. With **Scan with the camera** you use the phone's camera. The window stays open and reads one code after another. The same code once more: move the camera off it for a moment, then back.
3. Under the field you see the product you just scanned: how much is counted so far and how much is **In system**.
4. Under **Last scans** is every scan. If you scanned by mistake, click **Undo** next to it, and the product's count goes down by as much as that scan added. If that was the product's only count, it is “uncounted” again.

The scans are sent one by one, in order. If you scan faster, they wait (“Waiting: …”) and none is lost. **Finish stock-take** waits until all are sent.

If the connection drops before the answer arrives, the scan may already be counted. Check the product's count, then click **Send again** or **Drop**. If another device counted the same product in the meantime, **Undo** is not accepted. Check the line in the sheet.

## Finish
10. When you're done, click **Finish stock-take**.
11. If there were sales, receipts or transfers from that warehouse while you were counting, the **Counted documents** window opens. Tick the documents whose goods are already in your count, then continue.
12. If what you counted differs for a product with serial numbers, the **Serial number differences** window opens. Choose which pieces are missing, enter the ones found, or click **Don’t know**. With **Don’t know**, a draft adjustment is made for that product, and the stocktake finishes without it.
13. If you didn't count some products, the app asks whether to finish the stocktake with what was counted. For the rest it makes a draft adjustment. A product you didn't count that has 0 in the system and didn't move while you were counting is just removed from the stocktake. It doesn't go into the adjustment.

The stocktake gets a number. The stock in the warehouse is now what you counted. The app values the differences by itself at cost price, so you don't enter a price.

## A finished stocktake made by mistake
Wrong warehouse or someone else's counts: open the stocktake and click **Cancel**. Every difference it made is put back at the cost it was booked at, and the serial numbers come back with it. The stocktake stays as a record. If the same product was counted afterwards with a newer stocktake, cancel the newer one first.

If the pieces that the stocktake added have already left the warehouse, the cancel is refused and names the product. Then you fix the stock with an **Adjustment**. If a draft adjustment was made from the stocktake, it stays. Delete it if you don't need it.

If only one counted quantity is wrong, you don't need to cancel. Click **Edit** and enter the right one.

> **Important**
> Finish the stocktake on the same screen, without closing it. What you counted and saved stays, but an unfinished stocktake can't be opened again for counting from **Documents**.
