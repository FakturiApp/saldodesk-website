---
title: How do I add a new warehouse?
topic: products
screens: [products.window.warehouses, products.list.stock, settings.tab.warehouses]
refusals: []
module: warehouse
top: false
related: [prenos-megju-magacini, barania-od-magacin, zaliha-na-proizvod, niska-zaliha]
---
<!-- English translation of src/content/help/magacini.md. Translate again when that file changes. -->

A warehouse is any place where you keep goods: the main warehouse, a shop, a service workshop, a vehicle. Stock is kept separately for each warehouse.

1. At the top, click **Products**.
2. Click **Warehouses**.
3. At the very bottom, in “New warehouse…”, type the name.
4. If you like, type a **Code** in the field next to it: 1 to 5 letters or digits, for example M1.
5. Click **Add**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/800"><img src="/help-img/en/products-magacini.webp" alt="The Warehouses window" width="1280" height="800" loading="lazy" decoding="async"><span class="shot-ring" style="left:64.52%;top:60.98%;width:3.45%;height:2.50%"></span><span class="shot-tag is-above is-left" style="bottom:39.02%;right:33.76%">Click here</span></span><figcaption>The Warehouses window</figcaption></figure>

The same list is also in the settings: at the top right, click your name, then **Settings**, then **Warehouses**. It works there just as in the window, and only there, under the list, is **Warehouse per document type** (see below).

Under the list in the settings there is also **Time of the covering transfer**: the time carried by the transfer with which, at the end of the day, with the **PLT** button, what the shop sold is covered. See [How do I cover what the shop sold with a transfer at the end of the day (PLT)?](../pokrij-prodadeno/).

In the same window:
- To rename a warehouse, change the name in the field and click **Save** next to it.
- The **Default** warehouse is the one suggested on new documents when the document type has no warehouse of its own (see **Warehouse per document type** below). To make another warehouse the default, click **Make default** next to it.
- For a warehouse you no longer use, click **Archive**. **Restore** brings it back.
- For a warehouse that does not sell (fixed assets, scrap, the machines for rent), click **Not for sale**. The stock in it is kept and can be seen, but no invoice, dispatch note, export invoice or fiscal receipt is issued from it, nothing is reserved in it, and its stock does not go to the web. Transfer, stocktake, price adjustment, requisition, write-off, receiving goods and renting work as before. The default warehouse always sells. If the warehouse has reservations, a service order that is still being billed, **Sells without stock** is on, or it is chosen as the “Service warehouse”, for web stock, or in **Warehouse per document type** for a document that sells, change that first. The window says what. The minimum stock that products have in that warehouse is not deleted and the window asks nothing about it: it stays saved, but it is not used while the warehouse does not sell. Then it does not warn about low stock, and on the product's **Stock** tab it is grey. When you turn **Not for sale** off, it applies again, just as it was.

In the product's total stock, the part that is in a warehouse that does not sell is written separately, with “not for sale”.

For the warehouse of a shop or a till that sells all day before the goods arrive, click **Sells without stock**. Then a sale from that warehouse without enough stock is issued at once, without the “Not enough stock” window, and the goods are covered afterwards with a transfer. This works only if **Allow issuing without stock** is on in the company settings and the person has the **Issue without stock** right. Otherwise the window opens as before.

The code shows in the document number (for example M1-15/2026) only if, in **Settings** → **Company**, under **How the number looks**, the **Warehouse code** part has been added with **Add a part**. See [How do I change how document numbers look (prefix, year)?](../broevi-na-dokumenti/).

For how much is in each warehouse, see [How much is in stock, and in which warehouse?](../zaliha-na-proizvod/). On documents, in the **Warehouse** field, you pick which warehouse the goods leave from or go into.

> **Important**
> Goods are moved from one warehouse to another with a transfer document, not by changing the stock. See [How do I move goods from one warehouse to another?](../prenos-megju-magacini/). If one warehouse needs goods from another, it can also request them. See [How do I request stock from another warehouse?](../barania-od-magacin/).

## Warehouse per document type
In **Settings** → **Warehouses**, under the list, in **Warehouse per document type**, pick for each document type the warehouse a new document starts from, for example a **Fiscal receipt** from the shop and the invoice from the central warehouse. This applies whoever makes the document, and it comes before the account's default warehouse. For **Transfer**, you pick the warehouse the goods leave from. If you pick “the default”, the type takes the account's default warehouse, and if there is none, the company's default warehouse. For a document that sells, only warehouses that sell are offered, and a document type your company does not have (a fiscal receipt, an import or export invoice without their module) is not offered. Click **Save**. On the document itself the warehouse can always be changed: until you pick a warehouse yourself, it follows the type you pick at the top.
