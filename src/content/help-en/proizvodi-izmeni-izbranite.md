---
title: How do I change something on many products at once (e.g. VAT, category or default supplier)?
topic: products
screens: [products.window.bulk_edit, products.window.bulk_runs, products.list]
refusals: [bulk.filter_too_many, bulk.filter_empty]
module: null
top: false
related: [kategorii-i-brendovi, promeni-ceni, nov-proizvod, partner-izmeni-izbranite]
---
<!-- English translation of src/content/help/proizvodi-izmeni-izbranite.md. Translate again when that file changes. -->

With **Change the selected** you change one field on many products at once. For example, you give them the same category, mark them inactive, change their VAT or give them the same default supplier.

What can be changed:
- **Category** and **Brand**: one for all, or **(empty)** to take it away.
- **Add tags**: the tags are added to the ones the product already has. Nothing is deleted and nothing is repeated.
- **Active**, **Available for sale**, **Domestic product**, **Discount allowed**: **Yes** or **No**.
- **VAT**: 18, 10, 5 or 0 %.
- **Show on web**: only if you have the webpage module.
- **Default supplier**, **Minimum stock** and **Reorder quantity**: only if you have the **Purchasing and bills** module.
- Your **custom fields**.

Prices have a window of their own, **Change prices**. A minimum for a whole category at once is set with **Set minimum**.

## Step by step
1. At the top, click **Products**.
2. Tick the products (the box to the left of the row). The ticks stay when you search for something else, so you can search and tick one by one.
3. In the bar above the table, click **Change the selected**.
4. In **What to change**, choose the field, for example **VAT**.
5. In **New value**, choose or enter the new value. For a field that can be empty, **Empty it** next to the field clears the value on all the selected products.
6. Click **Show**. The app tells you how many will change, how many are like that already, and which ones cannot be changed and why. Nothing is saved yet.
7. If that is what you want, click **Save**. The number on the button tells you how many products will change.

## All that the filter finds
When the list is searched or filtered, the bar above the table also has the button “Change all … the filter finds”. The number on the button tells you how many products the list finds. The button opens the same window for all of those products, including those on other pages, not only the ticked ones.
1. Search or filter the list, for example by **Category**, or switch on **Only with stock**.
2. Click “Change all … the filter finds”.
3. After that it is the same as above: field, new value, **Show**, **Save**.

- The button is not there when the list is neither searched nor filtered: the whole register is never changed with one click. **Show inactive** alone is not a filter, and neither is choosing a warehouse.
- At most 10.000 products at once. If the list finds more, the window says so: narrow the filter or the search, for example by category.
- If a product enters the list or leaves it in the meantime, **Save** saves nothing and asks for **Show** again.

## What you should know
- **VAT**: the price without VAT stays the same, and the price with VAT changes. In **Show**, each example also says **Price incl. VAT** before and after the change.
- **Active** → **No** does not empty the stock. **Show** tells you how many of them still have stock.
- **Minimum stock** is the minimum for the whole company. A service has no stock, so it has no minimum. It stays as it is and is listed with the reason.
- The **Default supplier** must be a partner marked **Supplier**, and active. How to mark all the suppliers at once: [How do I change something on many partners at once (e.g. mark them as suppliers)?](../partner-izmeni-izbranite/).
- A custom field that applies only to some categories is not filled in on a product of another category. Such a product is listed with the reason, and the others are changed. The same when you change **Category**: a product with a custom field that does not apply in the new category stays in the old one.
- If someone changes one of the selected products in the meantime, **Save** saves nothing and asks for **Show** again.
- At most 1.000 ticked products at once.
- Every changed product has the change on its **Changes** tab: “Changed (several at once)”, with the old and the new value.
- If you made a mistake, the change can be undone. See below, **Bulk changes**.

## Bulk changes and Undo
**Bulk changes** (in the bar above the table) shows the changes made to several products at once in the last 30 days: when, who, which field, which new value and how many were changed.
1. Click **Bulk changes**.
2. On the change you want to undo, click **Undo**.
3. The app tells you how many will be undone, how many are already back, and which cannot be undone and why. Nothing is saved yet.
4. If that is what you want, click the **Undo** button at the bottom of the window. The number on it tells you how many will be undone.

- Every product gets its old value back (for example each its own VAT), not one value for all.
- A value goes back only where the field still holds the value from the change. A product changed in the meantime stays as it is and is listed.
- The rules of the card apply here too. For example, a default supplier that was switched off (made inactive) in the meantime does not come back: the product stays as it is and is listed with the reason.
- An undone product has a row “Undone (bulk change)” on its **Changes** tab, with the value before and after the undo.
- An undone change stands in **Bulk changes** as “Undone”, with the date and who undid it. It is not undone a second time, not from another tab either: there **Undo** is refused and nothing changes.

**Change the selected** is available only to an account with the **Manage** right (group **Partners & products**). If you do not have it, ask the administrator.
