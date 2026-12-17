---
title: How do I renew or end the rental contract?
topic: rentals
screens: [rentals.agreement.terms, rentals.tab.contracts]
refusals: [rentals.line_billed, rentals.line_billed_invoice, rentals.client_billed, rentals.client_billed_invoice, rentals.start_inside_earlier]
module: rentals
top: false
related: [iznajmuvanje-vrati-mashina, iznajmuvanje-povekje-mashini]
---
<!-- English translation of src/content/help/iznajmuvanje-obnova-kraj.md. Translate again when that file changes. -->

The contract is valid until its end. In **Rentals** → **Contracts**, the **Validity** column says “Active”, “Expiring” (less than 6 months left until the end), “Expired” or “Archived”.

A contract with **Auto-renew** (the ♻ sign) extends itself by 12 months at each end and does not expire.

## Renew
1. Open the contract and click **Contract terms**.
2. In **Renew contract**, under **Term**, pick how many months, or **By original term**, which is as long as the **Contract term (months)**.
3. Check the date under **New end**.
4. Click **Renew**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/1000"><img src="/help-img/en/rentals-obnovi.webp" alt="The Renew contract section and the Renew button" width="1280" height="1000" loading="lazy" decoding="async"><span class="shot-ring" style="left:89.45%;top:60.00%;width:5.94%;height:3.80%"></span><span class="shot-tag is-above is-left" style="bottom:40.00%;right:7.58%">Click here</span></span><figcaption>The Renew contract section and the Renew button</figcaption></figure>

All the machines still on the contract get the same new end. Returned machines keep their own.

A contract with **Auto-renew** or with no end has nothing to renew by hand.

## Change the contract
In **Contract terms**, in the **Edit** section, you change the **End**, **Auto-renew**, **Contract term (months)** and **Note**. Click **Save**. The changes apply to the machines still on the contract. The **Partner** and the **Currency** cannot be changed once a month has been calculated.

## Wrong customer, start or starting meters
This is fixed while no month has been calculated.

- The customer: open the contract and click **Contract terms**. In **Edit**, under **Partner**, pick the right customer and click **Save**. It changes for all the machines on the contract.
- The start and the starting meters: in the **Machines** table, click **Edit terms** next to the machine. Change the date in **Joined**, or the meters in **Starting count**, and click **Save**. The starting reading changes together with them. The new start cannot be before the end of the machine's previous rental.

When a month has been calculated:
- for the start and the meters, first delete that month in **Billing**. If it is on an issued invoice, cancel the invoice first, then click **Bill again** next to the month and delete it. See [A rental month was billed wrong. How do I bill it again?](../iznajmuvanje-presmetka-odnovo/);
- the customer can no longer be changed, because the calculation belongs to them. Move the machine to the right customer. See [How do I rent a machine to a customer?](../iznajmuvanje-nova-mashina/).

A wrong move is fixed the same way, on the new contract. If you change the day or the meters, the closing calculation at the old customer is made again up to the new day. If it is already on an issued invoice, cancel the invoice first.

## End of the rental
- When the machine comes back, click **Return** next to it. See [The customer is returning the machine. What do I do?](../iznajmuvanje-vrati-mashina/). The contract ends with the last machine returned.
- After the contract's end, the months are no longer invoiced (“the contract has expired”), but the machine stays in **Machines** until you return it.

> **Important**
> **Archive** only hides the contract: nothing goes back into stock and nothing is charged, and the machines stay in **Machines**, with no contract. If the machine is coming back to you, use **Return**. An archived contract is brought back with **Restore from archive**.
