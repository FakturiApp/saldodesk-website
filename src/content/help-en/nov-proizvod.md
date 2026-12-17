---
title: How do I add a new product?
topic: products
screens: [products.new, products.list, products.window.quick_new]
module: null
top: true
related: [ceni-na-proizvod, kategorii-i-brendovi, edinici-merka]
---
<!-- English translation of src/content/help/nov-proizvod.md. Translate again when that file changes. -->

Products are in **Products**. Every product must have a **Name** and a **Code**. Everything else can be filled in later.

1. At the top, click **Products**.
2. Click **+ New product**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/en/products-nov-kopche.webp" alt="The New product button" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:56.46%;top:20.60%;width:10.02%;height:5.00%"></span><span class="shot-tag is-above is-left" style="bottom:79.40%;right:38.52%">Click here</span></span><figcaption>The New product button</figcaption></figure>

3. In **Name**, type the product's name.
4. Click in **Code**. If you press the → arrow key on the keyboard, the app fills in the next free code. You can also type your own.
5. If the product has a barcode, type it or scan it into **Barcode**. If it has none and you want one, click **Generate**.
6. If you use them, pick a **Category** and **Brand**. If you wrote one of your brands in the name, **Brand** fills in by itself and under it it says “Filled in from the name”. For example, “Canon toner” fills in the brand Canon. So does “Канон тонер”, if the word “канон” is linked to Canon in the search dictionary. If the name has two brands, the field stays empty. You can change the filled-in brand, and the name is not changed.
7. Under **Type**, leave **Product** for goods kept in stock. Pick **Service** for labor, transport and the like. A service never goes into stock. Later the type can be changed only when the stock is 0 in every warehouse: none there, and none owed (sold without stock).
8. The **Unit of measure** is **pcs**. Change it if the product is measured differently, for example in kg or m.
9. Enter the **Selling price** (without VAT). If you know the price with VAT, enter it in **Price incl. VAT** below it, and the other field is calculated by itself.
10. Check the **VAT**.
11. Click **Save**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/en/products-nov-zachuvaj.webp" alt="A filled-in new product and the Save button" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:92.55%;top:33.24%;width:4.79%;height:5.00%"></span><span class="shot-tag is-above is-left" style="bottom:66.76%;right:5.05%">Click here</span></span><figcaption>A filled-in new product and the Save button</figcaption></figure>

The new product's card opens. It can now be used on documents.

You do not enter the cost here. It is calculated by itself from the goods receipts. See [Selling, dealer and cost price: which is which?](../ceni-na-proizvod/).

## Further down the form
Below the prices there are sections that open with a click: **Other** (weight, warranty, extra barcodes, a note; tags and the picture are there only with the “Warehouse management” module), **Declaration** (for the declaration label) and, if it is there, **Purchasing** (minimum stock and default supplier). Fill them in only if you need them.

## The same product in several variants
Open an existing product and click **Duplicate** at the top. A new product opens with the same details. The **Code** and barcodes are empty, because they must be new. Change what you need and click **Save**.

## A new product while you write a goods receipt
If the product is not there on a goods receipt, type the name in the product field and click **Create new** under it. A small window opens with **Name**, **Code** and **VAT**. Click **Create**, and the product goes onto the line right away. Fill it in later (price, category…) in **Products**.

> **Important**
> Two products cannot have the same code or the same barcode. If under **Code** or **Barcode** it says “A product with … already exists”, that product has already been entered. Click its name next to the message and use it instead of making a new one.
