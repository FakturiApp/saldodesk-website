---
title: How do I track devices by serial number?
topic: products
screens: [products.serial, products.window.enable_serials, products.window.serial_lookup, products.window.correct_serial]
refusals: [document.serial_correct_taken, document.serial_correct_machine, document.serial_correct_changed, document.serial_correct_not_yours, document.adjustment_serial_no_change, products.serial_corrected]
module: null
top: false
related: [nov-proizvod, zaliha-na-proizvod, rezervacija, serii-i-rokovi]
---
<!-- English translation of src/content/help/seriski-broevi.md. Translate again when that file changes. -->

With serial numbers, each device (TV, fridge, computer…) is tracked on its own: when it was received, which warehouse it is in, and who it was sold to.

Serial numbers come with the “Warehouse management” or “Rentals” module.

## How to turn them on
- On a new product: tick **Serial numbers** before you click **Save**.
- On a product that already exists: open it and tick **Serial numbers**. If the product has stock, the **Enable serial numbers** window opens. For each warehouse, write the numbers of the devices that are there, one per line, exactly as many as are in stock. Click **Save**. If in **Settings** → **Company**, **Serial numbers at receipt** is set to “optional”, you can also enter fewer. The devices without a number get one when they are sold.

A service has no serial numbers.

## How to turn them off
Serial numbers can be turned off only when the product has no stock: 0 in every warehouse, and no sale issued without stock that is still waiting for goods. Open the product, untick **Serial numbers**, then click **Save**. While there is stock or a shortfall, the field is locked and next to it it says “Cannot be turned off while there is stock or a shortfall”. They also cannot be turned off while any machine of that model is rented out to a client, because when it comes back, it has to carry its own number.

## On receipt (goods receipt)
When you choose such a product, under the line it says **Serial numbers** and how many have been entered, for example 0/2. In the field next to it, type or scan the number and press Enter. Repeat for each device.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/en/products-seriski-priem.webp" alt="The serial numbers on a goods receipt line" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:21.21%;top:83.65%;width:11.25%;height:3.06%"></span><span class="shot-tag is-above is-right" style="bottom:16.35%;left:26.83%">Click here</span></span><figcaption>The serial numbers on a goods receipt line</figcaption></figure>

If the line says “(the rest: at sale)”, your company also receives devices without a number. Then the device's number is written in when it is sold. This is set in **Settings** → **Company**, under **Serial numbers at receipt**.

## On sale (invoice)
Under the line it says **Serial numbers** 0/1. In the field “search in stock…”, type part of the number or scan it, and choose the device. If the device was received without a number, type the number from the device. It is recorded when you issue the invoice. The invoice is not issued until every device has its own number.

## Where a device is
1. In **Products**, click **Serial number**.
2. Type or scan the number.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/en/products-seriski-baraj.webp" alt="Searching by serial number" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:26.02%;top:28.47%;width:6.13%;height:2.78%"></span><span class="shot-tag is-above is-right" style="bottom:71.53%;left:29.08%">Click here</span></span><figcaption>Searching by serial number</figcaption></figure>

3. You see whether it is in stock and in which warehouse, which product it is, and which document it was received with. Click the number for more: where it went, with which document and to whom.

The serial numbers of a product are on its **Stock** tab, in the **Serial numbers** table. Written-off devices are not in the table; every device can still be opened by its number. For a sold device, click **Sold** to open the document it was sold with.

## I entered a wrong serial number
If you are still writing the document, click the number under the line. It goes back into the field and you can write it correctly.

If the document is already saved or issued:
1. Move the mouse over the number, wherever you see it: on a document, on a product, in Rentals, in Service or in search. A ✎ appears next to it. Click it. On a phone, tap the number and on the card press **Correct serial number**. The same button is on the device's page.
2. In the **Right serial number** field, type the number or scan it from the device.
3. Look at where the number will change and click **Correct**.

The number changes everywhere at once: on the device, on all the documents that mention it (including those sent to UJP and cancelled ones), on the reservations and on the machine in Rentals and Service. The stock, prices and VAT do not change. In **Change history** of each document it says who corrected the number and when.

The old number still finds the device, in search and when you scan an old sticker.

Who can correct a number: a user with the **Warehouse documents** permission. Also the person who entered the number, but only on the same day and while the document has not been sent to UJP.

If it says another device already has the right number, open that device. Two devices cannot have the same number, so one of the two was entered wrongly.

If you want the old number to be printed on the documents too, turn on the **Corrected serial number** section in **Settings** → **Printing**. It is off until you turn it on, and it prints only on a document with a corrected number.

> **Important**
> Enter the number exactly as it is written on the device. With a wrong number, the device is hard to find later.
