---
title: How do I mark VAT-04 as filed, and how do I take it back?
topic: vat
screens: [vat.ddv04]
refusals: [vat.period_running, vat.period_other_kind, vat.period_behind_lock, vat.period_already_filed, vat.filing_not_filed, vat.filing_not_latest, vat.take_back_reason, vat.ddv04_filed]
module: null
top: false
related: [ddv-04, podnesen-ddv-period, izlezna-kniga, rabota-bez-vrska]
---
<!-- English translation of src/content/help/oznachi-podnesena.md. Translate again when that file changes. -->

Once you file the return with UJP (the Public Revenue Office), mark it in the app too. That way the books for that period stay exactly as you reported them.

1. At the top, click **Reports**, then **VAT**, then **VAT-04**.
2. Use the arrows ‹ and › to go to the period you filed.
3. If you changed any white fields, click **Save** first.
4. Click **Mark as filed**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/en/vat-oznachi-podnesena.webp" alt="The Mark as filed button" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:88.29%;top:49.61%;width:9.05%;height:5.28%"></span><span class="shot-tag is-above is-left" style="bottom:50.39%;right:7.18%">Click here</span></span><figcaption>The Mark as filed button</figcaption></figure>

5. Read the message and click **Mark as filed** in the window.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/en/vat-oznachi-prashanje.webp" alt="The Mark as filed window" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:56.42%;top:30.28%;width:9.05%;height:5.28%"></span><span class="shot-tag is-above is-left" style="bottom:69.72%;right:39.06%">Click here</span></span><figcaption>The Mark as filed window</figcaption></figure>

If the company has computers that work without a connection to the server, the message names those that have not synced with the server since the period ended or still hold unsent work: the mark, the name, when they last synced and, if any, how much work they have not sent yet. A fiscal receipt that such a computer printed offline can still arrive with a date in the period, and then it is included in it all the same. If possible, first connect the computer and wait for the work to be sent. See [How do I work on a computer when the server does not answer?](../rabota-bez-vrska/)

Below the period it now says that it is filed and locked. The form stays as it was filed, and that is how it prints. Its fields no longer change.

> **Important**
> From then on, everything up to the end of that period, and all periods before it, is locked. No document in the books dated up to that day can be issued, edited, cancelled or deleted. Corrections are made with a storno, a credit note or a received credit note dated today. See [Why can't I change a document from a filed VAT period?](../podnesen-ddv-period/)

## When the button is missing
- The period is still running. It is filed after it ends. That is written above the form.
- This isn't the company's VAT period. If the company files quarterly, you file a quarter, not a month. The setting is in **Settings** → **Company**, the **VAT period** field.
- The period is already filed, or it is before the last filed period.
- Your account doesn't have the **File VAT returns** permission. Ask your administrator.

## Marked by mistake? Take the filing back
Only the last filing can be taken back.

1. Open **VAT-04** on the last filed period.
2. Click **Take the filing back**.
3. Write a reason. It can't be done without one.
4. Click **Take the filing back** in the window.

The lock moves back to the end of the previous filed period. Fix what you need, then click **Mark as filed** again. The reason stays below the form, in **Filing history**.

If the books later differ from the filed form, a red notice appears above the form with the fields that changed.
