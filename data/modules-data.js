export const COURSE_META = {
  code: "KAA/BDEAZ",
  title: "Dějiny anglicky mluvících zemí",
  englishTitle: "History of the English-Speaking Countries",
  faculty: "Fakulta filozofická, Univerzita Pardubice (KAA)",
  semester: "Zimní semestr 2026/2027",
  moodleUrl: "https://moodle.upce.cz/course/view.php?id=9866",
  syllabusFile: "materials/DEAZ_2_2_2_.doc",
  evaluation: {
    attendance: "Přednášky jsou povinné (lze vynechat maximálně 2 přednášky). Bez splnění docházky nelze jít ke zkoušce.",
    exam: "Závěrečný písemný test v angličtině vycházející z přednášek, prezentací a doporučené četby (30–40 otázek typu doplňovačka / krátká odpověď, viz Mock Test).",
    firstTerm: "16. 12. (Week 13)"
  }
};

export const COURSE_MODULES = [
  {
    id: "week-0",
    weekLabel: "Úvod & Sylabus",
    date: "Sylabus",
    region: "overview",
    title: "Organizace kurzu a požadavky",
    englishTitle: "Course Overview & Syllabus",
    summaryCz: "Základní organizační pokyny k předmětu KAA/BDEAZ. Kurz mapuje dějiny Velké Británie od pravěku po 20. století a dějiny USA od předkolumbovské Ameriky přes vznik federace a občanskou válku až po studenou válku.",
    slides: [
      {
        heading: "Hodnocení a podmínky zápočtu / zkoušky",
        bullets: [
          "Povinná docházka na přednášky (max. 2 absence).",
          "Závěrečný písemný test v angličtině (30–40 doplňovacích a výběrových otázek z přednášek a četby).",
          "Prezentace slouží jako kostra pro vlastní poznámky – k hlubšímu pochopení jsou přiloženy doplňkové texty."
        ]
      }
    ],
    keyTerms: [
      { term: "Compulsory attendance", desc: "Max. 2 missed lectures allowed" },
      { term: "Final written exam", desc: "30–40 questions based on lectures & readings" }
    ],
    readingDigest: null,
    files: [
      { name: "DEAZ_2_2_2_.doc", label: "Course Syllabus (DEAZ)", path: "materials/DEAZ_2_2_2_.doc", type: "DOC" }
    ],
    links: []
  },
  {
    id: "week-1",
    weekLabel: "Týden 1",
    date: "23. 9.",
    region: "britain",
    title: "Pravěk, Keltové, Římané a Anglosasové",
    englishTitle: "How Britain Began (Pre-Christian to Anglo-Saxon Britain)",
    summaryCz: "Nejstarší osídlení Britských ostrovů od paleolitu přes neolitické Iberijce (henge monumenty, Avebury, White Horse of Uffington) a dvě vlny Keltů až po římskou provincii Britannia (43–410 n. l.) a následné germánské osídlení Anglosasy a nájezdy Vikingů, kterým čelil Alfréd Veliký.",
    slides: [
      {
        heading: "Palaeolithic Britain & The Iberians",
        bullets: [
          "First inhabitants: Gower Peninsula (Wales), Cheddar Gorge, Creswell Crags (Derbyshire).",
          "The Iberians (close of the 3rd millennium BC): hillside carvings (The White Horse of Uffington), burial mounds, henges (Avebury)."
        ]
      },
      {
        heading: "The Celts (600 BC – 43 AD)",
        bullets: [
          "Arrived in two phases: ~600 BC from central & western Europe (today's Germany, Austria, Bohemia) and ~400 BC from Marne and Brittany (France).",
          "Built hill forts and created distinctive Celtic artwork."
        ]
      },
      {
        heading: "The Romans (43 AD – 410 AD)",
        bullets: [
          "Roman conquest started in the 1st century AD (43 AD; note slide typo '43BC – 410AD', Mock Test confirms 1st century AD).",
          "Key legacy: growing cities (Bath, Chester), building infrastructure (roads), and Hadrian's Wall in the north."
        ]
      },
      {
        heading: "The Anglo-Saxons & The Vikings (449 – 1066)",
        bullets: [
          "Anglo-Saxon settlement from 449 AD and spread of Anglo-Saxon Christianity.",
          "Viking raids and resistance led by Alfred the Great.",
          "The Anglo-Saxon Chronicle (including the poem on the Battle of Brunanburh / Æthelstan)."
        ]
      }
    ],
    keyTerms: [
      { term: "Avebury / White Horse of Uffington", desc: "Neolithic/Iberian henge & hillside chalk carving" },
      { term: "Hadrian's Wall", desc: "Roman fortification in northern Britain (1st–5th c. AD)" },
      { term: "Bath & Chester", desc: "Major Roman towns/fortresses in Britannia" },
      { term: "Alfred the Great", desc: "Anglo-Saxon king resisting the Vikings" },
      { term: "The Anglo-Saxon Chronicle", desc: "Primary Old English historical chronicle" }
    ],
    readingDigest: null,
    files: [
      { name: "How_Britain_Began_4_.pptx", label: "How Britain Began (Prezentace)", path: "materials/How_Britain_Began_4_.pptx", type: "PPTX" }
    ],
    links: [
      { label: "More on Doggerland (National Geographic)", url: "https://education.nationalgeographic.org/resource/doggerland/" }
    ]
  },
  {
    id: "week-2",
    weekLabel: "Týden 2",
    date: "30. 9.",
    region: "britain",
    title: "Raný středověk a normanská Anglie",
    englishTitle: "Early Middle Ages & Norman Conquest",
    summaryCz: "Po bitvě u Hastingsu (1066) zavádí Vilém Dobyvatel v Anglii přísný feudální systém, staví normanské hrady a roku 1086 nechává sepsat Domesday Book. Jindřich II. posiluje královskou moc a Common Law (spor s Tomášem Becketem) a Jan Bezzemek je roku 1215 nucen podepsat Magnu Chartu.",
    slides: [
      {
        heading: "Norman Conquest & Consolidation",
        bullets: [
          "Battle of Hastings (1066): William of Normandy claims the throne from King Harold (depicted on the Bayeux Tapestry).",
          "Domesday Book (1086): comprehensive land & property survey of England.",
          "Norman Castles built across the country to secure control."
        ]
      },
      {
        heading: "Henry II (1154–1189)",
        bullets: [
          "Expansion of Anglo-Norman territory – the Angevin Empire.",
          "Centralisation of legal power – the English Common Law.",
          "Asserted power of the state over the Church -> famous conflict with Archbishop Thomas Becket."
        ]
      },
      {
        heading: "John I Plantagenet, the Lackland (r. 1199–1216)",
        bullets: [
          "Brother of Richard the Lionheart; constantly fighting with his own gentry/barons.",
          "Forced to sign the Magna Carta in 1215 (limiting royal power).",
          "Negative historical image – the evil king in the legends of Robin Hood."
        ]
      },
      {
        heading: "Feudalism, Demography & Medieval Church",
        bullets: [
          "Social structure: liberi (freemen), milites (knights), servi (serfs/unfree).",
          "Feudal pyramid for military, political, and legal control; manorial estate as the basic economic unit.",
          "Demography around 1200: ~4 million people, life expectancy ~25 years.",
          "Medieval Church: Norman Cathedrals (e.g., York Minster), benefits of Christianity vs. tension between Church and Crown."
        ]
      }
    ],
    keyTerms: [
      { term: "Battle of Hastings (1066)", desc: "William of Normandy defeats Harold; Bayeux Tapestry" },
      { term: "Domesday Book (1086)", desc: "Great survey of English landholders & manors" },
      { term: "English Common Law", desc: "Unified royal legal system developed under Henry II" },
      { term: "Thomas Becket", desc: "Archbishop killed in conflict between Crown and Church" },
      { term: "Magna Carta (1215)", desc: "Charter signed by King John limiting royal authority" },
      { term: "Manorial estates", desc: "Individual feudal economic units run by lords" }
    ],
    readingDigest: {
      title: "Výtah z četby: Medieval Britain (Franco-Norman Conquest & Life on the Manor)",
      points: [
        "William became sole lord of all English soil; ~180 barons held scattered manors in exchange for ~5,000 knights (plus ~800 from bishops/abbots).",
        "Compact blocks existed only on dangerous borders (Scotland, Wales) — e.g., Prince-Bishop of Durham, earls of Chester & Shrewsbury.",
        "Manor = landed estate + peasant services/rents + manorial law-court (not always identical with a single village).",
        "Royal Forests had severe Forest Courts protecting deer and timber.",
        "Villeins (unfree peasants) worked open-field strips; could gain freedom by living in a chartered borough for a year and a day."
      ]
    },
    files: [
      { name: "Early_Middle_Ages_1_2_2_.pptx", label: "Early Middle Ages (Prezentace)", path: "materials/Early_Middle_Ages_1_2_2_.pptx", type: "PPTX" },
      { name: "medieval_Britain.pdf", label: "Medieval Society – Extra Reading (PDF)", path: "materials/medieval_Britain.pdf", type: "PDF" }
    ],
    links: []
  },
  {
    id: "week-3",
    weekLabel: "Týden 3",
    date: "7. 10.",
    region: "britain",
    title: "Pozdní středověk a anglická renesance (Tudorovci)",
    englishTitle: "Late Middle Ages and Renaissance",
    summaryCz: "Krize 14. století přináší skotské války za nezávislost, Stoletou válku s Francií, černou smrt (1348–50), selské povstání (1381) a kritiku církve (John Wycliffe). Po Válkách růží nastupují Tudorovci (1485): Jindřich VIII. zakládá anglikánskou církev, Marie I. dočasně vrací katolicismus a Alžběta I. dovádí Anglii k vítězství nad Španělskou armadou (1588).",
    slides: [
      {
        heading: "Late Medieval Crises & Wars",
        bullets: [
          "Scottish Rebellions: 1297 Battle of Stirling Bridge, 1298 Battle of Falkirk, 1314 Battle of Bannockburn.",
          "Hundred Years' War (England vs. France — key battles e.g. Crécy, Poitiers, Agincourt).",
          "Black Death (1348–1350, 1360): plague epidemic killing 30–50% of the English population.",
          "Peasants' Revolt (1381).",
          "Criticism of Medieval Church: John Wycliffe (1331–1384) – criticized papacy & monastic life, translated the Bible into English."
        ]
      },
      {
        heading: "Wars of the Roses (1455 – 1485)",
        bullets: [
          "Dynastic conflict between Lancaster and York: Henry VI, Margaret of Anjou, Richard III, Henry VII (Tudor victory at Bosworth 1485)."
        ]
      },
      {
        heading: "English Renaissance & The Tudors (1485 – 1660)",
        bullets: [
          "Henry VIII (1491–1547, r. from 1509): established the Church of England, expanded royal power, legal annexation of Wales in 1535.",
          "Mary I (1516–1558, r. from 1553): reinstated Roman Catholic Church in England, loss of Calais.",
          "Elizabeth I (1533–1603, r. from 1558): return to the Anglican Church, conflict with Mary, Queen of Scots, 1588 defeat of the Spanish Armada."
        ]
      }
    ],
    keyTerms: [
      { term: "Hundred Years' War", desc: "Longest war between England & France (e.g., Battle of Crécy)" },
      { term: "Black Death (1348–1350)", desc: "Plague claiming 30–50% of England's population" },
      { term: "Peasants' Revolt (1381)", desc: "Major English uprising after Black Death" },
      { term: "John Wycliffe", desc: "14th-century church reformer & English Bible translator" },
      { term: "Wars of the Roses (1455–1485)", desc: "Ended with Henry VII founding the Tudor dynasty" },
      { term: "Spanish Armada (1588)", desc: "Defeated by Elizabeth I's England" }
    ],
    readingDigest: null,
    files: [
      { name: "Late_Middle_Ages_and_Renaissance.pptx", label: "Late Middle Ages and Renaissance (Prezentace)", path: "materials/Late_Middle_Ages_and_Renaissance.pptx", type: "PPTX" }
    ],
    links: [
      { label: "Further study resources on Tudor England (BBC Teach)", url: "https://www.bbc.co.uk/teach/how-the-tudor-dynasty-shaped-modern-britain/zrhdbdm" }
    ]
  },
  {
    id: "week-4",
    weekLabel: "Týden 4",
    date: "14. 10.",
    region: "britain",
    title: "Stuartovci, občanská válka a restaurace",
    englishTitle: "Stuart Britain & The Restoration Period",
    summaryCz: "Po vymření Tudorovců nastupuje skotská dynastie Stuartovců (1603). Spor o absolutismus vede za Karla I. k občanské válce, popravě krále a republice/protektorátu Olivera Cromwella (1649–1660). Restaurace Karla II. (1660) přináší velký mor (1665) i požár Londýna (1666), po Slavné revoluci (1688) vládnou Vilém a Marie a roku 1707 vzniká Act of Union.",
    slides: [
      {
        heading: "Early Stuarts: James I & Charles I",
        bullets: [
          "James I (r. 1603–1625): Scottish king uniting crowns, financial problems, disregard for public opinion, relations with Spain.",
          "Charles I (r. 1625–1649): dismissed Parliament in 1629 -> 11 years of Personal Rule; religious pressure, financial and political tensions."
        ]
      },
      {
        heading: "The Interregnum (1649 – 1660)",
        bullets: [
          "1649–1654 Commonwealth; 1654–1660 Protectorate under Oliver Cromwell (followed briefly by Richard Cromwell).",
          "Royalists + radical opposition, colonial success, tensions with Irish Catholics."
        ]
      },
      {
        heading: "Restoration & Glorious Revolution",
        bullets: [
          "Charles II (r. 1660–1685): 'the Merry Monarch', Restoration Period, colonial wars with the Dutch in North America, alliance with France.",
          "Great Plague of London (1665) & Great Fire of London (September 1666 – destroyed 87 churches and 13,200 houses).",
          "James II (r. 1685–1688): last Catholic king, Exclusion Crisis, rise of Tories and Whigs.",
          "William III of Orange (1688–1702) & Mary II (1688–1694): joint sovereigns; Battle of the Boyne (1689/1690)."
        ]
      },
      {
        heading: "Queen Anne & Puritanism",
        bullets: [
          "Anne Stuart (r. 1702–1714): 1707 Act of Union between England and Scotland.",
          "Puritanism: strict Protestant movement -> Pilgrim Fathers and Plymouth Plantation (1620)."
        ]
      }
    ],
    keyTerms: [
      { term: "The Stuarts", desc: "Scottish dynasty of absolute rulers in 17th-century Britain" },
      { term: "Interregnum (1649–1660)", desc: "Commonwealth & Cromwell's Protectorate between Charles I and Charles II" },
      { term: "Tories and Whigs", desc: "Traditional British political parties emerging under James II" },
      { term: "Great Plague (1665) & Great Fire (1666)", desc: "Twin catastrophes in Restoration London" },
      { term: "Act of Union (1707)", desc: "United England and Scotland under Queen Anne" }
    ],
    readingDigest: null,
    files: [
      { name: "Stuart_Britain_2_2_.pptx", label: "Stuart Britain (Prezentace)", path: "materials/Stuart_Britain_2_2_.pptx", type: "PPTX" }
    ],
    links: [
      { label: "Stuart Period – extra materials (English Heritage)", url: "https://www.english-heritage.org.uk/learn/story-of-england/stuarts/" }
    ]
  },
  {
    id: "week-5",
    weekLabel: "Týden 5",
    date: "21. 10.",
    region: "britain",
    title: "Británie v 18. století (Hannoverci a impérium)",
    englishTitle: "Georgian Britain: The 18th Century",
    summaryCz: "Po smrti královny Anny nastupuje hannoverská dynastie (Jiří I.–III.) a moc se přesouvá k parlamentu a úřadu premiéra (Robert Walpole). Británie přečkává krach South Sea Bubble (1720), potlačuje jakobitské povstání u Cullodenu (1746), vede války s Francií a Španělskem, ztrácí americké kolonie (1775–1783) a vstupuje do průmyslové revoluce.",
    slides: [
      {
        heading: "18th Century Sovereigns",
        bullets: [
          "Queen Anne (1702–1714): 1707 Act of Union, fight for control over Parliament and influence over the Queen.",
          "George I of Hanover (1714–1727): growing importance of government and Parliament, emergence of Prime Minister, 1720 South Sea Bubble.",
          "George II (1727–1760): continental wars; 1746 Battle of Culloden (defeat of Jacobites in Scotland).",
          "George III (1760–1820): attempted to restore royal influence; 1775–1783 war with American colonies; anti-French alliance escalating into Napoleonic Wars; George IV as Prince Regent from 1811."
        ]
      },
      {
        heading: "Key Politicians & Domestic Affairs",
        bullets: [
          "Robert Walpole (1721–1742) – Britain's first Prime Minister.",
          "William Pitt the Elder (1756–61, 1766–68) & William Pitt the Younger (1783–1801, 1804–06).",
          "Jacobites: post-1688 supporters of the Stuart dynasty and divine right; crushed at Culloden (1746).",
          "Domestic life: rebuilding London (Christopher Wren), urbanisation and poverty, Enlightenment science."
        ]
      }
    ],
    keyTerms: [
      { term: "Robert Walpole", desc: "First British Prime Minister (18th century, 1721–1742)" },
      { term: "South Sea Bubble (1720)", desc: "Major financial crash under George I" },
      { term: "Jacobites / Culloden (1746)", desc: "Stuart supporters defeated in Scotland" },
      { term: "William Pitt (Elder & Younger)", desc: "Key 18th-century wartime British PMs" },
      { term: "Christopher Wren", desc: "Architect who rebuilt London after the Great Fire" }
    ],
    readingDigest: {
      title: "Výtah z četby: 18th Century Britain (DOCX)",
      points: [
        "1714: Georg Ludwig (George I) inherited a politically divided Britain where Whig oligarchy consolidated power under Walpole.",
        "Walpole maintained peace, lowered land taxes, avoided religious controversy, and managed Parliament through patronage.",
        "Mid-century: Seven Years' War (led by Pitt the Elder) brought massive colonial gains in North America and India.",
        "Under George III, loss of the 13 American colonies (1775–1783) coincided with the onset of the Industrial Revolution and later French/Napoleonic Wars."
      ]
    },
    files: [
      { name: "The_18th_Century_Britain.pptx", label: "The 18th Century Britain (Prezentace)", path: "materials/The_18th_Century_Britain.pptx", type: "PPTX" },
      { name: "18th_century_Britain.docx", label: "18th Century Britain – Extra Reading (DOCX)", path: "materials/18th_century_Britain.docx", type: "DOCX" }
    ],
    links: [
      { label: "Georgian Britain (English Heritage)", url: "https://www.english-heritage.org.uk/learn/story-of-england/georgians/" }
    ]
  },
  {
    id: "week-6",
    weekLabel: "Týden 6",
    date: "28. 10.",
    region: "overview",
    title: "Státní svátek – Výuka neproběhla",
    englishTitle: "Bank Holiday (No Class)",
    summaryCz: "Dne 28. října proběhl státní svátek (Den vzniku samostatného československého státu), přednáška se nekonala.",
    slides: [],
    keyTerms: [],
    readingDigest: null,
    files: [],
    links: []
  },
  {
    id: "week-7",
    weekLabel: "Týden 7",
    date: "4. 11.",
    region: "britain",
    title: "19. století a viktoriánská Británie",
    englishTitle: "19th Century & Victorian Britain",
    summaryCz: "Začátek 19. století formují napoleonské války (Trafalgar 1805, Waterloo 1815) a unie s Irskem (1801). Po zrušení obchodu s otroky (1807) a otroctví (1833) a politických reformách 30. let nastupuje královna Viktorie (1837–1901) – éra průmyslové revoluce, soupeření Disraeliho a Gladstona i koloniálních konfliktů (Indické povstání 1857, Búrská válka).",
    slides: [
      {
        heading: "Napoleonic Wars & Union with Ireland",
        bullets: [
          "George III (longest-reigning monarch before Victoria); 1800 Act of Union with Ireland (effective 1801 – Ireland was the last country to join Britain and form the UK).",
          "Napoleonic Wars: 1803 war resumed, 1805 Battle of Trafalgar, 1806 Continental trade blockade, 1815 Battle of Waterloo."
        ]
      },
      {
        heading: "George IV & William IV: Reforms",
        bullets: [
          "George IV (Prince Regent 1811–1820, King 1820–1830): 1829 Catholic Emancipation.",
          "William IV (1830–1837): Political reforms of the 1830s (note slide typo '1930's' refers to 1830s Reform Act era)."
        ]
      },
      {
        heading: "Queen Victoria (1837 – 1901)",
        bullets: [
          "Included primary-source diary extract of Victoria learning she became Queen at age 18.",
          "Key figures: Prince Albert, Lord Melbourne, Benjamin Disraeli vs. William Gladstone; Second Reform Act of 1867.",
          "Domestic affairs: Industrial Revolution – Poor Laws, Factory Acts, social tensions and revolts."
        ]
      },
      {
        heading: "Imperial Affairs & Abolition",
        bullets: [
          "1807 – Act passed for the abolition of the slave trade in British colonies.",
          "1833 – Slavery Abolition Act.",
          "1857 – Indian Mutiny.",
          "1899–1902 – Anglo-Boer War."
        ]
      }
    ],
    keyTerms: [
      { term: "Battle of Trafalgar (1805)", desc: "Famous British naval victory during the Napoleonic Wars" },
      { term: "Act of Union with Ireland (1800/1801)", desc: "Ireland was the last country to join and form the UK" },
      { term: "Slavery Abolition Act (1833)", desc: "Abolished slavery across most of the British Empire (trade banned 1807)" },
      { term: "Queen Victoria (1837–1901)", desc: "Longest-reigning monarch of the 19th c.; Disraeli & Gladstone" },
      { term: "Indian Mutiny (1857) / Anglo-Boer War (1899–1902)", desc: "Major 19th-century imperial conflicts" }
    ],
    readingDigest: null,
    files: [
      { name: "19th_Century_Britain_2_.pptx", label: "19th Century Britain (Prezentace)", path: "materials/19th_Century_Britain_2_.pptx", type: "PPTX" }
    ],
    links: [
      { label: "Victorian History Browser (History.com)", url: "https://www.history.com/topics/19th-century/victorian-era-timeline" }
    ]
  },
  {
    id: "week-8",
    weekLabel: "Týden 8",
    date: "11. 11.",
    region: "britain",
    title: "Británie ve 20. století (Války, impérium a Irsko)",
    englishTitle: "20th Century in Britain",
    summaryCz: "Od smrti královny Viktorie (1901), boje sufražetek a 1. světové války (Ypres, Somma, Velikonoční povstání v Irsku 1916) přes meziválečnou krizi a politiku appeasementu Nevilla Chamberlaina k 2. světové válce pod vedením Winstona Churchilla. Poválečná obnova a rozpad impéria vedou přes Thatcherovou až k mírovému procesu v Severním Irsku za Tonyho Blaira.",
    slides: [
      {
        heading: "Before WWI & WWI (1901 – 1918)",
        bullets: [
          "1901 – death of Queen Victoria; social issues (labour representation, education, healthcare, pensions), Women's rights (the suffragettes), Ulster Home Rule Act.",
          "WWI: Britain entered August 4, 1914; battles of Ypres, Somme, Passchendaele; 1916 Easter Rising in Ireland; Armistice of November 11, 1918."
        ]
      },
      {
        heading: "Inter-War Years & WWII",
        bullets: [
          "1920 Government of Ireland; global economic crisis; rise of European nationalism.",
          "Appeasement policy of Prime Minister Neville Chamberlain.",
          "WWII (Sept 1939 – May 1945): Winston Churchill, Battle of Britain, the Blitz, 'stiff-upper-lip attitude'."
        ]
      },
      {
        heading: "Post-War to Late 20th Century",
        bullets: [
          "Post-war reconstruction, rationing, 1950s consumerism, decline of the Empire, racial issues.",
          "1960–61 defining Commonwealth relations; human rights movement; 1969 beginning of the Irish 'Troubles'.",
          "1970s 'dishonest' decade; Margaret Thatcher years; 1990s (1994 Irish Peace Process), Tony Blair's Labour government."
        ]
      }
    ],
    keyTerms: [
      { term: "The Suffragettes", desc: "Campaigners for women's voting rights in early 20th c." },
      { term: "Neville Chamberlain", desc: "PM associated with the policy of Appeasement before WWII" },
      { term: "Winston Churchill / The Blitz", desc: "Wartime PM & German bombing campaign during Battle of Britain" },
      { term: "The Troubles (1969–1990s)", desc: "Ethno-nationalist conflict in Northern Ireland" },
      { term: "Tony Blair", desc: "Labour PM who helped negotiate peace in Northern Ireland (late 1990s)" }
    ],
    readingDigest: null,
    files: [
      { name: "20th_Century_Britain_2_.pptx", label: "20th Century Britain (Prezentace)", path: "materials/20th_Century_Britain_2_.pptx", type: "PPTX" },
      { name: "Mocktest.docx", label: "Mock Test – Zadání (DOCX)", path: "materials/Mocktest.docx", type: "DOCX" }
    ],
    links: []
  },
  {
    id: "week-9",
    weekLabel: "Týden 9",
    date: "18. 11. / 20. 11.",
    region: "usa",
    title: "Předkolumbovská a koloniální Amerika, válka za nezávislost",
    englishTitle: "Pre-Colonial & Colonial America, War of Independence",
    summaryCz: "Samostudium pokrývající první osadníky v Severní Americe, vznik 13 britských kolonií (Jamestown 1607, Plymouth 1620, Massachusetts Bay Colony – puritáni/Pilgrim Fathers), rozdíly mezi Novou Anglií, středními a jižními koloniemi, Sedmiletou válku (1754–63) a cestu k nezávislosti (Stamp Act, Bostonské pití čaje, Thomas Paine, Pařížská smlouva 1783).",
    slides: [
      {
        heading: "Pre-Colonial & First Permanent Settlements",
        bullets: [
          "First Americans 10,000–15,000 years ago; Native American cultures; late 15th c. European conquests.",
          "Jamestown, Virginia (1607); Plymouth Plantation (1620) & Massachusetts Bay Colony (Puritans / Pilgrim Fathers).",
          "New Netherland & Maryland; transition from indentured service to slavery."
        ]
      },
      {
        heading: "Colonial Period & Road to Independence",
        bullets: [
          "Three regions: New England, Middle Colonies, Southern Colonies; colonial education, culture, and self-government.",
          "The French and Indian War (1754–1763).",
          "Taxation disputes: Stamp Act (1765), 'No taxation without representation', Townshend Acts, Samuel Adams, Boston Tea Party, Coercive Acts."
        ]
      },
      {
        heading: "War of Independence (1775 – 1783)",
        bullets: [
          "Revolution begins April 1775; Thomas Paine's Common Sense and Declaration of Independence (1776).",
          "Britain vs. France (1778–1783) after French alliance with Americans; Treaty of Paris (1783)."
        ]
      }
    ],
    keyTerms: [
      { term: "Jamestown (1607)", desc: "First permanent English settlement in North America (Virginia)" },
      { term: "Puritans / Pilgrim Fathers", desc: "Settlers of Plymouth (1620) & Massachusetts Bay Colony seeking strict religious life" },
      { term: "French and Indian War (1754–1763)", desc: "Contest between Britain and France reshaping North America" },
      { term: "No taxation without representation", desc: "Slogan opposing Stamp Act (1765) & Townshend Acts" },
      { term: "Thomas Paine (Common Sense)", desc: "1776 pamphlet arguing for American independence" },
      { term: "Treaty of Paris (1783)", desc: "Officially ended the American War of Independence" }
    ],
    readingDigest: {
      title: "Výtah z četby: Pre-colonial and Colonial America (DOCX)",
      points: [
        "13 British colonies along the Atlantic coast grew rapidly due to abundant land and high birth rates; principal populations were English and African (enslaved).",
        "Early self-government: Virginia House of Burgesses (1619) and Mayflower Compact (1620).",
        "Imperial organization: Navigation Acts regulated colonial trade under mercantilism.",
        "French & Indian War eliminated French power in North America but left Britain in heavy debt -> new colonial taxes."
      ]
    },
    files: [
      { name: "Pre-Colonial_and_Colonial_America_War_of_Independence.pptx", label: "Pre-Colonial & Colonial America (Prezentace)", path: "materials/Pre-Colonial_and_Colonial_America_War_of_Independence.pptx", type: "PPTX" },
      { name: "Pre-colonial_and_colonial_America.docx", label: "Self-study Reading (DOCX)", path: "materials/Pre-colonial_and_colonial_America.docx", type: "DOCX" },
      { name: "Mocktest_1.docx", label: "Mock Test – Správné odpovědi (DOCX)", path: "materials/Mocktest_1.docx", type: "DOCX" }
    ],
    links: []
  },
  {
    id: "week-10",
    weekLabel: "Týden 10",
    date: "25. 11.",
    region: "usa",
    title: "Vznik americké vlády, Ústava a raná republika",
    englishTitle: "Forming a National Government",
    summaryCz: "Od slabých Articles of Confederation (1781) ke vzniku Ústavy USA ve Filadelfii (1787, přijata 1788) a prvních deseti dodatků – Bill of Rights (1791). První prezident George Washington (1789), spor Hamilton vs. Jefferson, koupě Louisiany (1803) za Jeffersona a druhá válka s Británií (1812) za Jamese Madisona.",
    slides: [
      {
        heading: "Articles of Confederation & Constitutional Convention",
        bullets: [
          "Articles of Confederation (1781) – weak central government, problem of western territories.",
          "Federal Convention in Philadelphia (1787; note slide typo '1878'); US Constitution adopted June 1788.",
          "Declaration of Independence quote ('Life, Liberty and the pursuit of Happiness').",
          "Bill of Rights (First 10 Amendments to US Constitution) ratified in 1791."
        ]
      },
      {
        heading: "Early Presidents (1789 – 1815)",
        bullets: [
          "1789 – George Washington elected first President.",
          "1797 – John Adams.",
          "1801 – Thomas Jefferson -> Louisiana Purchase (1803), doubling US territory.",
          "James Madison -> Second War with Britain (War of 1812)."
        ]
      }
    ],
    keyTerms: [
      { term: "Articles of Confederation (1781)", desc: "First weak constitutional framework of the US" },
      { term: "US Constitution (1787/1788)", desc: "Drafted in Philadelphia; federal system with checks & balances" },
      { term: "Bill of Rights (1791)", desc: "First 10 Amendments protecting individual liberties" },
      { term: "Louisiana Purchase (1803)", desc: "Purchased from France under Thomas Jefferson" },
      { term: "War of 1812", desc: "Second war between the US and Britain under James Madison" }
    ],
    readingDigest: {
      title: "Výtah z četby: CHAPTER 4 – The Formation of a National Government (DOCX)",
      points: [
        "Northwest Ordinance (1787) organized western territories for future equal statehood.",
        "Constitutional compromises: Great Compromise (bicameral Congress: House by population, Senate equal) and Three-Fifths Compromise.",
        "Federalists (Hamilton, Madison, Jay – The Federalist Papers) vs. Anti-Federalists -> compromise led to adding the Bill of Rights.",
        "Hamilton (strong central bank, tariffs, industry) vs. Jefferson (agrarian republic, states' rights).",
        "Foreign policy: Citizen Genêt affair, Washington's Neutrality; War of 1812 boosted American nationalism."
      ]
    },
    files: [
      { name: "Forming_a_National_Government_1_.pptx", label: "Forming a National Government (Prezentace)", path: "materials/Forming_a_National_Government_1_.pptx", type: "PPTX" },
      { name: "CHAPTER_4.docx", label: "Chapter 4 – Extra Study Material (DOCX)", path: "materials/CHAPTER_4.docx", type: "DOCX" }
    ],
    links: []
  },
  {
    id: "week-11",
    weekLabel: "Týden 11",
    date: "2. 12.",
    region: "usa",
    title: "Cesta k občanské válce, válka Severu proti Jihu a Rekonstrukce",
    englishTitle: "Up to the Civil War & Reconstruction",
    summaryCz: "Rozmach bavlny prohlubuje otroctví na Jihu. Přes Missourský kompromis (1820), Monroeovu doktrínu (1823) a expanzi Manifest Destiny roste napětí (Underground Railroad, Chaloupka strýčka Toma, případ Dred Scott, John Brown). Zvolení Abrahama Lincolna (1860) vede k občanské válce (1861–1865), zrušení otroctví a éře Rekonstrukce (14. a 15. dodatek).",
    slides: [
      {
        heading: "Expansion & Growing Sectionalism",
        bullets: [
          "Cotton promotes slavery ('peculiar institution'); Missouri Compromise (1820).",
          "1823 – Monroe Doctrine; mid-1800s – Manifest Destiny.",
          "John Quincy Adams vs. Andrew Jackson; humanistic reform movements of the 1830s."
        ]
      },
      {
        heading: "North vs. South: Road to Conflict",
        bullets: [
          "Underground Railroad; Harriet Beecher Stowe's Uncle Tom's Cabin; Stephen A. Douglas's bill; Dred Scott case.",
          "1859 – John Brown's raid at Harpers Ferry.",
          "1860 – Election of Abraham Lincoln -> 1861 Confederate States of America & beginning of the Civil War."
        ]
      },
      {
        heading: "The Civil War & Reconstruction (1861 – 1877)",
        bullets: [
          "Unionists: Ulysses S. Grant (1863 Vicksburg). Confederates: Robert E. Lee, Thomas 'Stonewall' Jackson.",
          "January 1, 1863 – Emancipation Proclamation.",
          "April 1865 – Surrender at Appomattox; April 14, 1865 – Assassination of Lincoln.",
          "Andrew Johnson & Reconstruction: 14th Amendment (1866/68 – citizenship & equal protection), 15th Amendment (voting rights regardless of race), 1865–1877 'false' reconstruction."
        ]
      }
    ],
    keyTerms: [
      { term: "Monroe Doctrine (1823)", desc: "Opposed European colonization/interference in the Americas" },
      { term: "Manifest Destiny", desc: "Belief in US continental westward expansion" },
      { term: "Dred Scott Case / Uncle Tom's Cabin", desc: "Key catalysts deepening North–South slavery conflict" },
      { term: "Emancipation Proclamation (1863)", desc: "Lincoln's order freeing slaves in Confederate states" },
      { term: "Appomattox (April 1865)", desc: "Site of Lee's surrender ending the Civil War" },
      { term: "14th & 15th Amendments", desc: "Citizenship/equal protection & black male voting rights" }
    ],
    readingDigest: null,
    files: [
      { name: "Up_to_the_Civil_War_2_1_.pptx", label: "Up to the Civil War (Prezentace)", path: "materials/Up_to_the_Civil_War_2_1_.pptx", type: "PPTX" }
    ],
    links: []
  },
  {
    id: "week-12",
    weekLabel: "Týden 12",
    date: "9. 12.",
    region: "usa",
    title: "Od 19. století k moderní Americe (Industrializace, války, studená válka)",
    englishTitle: "From 19th Century to Modern America",
    summaryCz: "Proměna agrární republiky v průmyslovou velmoc: vynálezy (Morse, Bell, Edison), ocelářství (Andrew Carnegie), trusty a Shermanův protimonopolní zákon (1890), osídlování Západu (Homestead Act 1862) a populisté. Vstup do 1. světové války (1917, Wilsonových 14 bodů), krach 1929 a Rooseveltův New Deal, 2. světová válka (Pearl Harbor, Normandie) a nástup studené války (Trumanova doktrína 1947, Marshallův plán, JFK).",
    slides: [
      {
        heading: "Industrialization, Trusts & The West",
        bullets: [
          "From rural republic to urban state: iron, steam, electric power.",
          "Inventions: 1844 electric telegraph (S. F. B. Morse), 1876 telephone (A. G. Bell), incandescent lamp (T. A. Edison).",
          "Andrew Carnegie (iron & steel), growth of trusts & corporations -> 1890 Sherman Antitrust Act.",
          "The West: Homestead Act of 1862, gold rushes, cattle ranches, wheat/corn/cotton; agricultural crisis -> Populists."
        ]
      },
      {
        heading: "Progressive Era & World War I",
        bullets: [
          "1898 (slide says 1895) War with Spain; Theodore Roosevelt & social reform; Woodrow Wilson.",
          "WWI: US entered April 1917; Wilson's 14 Points & idea of the League of Nations."
        ]
      },
      {
        heading: "Great Depression, WWII & Cold War",
        bullets: [
          "1920s economy -> 1929 Stock Market Crash -> 1932 election (Hoover vs. F. D. Roosevelt) -> New Deal & 1935 Social Security.",
          "WWII: Dec 7, 1941 Pearl Harbor; Western front in Normandy (Gen. Dwight Eisenhower); Sept 2, 1945 end of war.",
          "Post-1945: Harry Truman (1947 Truman Doctrine, Marshall Plan), McCarthy Era, Eisenhower Period, John F. Kennedy & Civil Rights Movement."
        ]
      }
    ],
    keyTerms: [
      { term: "Sherman Antitrust Act (1890)", desc: "First federal law curbing trusts and monopolies" },
      { term: "Homestead Act (1862)", desc: "Granted western land to settlers to farm" },
      { term: "Wilson's 14 Points", desc: "Post-WWI peace principles & League of Nations" },
      { term: "New Deal (FDR)", desc: "1930s recovery & reform programs (incl. 1935 Social Security)" },
      { term: "Truman Doctrine (1947) & Marshall Plan", desc: "Early Cold War containment & European recovery aid" }
    ],
    readingDigest: null,
    files: [
      { name: "From_19th_Century_to_Modern_America_5_.pptx", label: "Modern America (Prezentace)", path: "materials/From_19th_Century_to_Modern_America_5_.pptx", type: "PPTX" }
    ],
    links: []
  }
];
