# Library of Congress items for Athens at war

- Slug: `loc-athens-at-war-78133121`
- URLs opened: https://www.loc.gov/item/78133121/?fo=json, https://www.loc.gov/item/79526963/?fo=json, https://www.loc.gov/item/74167881/?fo=json, and https://www.loc.gov/books/?all=true&dates=1971&fo=json&q=thucydides+warner on 11 December 2026. https://www.loc.gov/books/?dates=1971&fo=json&q=thucydides+warner was opened the same day. https://www.loc.gov/books/?all=true&dates=1971&fo=json&q=thucydides+warner&sp=2 returned HTTP 404.
- Tier: 1 for a Library of Congress catalog record. Not in `raw/`. Not a title page. Not the Penguin translation.
- Status: KEEP for the three imprint lines. The Chicago citation on 78133121 is CONTESTED with that item's own imprint. Not "Rex Warner, Penguin, 1971." The earlier timeout on 78133121 is SUPERSEDED.

https://www.loc.gov/books/?all=true&dates=1971&fo=json&q=thucydides+warner returned one result. The title is "Athens at war." The date is "1971." The id is `http://lccn.loc.gov/78133121`. `digitized` is false. A request for `sp=2` on that URL returned HTTP 404. The same query without `all=true` returned `"results": []`. That empty array is the digitized-books filter. It is not a second catalog.

https://www.loc.gov/item/78133121/?fo=json prints `title` "Athens at war.", `date` "1971", `created_published` "New York, Dutton [1971, c1970]", `medium` "x, 176 p. illus., maps. 22 cm.", `call_number` "DF229.T55 W3 1971", and `library_of_congress_control_number` "78133121". `contributor_names` prints "Warner, Rex, 1905-1986." and "Thucydides." `subject_headings` prints "Greece--History--Peloponnesian War, 431-404 B.C." `digitized` is false. The Chicago citation on the same JSON prints "[New York, Dutton 1971, 1971]" and does not print `c1970`. The imprint line and that citation stay. [[openlibrary-athens-at-war]] prints Dutton, 1971, and "x, 176 p." It does not print `c1970` or "22 cm."

https://www.loc.gov/item/79526963/?fo=json prints `title` "Athens at war;", `date` "1970", `created_published` "London, Bodley Head, 1970.", `medium` "174 p. illus., maps. 23 cm.", and `call_number` "DF229.T55 W3". The call has no year. `library_of_congress_control_number` is "79526963". `contributor_names` prints "Warner, Rex, 1905-1986" and "Thucydides". [[openlibrary-athens-at-war]] already prints Bodley Head, 1970, "174 p.," and LCCN 79526963. It does not print "23 cm." or "illus., maps." [[copyright-entries-warner-1971]] prints "London, Bodley Head. 174 p." and "26Mar70". This item prints 1970 and does not print 26 March.

https://www.loc.gov/item/74167881/?fo=json prints `title` "Athens at war;", `date` "1973", `created_published` "London, Heinemann Educational, 1973.", `medium` "192 p. illus., maps. 19 cm.", `call_number` "DF229.2 .W37 1973", and `notes` "Text on lining paper." `subject_headings` prints "Greece--History--Peloponnesian War, 431-404 B.C.--Juvenile literature". `library_of_congress_control_number` is "74167881". [[openlibrary-athens-at-war]] already prints Heinemann Educational, 1973, "192 p.," LCCN 74167881, and that call, plus series "The New windmill series, 171." This item does not print the series. It does print "19 cm.", "illus., maps.", the lining-paper note, and "Juvenile literature."

None of the three items prints Penguin, ISBN 0140440399, or "History of the Peloponnesian War" as its title. [[directed-studies-week-syllabi]] still prints "Thucydides, Rex Warner, Penguin, 1971." That line is not these records. The related item on each JSON that is the Penguin translation is LCCN 73174843, date 1972, call `DF229.T5 J6 1972`.

## Linked pages

[[openlibrary-athens-at-war]] · [[copyright-entries-warner-1971]] · [[loc-warner-finley-73174843]] · [[loc-cartwright-thucydides-1997]] · [[rex-warner]] · [[directed-studies]] · [[directed-studies-week-syllabi]] · [[self-taught-ivy-core]]
