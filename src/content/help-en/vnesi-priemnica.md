---
title: How do I enter a goods receipt when the goods arrive?
topic: documents
screens: [documents.new.receipt, documents.view.receipt, documents.list]
module: null
top: true
related: [skeniraj-stavki, faktura-od-dobavuvach, nabavna-nepoznata, vrati-stoka-dobavuvach, nov-proizvod, seriski-broevi, serii-i-rokovi, etiketi-so-ceni]
---
<!-- English translation of src/content/help/vnesi-priemnica.md. Translate again when that file changes. -->

You make the goods receipt as soon as the goods arrive, even before the supplier's invoice comes. Once you issue it, the goods are in stock and can be sold right away.

1. At the top, click **Documents**, then **Purchasing**.
2. Click **Goods receipt**, then the blue “+” button at the end of the row of document types. **New goods receipt** opens.
3. In **Supplier**, type part of the name and choose the supplier. If the supplier has agreed payment terms, **Payment due** fills in by itself. An inactive supplier (**Active** is not ticked on their card) is in the list with “inactive”, and under the field there is a yellow “The supplier is inactive”, but the goods receipt is still saved and issued.
4. If you have the supplier's invoice or dispatch note, copy its number into **Supplier invoice number**.
5. If the company has more than one warehouse, choose in **Warehouse** where the goods go in.
6. In the **Product** field, type a name, code or barcode and choose the product. With a barcode reader, scan into the **Product** field on the empty row. See [How do I enter the lines with a barcode reader?](../skeniraj-stavki/).
7. In **Qty**, enter how many pieces arrived.
8. In **Unit cost**, enter the cost price excluding VAT. If you do not know it yet, leave the field empty. See [What does “unknown” instead of a cost mean?](../nabavna-nepoznata/).
9. If the product has serial numbers, under the line enter the number of each piece and press Enter after each number. See [How do I track devices by serial number?](../seriski-broevi/).
   If the product is tracked by batch, under the line enter the **Batch** and, for a new batch, its **Expiry**. See [How do I track batches and expiry dates?](../serii-i-rokovi/).
10. For another product, type in the empty row below it.
11. Click **Issue**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/900"><img src="/help-img/en/buy-priemnica-izdadi.webp" alt="A filled-in goods receipt and the Issue button" width="1280" height="900" loading="lazy" decoding="async"><span class="shot-ring" style="left:90.41%;top:91.25%;width:4.98%;height:4.00%"></span><span class="shot-tag is-above is-left" style="bottom:8.75%;right:7.10%">Click here</span></span><figcaption>A filled-in goods receipt and the Issue button</figcaption></figure>

The goods receipt gets a number, and the goods are in stock. For price labels for the goods that arrived, click **Print** on the goods receipt, then **Price labels**. See [How do I print price labels?](../etiketi-so-ceni/).

## If the product is not there
Type the name in the **Product** field and, at the bottom of the list, click **Create new**. See [How do I add a new product?](../nov-proizvod/).

## When the invoice arrives
Open the goods receipt and click **Enter the invoice**. See [How do I enter the invoice from the supplier?](../faktura-od-dobavuvach/).

## If you made a mistake
A wrong price, quantity or supplier is fixed with **Edit**, even when part of the goods has already been sold. See [I entered the wrong price, quantity or supplier on a purchase. How do I correct it?](../ispravi-nabavka/). **Void** works only while all the goods are in the warehouse.

Once you enter the invoice, the goods receipt can no longer be changed, and the prices are corrected on the invoice. They can still be voided: open the invoice and click **Void**. There you choose whether only the invoice is voided (the goods receipt waits for its invoice again) or the goods receipt too. See [How do I enter the invoice from the supplier?](../faktura-od-dobavuvach/). If voiding fails, the correction is made with a received credit/debit note. See [How do I return goods to a supplier or enter a credit note from them?](../vrati-stoka-dobavuvach/).

> **Important**
> **Issue** puts the goods into stock right away. If you are not finished yet, click **Save draft**.
