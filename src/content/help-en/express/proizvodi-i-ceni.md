---
title: How do I add a product and change prices?
topic: manage
order: 1
related: [meni-i-kategorii, izgled-na-kopchinjata, brza-prodazba, popust-i-cena]
keywords: [product, products, item, price, prices, vat, barcode, excel, import, price increase, picture, colour, hide, stock, not enough stock]
---
<!-- English translation of src/content/help/express/proizvodi-i-ceni.md. Translate again when that file changes. -->

Open **Manage**, then **Products and prices**. Only the owner (the administrator) sees this tab. The manager does not see it. All prices here include VAT, the way the till shows them.

## New product
1. Tap **New product**.
2. Enter the **Name** and the **Price incl. VAT**.
3. Choose the **VAT**: 18%, 10%, 5% or 0%.
4. If needed, choose a **Category** and enter a **Barcode**.
5. Under **Is stock kept?** choose **Yes** or **No** (below is when to use which).
6. If it is **Yes**, in **Quantity (in stock now)** enter how many are on the shelf, or leave it empty.
7. Tap **Save**.

Empty means nothing in stock. If the company also has the office, the quantity shows in Documents as an Adjustment.

## Is stock kept: Yes or No
1. **Yes**: for bottles, cans and goods with a barcode. Every sale takes from the stock.
2. **No**: for coffee, tea, cocktails and food made on the spot. They are sold without being counted.

A café starts with **No**, a shop with **Yes**; you can always change the choice. When you choose the ready café-bar menu, the setup steps ask **Keep stock of the drinks sold by the bottle or can?** With **Yes**, the water, soft drinks, beer and wine sold by the bottle are counted, while coffee, draught drinks and what is made on the spot are not.

If you only have Express, selling does not stop even when the stock is zero, and the till does not warn you; the stock just goes down. If the company also has the office (Complete or Pro), a product with **Yes** is sold only while it is in stock. When it runs out, on a tap the till says **Not enough stock**, how many are left and what to do: enter the goods with a Goods receipt in the office, or change the product to **No** if it is not counted.

What is ordered on an open table is held until the table is charged and the receipt is printed. That is why the till may say **Not enough stock** even though the goods are still on the shelf. If you take the item off the table or lower the quantity, it is free to sell again.

A product can also be added at the till: scan an unknown barcode. See [How do I sell on Quick sale?](../brza-prodazba/)

## Changing a product
Tap the product in the list. Change the name, price, VAT, category, barcode or **Is stock kept?** and tap **Save**.

If you change a counted product to **No**, its stock becomes 0 with an Adjustment. If the company also has the office, the window first tells you how much is in stock.

## A whole category at once
Choose the category in the filters at the top. Above the list it says how many of its products have their stock kept, for example “Stock kept: 3 of 5 products in this category.” Tap **Yes for all** or **No for all**. The window says what will change. Confirm with the same button.

With **No for all**, if you have Express alone, the stock of those products is set to 0. If the company also has the office, a product that has stock stays as it is, and the message names it. For it, first set **In stock** to 0.

Each product can still be changed on its own afterwards.

## How much do I have in stock (Complete and Pro)
When the company also has the office, each counted product in the list shows how much is in stock, for example “20 in stock”. Open the product and in the **In stock** field enter how much you have now. With **Save**, an Adjustment is made in Documents. The same number also shows in the office, in **Products**.

Under **On the till** choose **For sale** or **Hidden**. A hidden product is not on the till, but it is not deleted.

## Search and filters
At the top is the field **Search by name, code or barcode**. Under it are the filters: **All**, each category, **No price** and **Hidden**. A product without a price is not on the till: enter a price for it.

## Picture and colour of the button
The picture and the colour are added to a product that is already saved. Open it again and find the part **The till button**.

1. **Add a picture**: choose a picture (PNG, JPEG or WEBP). With **Change the picture** you change it, and with **Remove the picture** you take it away.
2. **Colour**: **From the category** (the button takes the category's colour) or one of the 16 colours. The strength of the colours is chosen in ⚙ **Settings**, the **The till's look** section.
3. Tap **Save**.

The picture shows on the till only if it is turned on in **The till's look**. See [How do I change the look of the till's buttons?](../izgled-na-kopchinjata/)

## Change many prices at once
1. Tap **Change prices**.
2. Tap the products that change, or **Pick all shown**. The category filter helps.
3. Tap the button for the change; it says how many you have picked.
4. Under **How** choose **By %** (for example +10 makes it dearer, −5 makes it cheaper), **By denars** (+5 or −5) or **New price** (the same price for all).
5. Under **Round to** choose **No**, 1, 5 or 10.
6. The list shows the old and the new price for each product. Tap the button to save.

If someone else changed a price while you were working, nothing is overwritten: the till says why and loads the list again. The same applies when you change the price of one product: the till loads the list and the product again, with the new price, and the window says why. Check the price and save again.

## Import from Excel
1. Tap **Import from Excel**.
2. Choose an .xlsx or .csv file (up to 2 MB and 5,000 rows).
3. Columns for the name and the price incl. VAT are needed. VAT, barcode, quantity, category and code can be there too. Under **Which column is what** the till guesses by itself; check and change it if needed.
4. Look at what will happen to each row: **New**, **Change**, **Same**, **Repeat** or **Refused** (with the reason).
5. Tap the button to bring them in. Nothing is entered before that.

The till recognises an existing product by its barcode, and if there is no barcode, by its name. The category must already exist. If the company also has the office, all the quantities from the file show in Documents as one Adjustment.
