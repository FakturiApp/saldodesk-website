---
title: How do I track batches and expiry dates?
topic: products
screens: [products.window.enable_batches, products.window.correct_series]
module: warehouse
refusals: [products.series_expiry_differs, products.series_corrected, document.series_correct_joins, document.series_correct_pick_expiry, document.series_correct_changed, document.series_not_found]
top: false
related: [seriski-broevi, nov-proizvod, zaliha-na-proizvod]
---
<!-- English translation of src/content/help/serii-i-rokovi.md. Translate again when that file changes. -->

A batch is goods that arrived together and have the same expiry date, for example coffee from one delivery. When a product is tracked by batch, the app knows how much there is of each batch, in which warehouse, and until when it lasts.

## How to turn them on
- On a new product: tick **Batches / expiry** before you click **Save**.
- On a product that already exists: open it and tick **Batches / expiry**. The **Enable batches / expiry** window opens.

In the window:
1. For each warehouse that holds the product, write the batches, one per line: the batch number, the quantity and the expiry date (year-month-day). For example: LC2406 5 2027-06-30.
2. The quantities must add up to exactly what is in that warehouse. Otherwise the app does not save.
3. Click **Save**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/en/products-serii-vkluchi.webp" alt="The Enable batches / expiry window" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:31.25%;top:26.39%;width:36.72%;height:18.61%"></span><span class="shot-tag is-above is-right" style="bottom:73.61%;left:49.61%">Click here</span></span><figcaption>The Enable batches / expiry window</figcaption></figure>

If the product has no stock, the window says “No stock: tracking is turned on right away.” Just click **Save**.

A service has no batches.

## On receipt (goods receipt, supplier invoice, foreign-currency invoice)
Under the line it says **Batch**. Write the batch from the packaging. If you already have that batch, the app suggests it as you type.

Next to the batch it says **Expiry**:
- A new batch: enter the expiry date from the packaging (day.month.year). If the goods have no expiry date, leave the field empty.
- A batch you already have: the expiry date is already recorded and is only shown. You do not write it again.
- A batch you have, but without an expiry date: enter the date, and the batch gets it when you issue the document.

The expiry date belongs to the batch, not the document. So one batch has one expiry date: if you write a different date on the line for a batch that already has one, **Issue** fails and tells you which date the batch has. Check the packaging:
- The date on the line is wrong: write the same date the batch has.
- The batch's own date is wrong, from before: correct it with **Correct batch** (below), then click **Issue** again.

Check the expiry date before **Issue**. While the document is a draft, the date can be changed.

If after **Issue** you see that the batch number or the expiry date is wrong, correct it with **Correct batch**.

## A wrong batch number or a wrong expiry date
It is fixed in one step, even when part of the batch has already been sold. You need the **Warehouse documents** permission.

1. Click the ✎ next to the batch. There is a ✎ on the product, in the **Stock** tab, in the **Series on stock** table, and under the line of an open document.
2. The **Correct batch** window says in which warehouse the batch is in stock and on which documents it stands. Correct the **Right batch number** field, the **Right expiry** field, or both.
3. Click **Correct**.

The number changes on the stock and on all the documents that carry the batch, including those already sent to UJP. The expiry date changes on the batch and on the lines where it is written. The quantities, prices and VAT stay the same. Each document writes this in its history, and the product in **Changes**.

If another batch of the same product already has the right number, the window shows it and the button becomes **Join the batches**. When you click, the two become one batch, with the sum of both. If they have different expiry dates, first choose which one is right.

> **Important**
> Joining cannot be undone. Join them only when the packaging shows the same number.

On a computer that works without a connection there is no ✎. The batch is corrected on the server.

## On sale (invoice, dispatch note…)
Under the line it says **Batch**, with a list. The app itself picks the batch that is in stock and expires first. Next to each batch in the list you see its expiry date and how much there is. If you are taking the goods from a different batch, choose that one.
It is the same on the other documents that take goods out, for example on a transfer.

## Where to see them
Open the product and click the **Stock** tab. Below the warehouses is the **Series on stock** table: each batch, its **Expiry** and how much there is. The batches in stock come first, by expiry date, the nearest first.

> **Important**
> Batches can be turned off only when the product has no stock: 0 in every warehouse, and no sale issued without stock that is still waiting for goods. While there is stock or a shortfall, the field is locked and next to it it says “Cannot be turned off while there is stock or a shortfall”.
