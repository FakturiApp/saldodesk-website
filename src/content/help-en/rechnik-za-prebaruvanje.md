---
title: How do I make the search find “Canon” when someone types “канон”?
topic: settings
screens: [settings.tab.search]
refusals: [search.word_invalid, search.word_in_other_group, search.group_too_small, search.group_too_big, search.dictionary_full, search.group_changed, search.group_gone, search.line_in_two_groups, search.paste_too_long, search.word_taken, search.group_has_hidden_words, search.suggestion_gone, search.suggestion_decided, search.suggestion_changed, search.suggestion_opens_products, search.words_in_two_groups]
module: null
top: false
related: [prebaruvanje]
---
<!-- English translation of src/content/help/rechnik-za-prebaruvanje.md. Translate again when that file changes. -->

In **My dictionary** you join the words that mean the same to you - one group of words. When someone searches for one of them, the search finds the others too. For example, the group “canon, канон, кенон” means that “канон” and “кенон” find the product “Тонер Canon C-EXV18”.

This works in every search box of the company: at the top in **Search**, in the lists (**Products**, **Partners**, **Documents** and the others) and when you choose a product or a partner in a document.

## New group
1. At the top right click your name, then **Settings**.
2. Click **Search**.
3. At **My dictionary** click **+ New group**.
4. Enter the words, separated by commas, for example “барабан, друм, drum”.
5. Click **Save**.

A group has from 2 to 12 words. Each word is a single word, with no digits and no space. A word can be in one group only.

## Many groups at once
1. At **My dictionary** click **Add many at once**.
2. In the box paste or type the groups - each line is one group, the words separated by commas:
   “canon, канон, кенон”
   “ролер, roller, ваљак”
3. Click **Save the groups**.

All the lines are sent together. Above the box it says how many new groups were made, how many groups were added to and how many lines were not saved. A line in which one word is already in a group does not make a new group - the other words of the line are added to that group.

A line that cannot be saved is shown with its line number and the reason. The other lines are saved. Only the lines that were not saved stay in the box - fix them and click **Save the groups** again.

A line cannot join two groups: if “canon” is in one group and “копир” in another, the line “canon, копир” is not saved. Change the groups with **Edit**.

## Edit and delete
- **Edit** opens the words of the group. Change them and click **Save**.
- **Delete** deletes the group. The app asks first. The search no longer joins those words. Products and documents do not change.

If someone else changed or deleted the group while you were changing it, the app saves nothing and says so. Close the window and open the group again.

## Added automatically
The app adds groups to the dictionary by itself, twice a day. It reads the names of your brands, categories and product tags. A word written in Latin letters also gets its Cyrillic spelling, as it sounds: the brand “Canon” gets “канон”, “Xerox” gets “ксерокс”, “Brother” gets “бротер”. This way “канон” finds the Canon products.

A word that is already found in both alphabets gets nothing new. For example, “Samsung” and “самсунг” are already joined by the search. Digits and codes are not changed.

These groups are in **Settings** → **Search**, in the **Added automatically** list. Next to each group it says where it is from, for example “from the brand “Canon””.

- **Delete** deletes the group. The app asks first. A group you deleted is not added again by the app.
- If you add your own word to such a group, the group becomes yours - it moves to **My dictionary**.
- The app never puts in a word that is already in one of your groups and never changes a group of yours.

Here are also the pairs of words that the search has learned: a pair searched at least 5 times on 3 different days is added by the app by itself. Next to such a group it says “from the searches”. Weaker pairs are not added by themselves - they wait in **Suggestions**.

The app adds at most 400 groups by itself. The other places in the dictionary are for your groups.

The words taken from products, brands, categories and tags are seen only by an account that may see the products. Another account does not see them, not even in **My dictionary**:
- When it changes or deletes a group, those words stay in the group.
- If after a deletion only one such word would be left, the group is not deleted. Ask someone who sees the products to delete it.
- If it writes a word that is already among them, the app only says that the word is already in the dictionary.

## What the search learns
The search learns only where products are searched: at the top in **Search** (when you open a product), in the **Products** list and when you choose a product in a document. It remembers a word that found nothing, a word that the app corrected (“кенон” → “canon”) and a word after which you typed another (“барабан”, then “друм”). It remembers only the word - never who searched and never which product was opened. Digits, codes, customers' names and words that the company already has are not remembered. Each word is remembered for 120 days, then it is deleted, and “Start over” deletes them all.

## Suggestions
Twice a day the app looks at what the search has learned and which products were entered, and from that it suggests groups. The suggestions are in **Settings** → **Search**, at the top, in the **Suggestions** list. The number next to the title says how many suggestions are waiting.

There are four kinds of suggestions:
- **Words that mean the same** - two words that people searched one after the other or that the app corrected, for example “canon, кенон”. Next to the suggestion it says how many times and on how many days they were searched.
- **A word that found nothing** - a word that found nothing at least 3 times in the last 30 days, for example “фотокопир”. You decide which words it goes with.
- **A brand's spelling** - a word in Cyrillic written on at least 2 products of the same brand, for example “кенон” on products with the brand Canon.
- **Products without a brand** - products whose Brand box is empty while the name says the brand, for example “12 products without a brand - “Canon””.

What you can do:
- **Accept** adds the group to **My dictionary**. If one of the words is already in a group, the other is added to that group.
- **Edit** opens the words of the suggestion. Change them or add to them, then click **Accept**. For a word that found nothing this is the only way - add the words that mean the same.
- **Reject** hides the suggestion. The app asks first. A rejected suggestion never comes back, and the app does not add it by itself either.

If the two words are already in two different groups, the suggestion says so and there is no **Accept**: the app never joins two groups. Change the groups with **Edit** in **My dictionary** or reject the suggestion.

### Products without a brand
A product is never changed by itself. For such a suggestion click **Open in Products**:
1. The **Products** list opens with exactly those products - searched by the brand's name, with the filter Brand “is empty”.
2. At once the window “Change all the filter finds” opens, with the Brand already chosen.
3. Look at the products in the list, then in the window click **Show**.
4. If all is as it should be, click **Save**. Every product gets a line in its history.

If a product in the list is not of that brand, close the window, take it off the list with one more filter, and open the window again.

The window opens only for an account that may change products. When there are no more such products, the suggestion goes away by itself. If new ones are entered later, it appears again - unless you rejected it.

If someone else accepted or rejected the suggestion while you were looking at it, or the app added it by itself, the app says so and the list is refreshed.

The suggestions from the searches and from the products are seen only by an account that may see the products.

## How it shows in the search
Under a result that was found through the dictionary it says, for example, “Found in: Synonym - канон → canon”.

The dictionary holds up to 500 groups. If it is full, delete a group you do not need.

> **Important**
> **Search** is seen only by an account with the **Settings** right. The words of the dictionary hold for everyone in the company. On a computer that works offline the tab is not shown - the dictionary is changed on the server.
