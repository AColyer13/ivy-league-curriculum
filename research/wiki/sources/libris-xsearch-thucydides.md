# Libris xsearch for the Warner ISBN and for Grene

- Slug: `libris-xsearch-thucydides`
- URLs opened: https://libris.kb.se/xsearch?query=isbn:(0140440399)&format=json&n=10, https://libris.kb.se/xsearch?query=isbn:(0226327728)&format=json&n=5, https://libris.kb.se/xsearch?query=thucydides+warner+1971&format=json&n=5, and https://libris.kb.se/xsearch?query=isbn:(0140440399)+AND+1971&format=json&n=5 on 27 November 2026.
- Tier: 2 for what these National Library of Sweden search files print. Not in `raw/`. Not a title page. Not the text.
- Status: KEEP for the two ISBN hits and for the empty 1971 count. The keyword hit is a DROP as a Warner record. The HTML record pages were not opened.

The ISBN query for 0140440399 returned `"records": 1`. The list object prints `"identifier": "http://libris.kb.se/bib/4580135"`, `"title": "History of the Peloponnesian war"`, `"creator": "Thukydides, ca 460-ca 399 f.Kr."`, `"isbn": "0140440399"`, `"publisher": "Harmondsworth : Penguin"`, and `"date": "1972"`. `language` prints `grc` and `eng`. The object does not name Warner or Finley and does not print a page count. It does not print 1971.

The query `isbn:(0140440399) AND 1971` returned `"records": 0` and `"list": []`.

The ISBN query for 0226327728 returned `"records": 1`. The list object prints `"identifier": "http://libris.kb.se/bib/10906181"`, `"title": "The history"`, `"creator": "Herodotos, ca 480-ca 420 f.Kr."`, `"publisher": "Chicago : University of Chicago Press"`, and `"date": "1987"`. The `isbn` array prints `0226327701`, `0226327728`, and `9780226327723`. The object does not print a page count and does not name David Grene. It does not give the text. 1987 on this file joins the imprint year already printed on [[uchicago-press-grene-herodotus]]. It does not decide 710 against x, 699.

The query `thucydides warner 1971` returned `"records": 1`. That object prints `"identifier": "http://libris.kb.se/bib/19480528"`, `"title": "And the weak suffer what they must? : Europe's crisis and America's economic future"`, `"creator": "Varoufakis, Yanis, 1961-"`, `"publisher": "New York : Nation Books"`, and `"date": ["[2016]", "2016"]`. The ISBN array begins `9781568585048`. That record does not print Thucydides, Warner, Penguin, or 0140440399. Treating it as the Directed Studies edition is a DROP.

https://libris.kb.se/bib/4580135.json returned an Anubis challenge and no record. The MODS queries for `bib:4580135` and `bib:10906181` each returned `records="0"` and an empty mods collection. Those three fetches are a DROP. The xsearch JSON above is not this drop.

[[hollis-warner-thucydides]] and [[princeton-library-warner-1972]] print [1972] and 648 p. for ISBN 0140440399. This xsearch file prints 1972 and does not print 648. It does not print 1971. [[ia-owen-thucydides-1858]] is the opened scan whose MARC uses that ISBN. Its title page is not this Libris line.

## Linked pages

[[ia-owen-thucydides-1858]] · [[hollis-warner-thucydides]] · [[princeton-library-warner-1972]] · [[uchicago-press-grene-herodotus]] · [[david-grene]] · [[rex-warner]] · [[directed-studies-week-syllabi]] · [[self-taught-ivy-core]]
