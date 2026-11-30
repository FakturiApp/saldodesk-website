---
title: How do I change something on many partners at once (e.g. mark them as suppliers)?
topic: partners
screens: [partners.window.bulk_edit, partners.list]
refusals: [bulk.changed_meanwhile, bulk.too_many]
module: null
top: false
related: [partner-nov, partner-kategorii]
---
<!-- English translation of src/content/help/partner-izmeni-izbranite.md. Translate again when that file changes. -->

With **Change the selected** you change one field on many partners at once. For example, you mark everyone you buy from as **Supplier** — without it, a goods receipt, receipt invoice or import invoice cannot be issued for them.

## Step by step
1. At the top, click **Partners**.
2. Tick the partners (the box to the left of the name). The ticks stay when you search for another name, so you can search and tick them one by one.
3. In the bar above the table, click **Change the selected**.
4. In **What to change**, choose the field, for example **Supplier**.
5. In **New value**, click **Yes** or **No**.
6. Click **Show**. The program tells you how many will change, how many are like that already, and which ones cannot be changed and why — nothing is saved yet.
7. If that is what you want, click **Save**. The number on the button tells you how many partners will change.

## What you should know
- **Supplier** → **Yes** does not take away **Customer**. The partner stays both a customer and a supplier.
- A partner always has at least one role. If you take away someone's only role, that partner stays as it is and is listed with the reason. The others are changed.
- If someone changes one of the selected partners in the meantime, **Save** saves nothing and asks for **Show** again.
- You can change at most 1.000 partners at once.
- Every changed partner has the change on its **History** tab: "Changed (several at once)", with the old and the new value.
- If you made a mistake, tick the same partners and change the value back the same way.

Only an account with the **Manage** right (group **Partners & products**) has **Change the selected**. If you do not have it, ask the administrator.
