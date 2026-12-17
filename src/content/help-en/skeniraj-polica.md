---
title: How do I see what is on a shelf and put a product on it?
topic: products
screens: [products.place]
module: null
top: false
related: [etiketi-za-lokacii, zaliha-na-proizvod]
---
<!-- English translation of src/content/help/skeniraj-polica.md. Translate again when that file changes. -->

Every place in the warehouse has its own page: which products sit there, and how many of them there are in that warehouse.

## Open the place
- Scan the label on the shelf with the barcode reader or with the camera. The place opens by itself.
- Or: at the top, click **Products**, then **Locations**, and click the place.
- Or: type the location in the search at the top and click it.

If there is no product in the place, the page opens anyway and says so.

## Put a product in this place
1. Click in the **Put a product here** field.
2. Scan the product's barcode, or type its name and pick it.
3. The product appears in the list right away. Its location in this warehouse is now this place.
4. The cursor stays in the field, so scan the next product.

If the product already sits in another place in the same warehouse, the program asks whether to move it and names both places. Click **Move**, or cancel.

What the scanned code does:
- A barcode, product code or box QR code: that product goes to the place.
- A serial number: the product the number belongs to goes to the place, and this is said under the field.
- A code that is not a product (a document, a ticket, a machine): it is said in words, and nothing changes.
- An unknown code: nothing is put in the place. Under the field it says that the code is not known; if you may edit products, you can click **Add to a product** (the code becomes the barcode of the product you choose, and that product goes to the place) or **New product**. Similar products are also shown under the message, and **This is it** next to the right one adds the code to it and puts it in the place.

If you scan several codes quickly one after another, they are handled in order. When the program asks about one product, the next one waits until you answer.

Every move is written in the product's history: who, when, from where and to where.

## Do something with many products at once
Tick the products (the box on the left). Above the list, these buttons appear:
- **Move the ticked ones**: only they go to another location in the same warehouse.
- **Print labels**: labels for the ticked products.
- **Generate barcodes**: a barcode for each ticked product that does not have one.

If there are many products in the place, look for the product in the field above the list.

## Move all the products to another place
When you move the whole shelf or rename it:
1. At the top right, click **Move all**.
2. Type the new location and click **Move**.
3. All the products from this place in this warehouse go to the new one, and the page opens the new place.

The old place is removed from the list. If the new place already exists, the products are merged there. The old label no longer opens these products - print the label for the new place.

## Delete an empty place
When there is no product in the place, **Delete the location** is at the top right. A place with products is not deleted: first move them.

> **Important**
> To put products in a place, you need the right to edit products or to do a stock count. To see the page, it is enough to be able to see the stock.
