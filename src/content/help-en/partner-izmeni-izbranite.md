---
title: How do I change something on many partners at once (e.g. mark them as suppliers)?
topic: partners
screens: [partners.window.bulk_edit, partners.window.bulk_runs, partners.list]
refusals: [bulk.changed_meanwhile, bulk.too_many, bulk.changed_since, bulk.already_undone]
module: null
top: false
related: [partner-nov, partner-kategorii, partner-kartichka]
---
<!-- English translation of src/content/help/partner-izmeni-izbranite.md. Translate again when that file changes. -->

With **Change the selected** you change one field on many partners at once. For example, you mark everyone you buy from as **Supplier**. Without it, a goods receipt, receipt invoice or import invoice cannot be issued for them.

What can be changed:
- **Customer**, **Supplier**, **Active**: **Yes** or **No**. With **Active** → **No** the partner is not deleted: the documents and payments stay, the partner is just not offered on new documents.
- **Category**: one category for all, or **(empty)** to take it off.
- **Payment deadline (days)**, **Credit limit** and **Block invoices and deliveries over the limit**: only if you have the **View payments & debt** right.
- **Currency**: only for foreign partners, and only if you have the **Import / Export** module. A domestic partner stays without a currency and is listed with the reason.
- Your **custom fields**.

For a field that can be empty, **Empty it** next to the field deletes the value on all the selected.

## Step by step
1. At the top, click **Partners**.
2. Tick the partners (the box to the left of the name). The ticks stay when you search for another name, so you can search and tick them one by one.
3. In the bar above the table, click **Change the selected**.
4. In **What to change**, choose the field, for example **Supplier**.
5. In **New value**, click **Yes** or **No** (for the other fields: pick or enter the new value).
6. Click **Show**. The program tells you how many will change, how many are like that already, and which ones cannot be changed and why. Nothing is saved yet.
7. If that is what you want, click **Save**. The number on the button tells you how many partners will change.

## Everyone the filter finds
When the list is searched or filtered, the bar above the table also has the button “Change all … the filter finds”. The number on the button tells you how many partners the list finds. The button opens the same window for all those partners, including those on other pages, not only the ticked ones.
1. Search or filter the list, for example by **City**.
2. Click “Change all … the filter finds”.
3. The rest is the same as above: field, new value, **Show**, **Save**.

- The button is not there when the list is neither searched nor filtered: the whole register is never changed with one click. **Show inactive** alone is not a filter.
- At most 10.000 partners at once.
- If in the meantime a partner enters the list or leaves it, **Save** saves nothing and asks for **Show** again.

## What you should know
- **Supplier** → **Yes** does not take away **Customer**. The partner stays both a customer and a supplier.
- A partner always has at least one role. If you take away someone's only role, that partner stays as it is and is listed with the reason. The others are changed.
- If someone changes one of the selected partners in the meantime, **Save** saves nothing and asks for **Show** again.
- You can change at most 1.000 ticked partners at once.
- Every changed partner has the change on its **History** tab: “Changed (several at once)”, with the old and the new value.
- If you made a mistake, the change can be undone. See below, **Bulk changes**.

## Bulk changes and Undo
**Bulk changes** (in the bar above the table) shows the changes to several partners at once from the last 30 days: when, who, which field, which new value and how many were changed.
1. Click **Bulk changes**.
2. Next to the change you want to undo, click **Undo**.
3. The program tells you how many will be undone, how many are already back and which cannot be undone and why. Nothing is saved yet.
4. If that is what you want, click the **Undo** button at the bottom of the window. The number on it tells you how many will be undone.

- Each partner gets its own old value back (for example each its own payment deadline), not one value for all.
- It is undone only where the field still has the value from the change. A partner changed in the meantime stays as it is and is listed.
- The rules of the card apply here too: a partner always has at least one role. A partner whose only role the undo would take away stays as it is and is listed with the reason.
- An undone partner has a row “Undone (bulk change)” in the **History** tab, with the value before and after the undo.
- An undone change stands in **Bulk changes** as “Undone”, with the date and who undid it. It is not undone a second time, not even from another tab: there **Undo** is refused and nothing changes.

**Change the selected** is there only for an account with the **Manage** right (group **Partners & products**). If you do not have it, ask the administrator.
