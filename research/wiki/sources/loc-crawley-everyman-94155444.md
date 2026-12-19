# Library of Congress, LCCN 94155444

- Slug: `loc-crawley-everyman-94155444`
- URLs opened: https://www.loc.gov/item/94155444/?fo=json and https://lccn.loc.gov/94155444/marcxml on 26 November 2026
- Tier: 2 for what these Library of Congress files print. Not in `raw/`. Not a title page. Not Rex Warner.
- Status: KEEP for the imprint, ISBN, and pagination these files print. The editor name is CONTESTED between the JSON contributor list and MARC field 245. The attachment of this LCCN to a 1971 Penguin object is CONTESTED with [[ia-warner-xisbn]].

[[ia-warner-xisbn]] prints LCCN `94155444` in the `lccn` array of the object whose year is 1971, whose ISBN is 0140440399, and whose author string names Rex Warner and Penguin Books. These two files are the Library of Congress record for that control number.

The MARCXML control field 008 prints `940506s1993`. Field 010 prints `94155444`. Field 020 prints `0460871536` and `9780460871532`. Field 050 prints `DF229.T55` and `C7 1993`. Field 245$c prints "Thucydides ; translated by Richard Crawley ; edited by W. Robert Connor ; consultant editor for this volume, Richard Stoneman." Field 250 prints "New ed." Field 260 prints "London : J.M. Dent ; Vermont : Everyman, 1993." Field 300 prints "xxi, 490 p. : maps ; 20 cm." Field 440 prints "The Everyman library." One field 500 prints "Translation of: History of the Peloponnesian War." Another prints "Includes index." Field 504 prints "Bibliography: p. xxv-xxvii." Field 700 prints "Crawley, Richard, 1840-1893." and "Wick, T. E." Neither 700 field prints a relator. The record does not print Warner, Finley, Penguin, 1971, or 0140440399.

The item JSON `cite_this.chicago` field prints "Thucydides, Richard Crawley, and T. E Wick." It prints "London: J.M. Dent ; Vermont: Everyman, 1993." The `item.contributors` array prints "Thucydides.", "Crawley, Richard, 1840-1893.", and "Wick, T. E." The `medium` field prints "xxi, 490 p. : maps ; 20 cm." The `call_number` field prints "DF229.T55 C7 1993." That JSON does not print W. Robert Connor or Richard Stoneman. Field 245 does. Both files were opened. The editor names stay on both sides. Wick is on the JSON list and on field 700. Connor and Stoneman are on field 245.

The HTML search at https://search.catalog.loc.gov/search?option=lccn&query=94155444 returned the title "Library of Congress Catalog" and no bibliographic fields. That shell is a DROP. It is not this record.

[[hathitrust-warner-0140440393]] prints publish date 1972 and LCCN 73174843 for ISBN 9780140440393. The HathiTrust brief API for LCCN 94155444 returned `"records": {}` and `"items": []`. That empty response is a DROP. It does not replace this MARC. [[wikisource-crawley-thucydides]] is Crawley's English and names no year, no Everyman, and no ISBN 0460871536. This record does not open that text, and it does not open Warner.

## Linked pages

[[ia-warner-xisbn]] · [[hathitrust-warner-0140440393]] · [[wikisource-crawley-thucydides]] · [[loc-warner-finley-73174843]] · [[directed-studies-week-syllabi]] · [[rex-warner]] · [[self-taught-ivy-core]]
