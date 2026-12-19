# Internet Archive item dated 1971, Penguin Classics cover, no Warner on the thumbnail

- Slug: `ia-vari-thucydides-1971`
- URLs opened: the advanced-search JSON at https://archive.org/advancedsearch.php?q=title%3A%28peloponnesian%29+AND+year%3A1971+AND+mediatype%3A%28texts%29&fl[]=identifier&fl[]=year&fl[]=title&fl[]=creator&rows=30&page=1&output=json, https://archive.org/metadata/thucydideshistor0000vari, https://archive.org/download/thucydideshistor0000vari/thucydideshistor0000vari_meta.xml, and https://archive.org/download/thucydideshistor0000vari/__ia_thumb.jpg, on 28 November 2026.
- Tier: 2 for the metadata. The thumbnail is the opened cover image, not a title page and not a copyright page. Not in `raw/`.
- Status: KEEP for the date, the scan count, and the words on the thumbnail. Not "Rex Warner, Penguin, 1971." The text was not opened.

The year search printed `"numFound": 1`. The one doc prints `"identifier": "thucydideshistor0000vari"`, `"creator": "Various"`, `"title": "Thucydides History Of The Peloponnesian War"`, and `"year": 1971`.

The metadata and the meta.xml both print `date` "1971", `creator` "Various", `imagecount` "582", `publicdate` "2023-01-07 07:27:09", `identifier-ark` "ark:/13960/s2079pms4q1", and `access-restricted-item` "true". The notes print "Cut-off text on some pages due to tight binding" and "This book contains pen marking." Neither file prints Warner, Finley, Penguin, an ISBN, or a publisher. The DjVu text and the title-detection log returned HTTP 401. Those files were not opened.

The thumbnail prints "Penguin Classics", "THUCYDIDES", and "THE PELOPONNESIAN WAR". It does not print a year, "Rex Warner", or "Finley".

An ISBN search, https://archive.org/advancedsearch.php?q=isbn%3A0140440399&fl[]=identifier&fl[]=year&fl[]=title&rows=50&page=1&output=json, printed `"numFound": 3`. The three identifiers are `historyofpelopo000thuc`, `historyofpelopon0000thuc_k8l5`, and `historypeloponn01thucgoog`. Each of those docs prints `"year": 1972`. This 1971 item is not in that result. [[ia-owen-thucydides-1858]] is the third identifier, and its title page is Owen, M.DCCC.LVIII.

https://openlibrary.org/search.json?q=publish_year%3A1971%20thucydides%20warner printed `"numFound": 0` and `"numFoundExact": true`. [[openlibrary-athens-at-war]] already prints `publish_date` "1971" and Rex Warner, on a Dutton book. The search zero and that edition file stay. The zero does not erase the Dutton record, and the Dutton record does not print Penguin.

https://catalogue.bnf.fr/api/SRU?version=1.2&operation=searchRetrieve&query=bib.isbn%20all%20%220140440399%22&maximumRecords=3&recordSchema=dublincore printed `<srw:numberOfRecords>0</srw:numberOfRecords>`. That response does not print 1971.

A creator-and-title search for Grene and Herodotus, https://archive.org/advancedsearch.php?q=creator%3A%28grene%29+AND+title%3A%28herodotus%29+AND+mediatype%3A%28texts%29&rows=30&page=1&output=json, printed `"numFound": 0`. [[ia-grene-herodotus-marc]] was not in that result. Grene's text was not opened.

## Linked pages

[[rex-warner]] · [[openlibrary-athens-at-war]] · [[ia-owen-thucydides-1858]] · [[ia-grene-herodotus-marc]] · [[david-grene]] · [[directed-studies-week-syllabi]] · [[loc-warner-finley-73174843]] · [[self-taught-ivy-core]]
