# Harvard Library HOLLIS, Warner's Thucydides

- Slug: `hollis-warner-thucydides`
- URLs opened: https://api.lib.harvard.edu/v2/items.json?q=isbn:0140440399&limit=25, https://hollis.harvard.edu/primaws/rest/pub/pnxs/L/alma990006838280203941?vid=01HVD_INST:HVD2&lang=en, https://hollis.harvard.edu/primaws/rest/pub/pnxs/L/alma990072952100203941?vid=01HVD_INST:HVD2&lang=en, and https://hollis.harvard.edu/primaws/rest/pub/pnxs/L/alma99153746016803941?vid=01HVD_INST:HVD2&lang=en on 27 November 2026. A separate query, https://api.lib.harvard.edu/v2/items.json?q=%22History+of+the+Peloponnesian+War%22+Warner+1971&limit=10, printed `"numFound": 0`.
- Tier: 2 for what these Harvard catalog files print. Not in `raw/`. Not a title page.
- Status: KEEP for the three records and the empty 1971 query. The Lamont call year 1975 is CONTESTED with the bibliographic date [1972]. The 1986 imprint is CONTESTED with c1985. The 1954 LCCN string is CONTESTED with [[loc-budney-55010440]]. None of these files prints 1971.

The ISBN query returned `"numFound": 3`.

Record `990006838280203941`. The PNX `display.creationdate` prints "1972". `display.publisher` prints "Harmondsworth, Eng., Baltimore] Penguin Books [1972]". `display.format` prints "648 p. maps. 19 cm." `display.edition` prints "[Rev. ed." `display.lds14` prints "Translated by Rex Warner, with an introd. and notes by M. I. Finley." `display.lds13` prints "Bibliography: p. [621]-623." `addata.isbn` prints "0140440399". `addata.lccn` prints "^^^73174843^//r863". `addata.oclcid` prints "(ocolc)777896". Warner's contributor line prints "[tr]". Finley's contributor line prints no relator. Holdings: Lamont Library, call `DF229.T5 W3 1975`; Widener Library, Center for Hellenic Studies, and Harvard Divinity School Library, each call `DF229.T5 J6 1972`. The bibliographic classification string in `enrichment.bibVirtualBrowseObject` prints `df"229 t5ǂj6 1972`.

Record `990072952100203941`. `display.creationdate` prints "1986, c1954". `display.publisher` prints "New York : Penguin Books, 1986, c1954." `display.format` prints "648 p., [6] p. of plates : maps ; 19 cm." `display.identifier` prints "0140440399 (pbk.)". `display.lds14` prints "Thucydides ; translated by Rex Warner ; with an introduction and notes by M. I. Finley." `addata.date` prints both "1986 - 1954" and "1986, c1954". `addata.oclcid` prints "(ocolc)16643250". The contributor array names Warner and does not name Finley. Holdings: Harvard Kennedy School, call `DF229.T5 W37 1986`; Widener Library, call `DF229.T5 W3 1985`.

Record `99153746016803941`. `display.creationdate` prints "1954". `display.publisher` prints "Melbourne; London; Baltimore, Penguin Books [1954]". `display.format` prints "553 pages : maps, 18 cm." `display.lds14` prints "Thucydides ; translated with an introduction by Rex Warner." `display.series` prints "Penguin classics L39." `addata.oclcid` prints "(ocolc)990997". `addata.lccn` prints "a  55010440". The LibraryCloud MODS for the same MMS prints that LCCN as "a 55010440" and marks ISBN 0140440399 `"@invalid": "yes"`. The PNX `addata` block does not print an `isbn` field. Contributors: "Vidal, Gore, 1925-2012 [former owner, annotator]" and "Warner, Rex, 1905-1986 [translator]". The holding is Houghton Library, call `AC95.V6675.Zz964t`. The bib browse call prints `df"229 t5ǂw3 1954`. This record does not name Finley.

The query that included the year 1971 returned `"numFound": 0` and `"items": null`. That count is what the API printed. It is not a title page.

[[princeton-library-warner-1972]] prints [1972], 648 p., and OCLC 777896 for ISBN 0140440399, and its call numbers print 1972. The Lamont `W3 1975` sits on a record whose publisher line is [1972]. A shelf year is not that imprint, and it is not 1971. [[ia-extramarc-warner-c1985]] prints c1985 and 648 p. with no plate count. This 1986 record prints "1986, c1954" and "[6] p. of plates". Both stay. [[jhs-gomme-warner-1955]] prints 553 pages and London, 1954. This 1954 record prints 553 pages and Melbourne. The place stays contested. The LCCN on this 1954 record is the number opened as [[loc-budney-55010440]], which is not Thucydides.

https://s3.amazonaws.com/harvard.librarycloud.marc/990006838280203941, the same host for `990072952100203941`, and the same host for `99153746016803941` each returned AccessDenied. Those MARC files are a DROP. The MODS and the PNX files above were opened.

## Linked pages

[[princeton-library-warner-1972]] · [[loc-budney-55010440]] · [[hollis-grene-herodotus]] · [[ia-extramarc-warner-c1985]] · [[jhs-gomme-warner-1955]] · [[yale-quicksearch-warner-1972]] · [[rex-warner]] · [[m-i-finley]] · [[gore-vidal]] · [[directed-studies-week-syllabi]] · [[self-taught-ivy-core]]
