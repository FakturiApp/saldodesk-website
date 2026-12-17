---
title: How much did we sell and earn in a period?
topic: reports
screens: [reports.period]
module: null
related: [sporedba-na-periodi, izveshtaj-proizvodi, izveshtaj-kupuvachi, magacini-i-vraboteni]
---
<!-- English translation of src/content/help/izveshtaj-po-period.md. Translate again when that file changes. -->

Turnover and profit for any period are in **Reports** → **By period**. It is the same turnover you see on **Home** and in **Money**.

1. At the top, click **Reports**. **By period** opens.
2. Pick a period: **This month**, **Last month**, **This year** or **Last year**.
3. For another period, click **Custom period**, enter **From** and **To** and click **Show**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/900"><img src="/help-img/en/reports-po-period.webp" alt="Picking the period in Reports" width="1280" height="900" loading="lazy" decoding="async"><span class="shot-ring" style="left:32.44%;top:33.67%;width:9.53%;height:3.78%"></span><span class="shot-tag is-above is-right" style="bottom:66.33%;left:37.20%">Click here</span></span><figcaption>Picking the period in Reports</figcaption></figure>

4. If you want only a part, pick in the fields below the period: **Customer**, **Product**, **Category** or **Brand**. Three fields appear only when there is something to pick: **Partner category** if the company keeps partner categories, **Warehouse** if there are two or more warehouses, and **Employee** (who prepared the document) if two or more people prepared documents. **Clear filters** brings them all back.
5. At the top are the totals: **Turnover** (without and with VAT), **Profit**, **Margin** and **Documents**. Under each number it says how much it was in the previous period and the change in percent. For **This month**, that is last month up to the same day.
6. Above the table, pick how to split it: **By day**, **By month** or **By year**. By day works for one year at most.
7. Click a name in the **Top customer** or **Best-selling product** column. The full list of customers or products for that day, month or year opens.
8. **Export to Excel** takes the same table, with the same filters.

## The same period last year
Tick **Compare with last year** (there only with the **Analysis reports** module). Next to each row, **Last year** and **Change** appear: the same day, month or year from last year.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/900"><img src="/help-img/en/reports-po-period-lani.webp" alt="Compare with last year" width="1280" height="900" loading="lazy" decoding="async"><span class="shot-ring" style="left:18.60%;top:62.37%;width:12.92%;height:2.22%"></span><span class="shot-tag is-above is-right" style="bottom:37.63%;left:25.06%">Click here</span></span><figcaption>Compare with last year</figcaption></figure>

## What counts as turnover
- Invoices, export invoices and printed fiscal receipts.
- A storno is subtracted. A credit note is subtracted, a debit note is added.
- A quote, proforma and dispatch note are not turnover. A dispatch note counts when an invoice is made from it.
- Drafts and cancelled documents do not count.
- A document counts on the date written on it, not on the day it was issued.
- A document in euros or another currency counts in denars, at the rate on the document itself.

## Cost and profit
Cost is at the real price. If the supplier's price arrives later, the profit changes on the sales themselves, in their month. See [What does “unknown” instead of a cost mean?](../nabavna-nepoznata/). Services have no cost.

Only an account with the **Costs & margins** right sees the **Cost**, **Profit** and **Margin** columns. If you do not see them, ask the administrator for the right. The whole **Reports** screen needs the **View reports** right.
