# HarvardX, First Nights

- Slug: `harvardx-first-nights`
- URLs opened, 21 November 2026: the five Harvard PLL First Nights pages, their edX course pages, and two further Kelly opera pages on PLL
- Tier: 1, Harvard's own online listings and the edX course pages Harvard publishes through. Not in `raw/`.
- Status: KEEP. Audit is free and each First Nights certificate is 149 USD. One spelling of Handel's name is CONTESTED between two PLL pages. These courses are not the Columbia Music Humanities lists.

## First Nights, PLL

Each of the five pages prints "Free *", "Audit for Free", and "Add a Verified Certificate for $149". The dataLayer on each page prints `course_price` "0.00" and `course_certificate_price` "149.00". Platform "edX". School "Harvard Faculty of Arts & Sciences". Pace "self-paced". Instructor block: Thomas Forrest Kelly. The prose calls him "Morton B. Knafel Professor of Music". Each visible time line that belongs to that course is "3 - 5 hours per week". The page's own Course JSON-LD prints offer category "Free" and schedule `duration` "PT5H".

| PLL page | Published | Length on the page | Work the prose names |
| --- | --- | --- | --- |
| https://pll.harvard.edu/course/first-nights-monteverdi’s-l’orfeo-and-birth-opera | `article:published_time` 2016-09-27; modified 2026-03-23 | "3 weeks long"; JSON-LD `repeatCount` "3" | *L’Orfeo*, "premiered in Mantua in 1607". Kelly "guides learners through the first half" |
| https://pll.harvard.edu/course/first-nights-handel’s-messiah-and-baroque-oratorio | 2016-09-26; modified 2026-03-23 | "2 weeks long"; JSON-LD `repeatCount` "2" | *Messiah*, "premiered in Dublin on April 13, 1742". The sentence prints "George Frederic Handel" |
| https://pll.harvard.edu/course/first-nights-beethoven’s-9th-symphony-and-19th-century-orchestra | 2016-09-25; modified 2026-03-23 | "3 weeks long" | "Beethoven’s 9th Symphony premiered in Vienna in 1824". Kelly "guides learners through all four movements" |
| https://pll.harvard.edu/course/first-nights-berlioz’s-symphonie-fantastique-and-program-music-19th-century | 2016-09-24; modified 2026-03-23 | "3 weeks long" | "Six years after the premiere of Beethoven’s monumental Ninth Symphony". "a five-movement symphony" and "a narrative program". One later sentence prints "Symphony Fantastique" |
| https://pll.harvard.edu/course/first-nights-igor-stravinsky’s-rite-spring-modernism-ballet-and-riots | 2016-09-23; modified 2026-03-23 | "3 weeks long" | *The Rite of Spring*, "premiered in Paris in 1913" |

`item_list_name` on each First Nights page ends "February 2026". That string is a list label. It is not a sentence that the course began in February 2026.

## First Nights, edX Course nodes

Opened from the links on those PLL pages. Each Course node prints `isAccessibleForFree` true, offer category "Partially Free", a paid offer at 149 USD, and an "edX Certificate" at 149 USD. Instructor description, where the node prints one, is "Morton B. Knafel Professor of Music". Weekly schedule `duration` is "PT4H". "PT4H" sits inside the PLL line "3 - 5 hours per week", and the PLL JSON-LD "PT5H" is the top of that same range. That pair is not a new contest. The same ruling is already on [[harvardx-architectural-imagination]].

| Code | `timeRequired` | `repeatCount` | `totalHistoricalEnrollment` | Schedule start printed |
| --- | --- | --- | --- | --- |
| HarvardX+MUS24.1x | P3W | 3 | 22327 | 2025-12-03T12:00:00.000Z |
| HarvardX+MUS24.2x | P2W | 2 | 24706 | 2025-12-03T05:00:00.000Z |
| HarvardX+MUS24.3x | P3W | 3 | 53596 | 2025-12-03T12:00:00.000Z |
| HarvardX+MUS24.4x | P3W | 3 | 13270 | 2025-12-03T12:00:00.000Z |
| HarvardX+MUS24.5x | P3W | 3 | 26011 | 2025-12-03T12:00:00.000Z |

MUS24.1x name: "First Nights - Monteverdi’s L’Orfeo and the Birth of Opera". MUS24.2x: "First Nights - Handel's Messiah and Baroque Oratorio". MUS24.3x: "First Nights - Beethoven's 9th Symphony and the 19th Century Orchestra". The MUS24.3x instructor array is empty. The PLL page for that course names Kelly. An empty array does not name a different instructor. MUS24.4x: "First Nights - Berlioz’s Symphonie Fantastique and Program Music in the 19th Century". MUS24.5x: "First Nights - Stravinsky’s Rite of Spring: Modernism, Ballet, and Riots". Each of those four nodes other than MUS24.3x names Thomas Forrest Kelly.

MUS24.1x `datePublished` is "2019-09-11T14:16:45.145Z". MUS24.1x `dateModified` is "2025-08-20T12:42:52.429Z". The PLL `article:published_time` for that course is 2016-09-27. Those are the dates the two pages print. A search-result price of $372.50 and $745 was not on this Course node. That pair is a DROP.

## Two further Kelly pages, opened as the countercheck

https://pll.harvard.edu/course/18th-century-opera-handel-mozart. "18th-Century Opera: Handel & Mozart". `article:published_time` 2018-09-13. "3 weeks long". "3 - 4 hours per week". JSON-LD `duration` "PT4H", `repeatCount` "3", offer category "Free". "Audit for Free" and "Add a Verified Certificate for $209". `course_price` "0.00". `course_certificate_price` "209.00". `item_list_name` ends "December 2025". The prose says George Frideric Handel premiered *Giulio Cesare* in London in 1724, then "fast-forward 63 years" to Mozart’s *Don Giovanni* at the Estates Theatre in Prague. The edX URL on the page was not opened.

https://pll.harvard.edu/course/19th-century-opera-meyerbeer-wagner-verdi. "6 weeks long". "3 - 5 hours per week". JSON-LD `duration` "PT5H", `repeatCount` "6". Certificate "$209". `course_certificate_price` "209.00". `item_list_name` ends "May 2025". `article:published_time` 2018-10-31. The prose names Meyerbeer’s *Les Huguenots* at the Paris Opéra in 1836, Wagner’s *Das Rheingold* at Bayreuth in 1876, "the opening opera of his four-part saga Der Ring des Nibelungen", and Verdi’s *Otello* in Milan in 1887, "his first opera after a fifteen-year hiatus". The edX URL on the page was not opened.

## CONTESTED

The Messiah page prints "George Frederic Handel". The 18th-century opera page prints "George Frideric Handel". Both are Harvard PLL pages opened the same day. Both spellings stay.

## Countercheck

[[core100-music-humanities]] prints *L’ Orfeo*, Handel’s *Messiah*, Beethoven’s Symphony no. 5 and Symphony no. 7, *Symphonie fantastique*, and *Le Sacre du printemps (The Rite of Spring)*. The first-half *L’Orfeo* lecture, the *Messiah* lecture, the Berlioz lecture, and *The Rite of Spring* lecture name those four works. They do not name a score, a movement, or an edition. Beethoven’s 9th, Vienna, 1824, four movements, is not Symphony no. 5 and not Symphony no. 7. *Giulio Cesare* is not *Messiah*. *Don Giovanni* is not *Le Nozze di Figaro*. *Otello* is not *La Traviata*. *Das Rheingold* is named as the opening opera of *Der Ring des Nibelungen*. The Centennial bullet is "The Ring Cycle". [[columbia-music-humanities-class]] names Monteverdi, Beethoven, and Stravinsky as people and names no work. It does not name Handel or Berlioz. That people list remains C8 on [[columbia-shared-core]]. These Harvard pages do not replace it.

## Linked pages

[[thomas-forrest-kelly]] · [[music-humanities]] · [[core100-music-humanities]] · [[columbia-music-humanities-class]] · [[free-published-lectures]] · [[free-published-courses]] · [[self-taught-ivy-core]] · [[yale-online-classical-music]]
