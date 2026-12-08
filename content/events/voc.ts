import type { EventSeed } from "../types";

/** The Dutch East India Company (VOC): trade, conquest, exploration and its end. */
export const vocEvents: EventSeed[] = [
  {
    slug: "first-dutch-expedition-to-indonesia",
    title: "First Dutch expedition to the East Indies",
    alt: ["First Dutch Expedition to Indonesia", "Cornelis de Houtman's voyage", "Compagnie van Verre"],
    date: "1595-04-02",
    end: "1597-08",
    period: "early-modern",
    category: "exploration",
    region: "southeast-asia",
    location: "From Texel to Banten, Java",
    places: ["amsterdam"],
    civ: ["dutch-republic"],
    wiki: "First Dutch Expedition to the East Indies",
    // The lead image is a map of the Banten Sultanate; the article's engraving of the fleet is more specific.
    image: "File:Fleet of Cornelis de Houtman.jpg",
    keywords: ["Cornelis de Houtman", "Banten", "spice trade", "Compagnie van Verre", "Linschoten", "voorcompagnieën"],
    summary:
      "Four ships under Cornelis de Houtman sailed from the Netherlands to Banten on Java and back, proving that Dutch merchants could trade directly in Asia and setting off the rush that led to the VOC.",
    overview:
      "The voyage was financed by Amsterdam merchants of the Compagnie van Verre. It was poorly led and costly in lives: of about 249 men who set out, roughly 87 returned in 1597. But it brought back pepper and showed the route could be sailed, and within a few years several rival Dutch companies were sending fleets to Asia.",
    context:
      "From 1580 Portugal was ruled by the Spanish king, the Dutch Republic's enemy in the Eighty Years' War, and Dutch merchants lost easy access to spices sold in Lisbon. Information about the Portuguese route to Asia was closely guarded; Houtman gathered intelligence in Lisbon, and Jan Huyghen van Linschoten, who had served the Portuguese in Goa, published sailing directions in 1595–1596.",
    narrative:
      "The fleet left Texel on 2 April 1595 and reached Banten, the main pepper port of western Java, in June 1596. Houtman's quarrels with local rulers and Portuguese traders, and violent incidents along the coast of Java and Bali, made trade difficult. Scurvy and fighting killed many crew members, and one ship had to be abandoned.\n\nThe return in August 1597 was a modest commercial success but a decisive one. Merchants in Amsterdam, Zeeland and other towns founded competing companies, the so-called voorcompagnieën, and a second Amsterdam fleet under Jacob van Neck made large profits in 1599. To end the costly rivalry and strengthen the Republic against Spain and Portugal, the States General merged the companies into the VOC in 1602.",
    causes: [
      "Loss of access to the Lisbon spice market during the war with Spain",
      "Leaked knowledge of Portuguese sailing routes",
      "Amsterdam merchants' capital and ambition",
    ],
    consequences: [
      "Proof that Dutch ships could trade directly with Asia",
      "A wave of rival Dutch trading companies (voorcompagnieën)",
      "Their merger into the VOC in 1602",
    ],
    timeline: [
      ["1595-04-02", "Fleet leaves Texel", "Four ships under Cornelis de Houtman."],
      ["1596-06", "Arrival at Banten", "The main pepper port of western Java."],
      ["1597-08", "Return to the Netherlands", "Three ships and about 87 survivors."],
      ["1599", "Second expedition returns", "Jacob van Neck's fleet makes large profits."],
    ],
    people: [["cornelis-de-houtman", "Commander of the expedition"]],
    relations: [
      ["contributed_to", "dutch-east-india-company", "The voyage's success set off rival Dutch companies, which the States General merged into the VOC in 1602."],
      ["related_to", "vasco-da-gama-reaches-india", "The Dutch followed the route around Africa that the Portuguese had pioneered a century earlier."],
    ],
  },
  {
    slug: "amsterdam-stock-exchange",
    title: "VOC shares begin trading in Amsterdam",
    alt: ["Amsterdam Stock Exchange", "Amsterdam Bourse", "Beurs van Hendrick de Keyser"],
    date: "1602",
    period: "early-modern",
    category: "economy",
    region: "europe",
    location: "Amsterdam, Dutch Republic",
    places: ["amsterdam"],
    civ: ["dutch-republic"],
    wiki: "Amsterdam Stock Exchange",
    keywords: ["VOC", "stock market", "shares", "short selling", "finance", "Dutch Golden Age"],
    summary:
      "Investors in Amsterdam began buying and selling shares in the newly founded Dutch East India Company, creating what is often described as the world's first modern stock market.",
    overview:
      "The VOC's founding capital of about 6.4 million guilders was raised from more than a thousand investors, and its shares could be transferred to other buyers. Trading took place first in the open air and, from 1611, in a purpose-built exchange designed by Hendrick de Keyser. Amsterdam also saw early forms of futures, options and short selling.",
    context:
      "Earlier trading companies were usually funded for a single voyage and wound up afterwards. The VOC was chartered in 1602 for 21 years, so investors needed a way to sell their stake without the company returning their capital.",
    narrative:
      "Shares were recorded in the company's books, and a transfer was registered when a sale took place. A lively market soon developed among merchants who met daily near the Dam. In 1609 a group around the merchant Isaac Le Maire, a former VOC director, sold shares they did not own in the hope of buying them back cheaper; the States of Holland responded in 1610 with what is considered the first ban on short selling.\n\nThe exchange building on the Rokin opened in 1611. Amsterdam remained Europe's leading financial centre through much of the 17th century, and its exchange is the ancestor of today's Euronext Amsterdam.",
    causes: [
      "The VOC's permanent capital and long charter",
      "Amsterdam's role as a centre of European trade",
    ],
    consequences: [
      "A secondary market in company shares",
      "Early financial techniques such as futures, options and short selling",
      "Amsterdam's rise as a financial centre",
    ],
    timeline: [
      ["1602-03-20", "VOC chartered", "Investors subscribe to its capital."],
      ["1609", "Short-selling campaign", "Led by Isaac Le Maire."],
      ["1610", "Short selling banned", "By the States of Holland."],
      ["1611", "Exchange building opens", "Designed by Hendrick de Keyser."],
    ],
    people: [["isaac-le-maire", "Merchant behind the first recorded short-selling campaign"]],
    relations: [["occurred_during", "dutch-golden-age", "Part of the commercial boom of the Dutch Golden Age."]],
  },
  {
    slug: "brouwer-route",
    title: "Hendrik Brouwer sails the Brouwer Route",
    alt: ["Brouwer Route", "Roaring Forties route"],
    date: "1611",
    period: "early-modern",
    category: "exploration",
    region: "global",
    location: "Indian Ocean, from the Cape of Good Hope to Java",
    places: ["batavia"],
    civ: ["dutch-republic"],
    wiki: "Brouwer Route",
    keywords: ["VOC", "navigation", "Roaring Forties", "Indian Ocean", "Australia", "sailing route"],
    summary:
      "VOC commander Hendrik Brouwer sailed east from the Cape of Good Hope on the strong westerly winds of the Roaring Forties before turning north to Java, roughly halving the voyage to the East Indies.",
    overview:
      "The new route cut the journey from the Netherlands to Java from about a year to around six months, and kept crews healthier by avoiding the tropical coasts. The VOC made it compulsory for its ships in 1617. Because ships had to judge when to turn north without a reliable way to measure longitude, several ran into the unknown west coast of Australia.",
    context:
      "Dutch and Portuguese ships had followed the African coast and crossed the Indian Ocean using the monsoon winds, stopping at Madagascar or India. The voyage was long and many sailors died of scurvy.",
    narrative:
      "Brouwer left the Cape in 1611 and sailed far south into latitudes around 40° south, where steady westerlies blow all year, before heading north to the Sunda Strait. He reached Java in a fraction of the usual time.\n\nThe route shaped the VOC's shipping for nearly two centuries. It also brought Dutch ships to Australia's western coast: Dirk Hartog landed at Shark Bay in 1616, and other ships charted parts of the coast, while some, such as the Batavia in 1629, were wrecked there.",
    causes: [
      "The length and dangers of the monsoon route",
      "Growing knowledge of Southern Hemisphere winds",
    ],
    consequences: [
      "Much faster voyages to the East Indies",
      "Compulsory VOC route from 1617",
      "Dutch encounters with the west coast of Australia",
    ],
    timeline: [
      ["1611", "Brouwer's voyage", "Cape of Good Hope to Java via the Roaring Forties."],
      ["1616-10-25", "Dirk Hartog reaches Australia", "Following the new route."],
      ["1617", "Route made compulsory", "For VOC ships."],
    ],
    people: [["hendrik-brouwer", "VOC commander who pioneered the route"]],
    relations: [
      ["led_to", "hartog-plate", "Ships following the route reached Australia's west coast, among them Hartog's Eendracht."],
      ["related_to", "dutch-east-india-company", "A VOC voyage that reshaped the company's shipping."],
    ],
  },
  {
    slug: "hartog-plate",
    title: "Dirk Hartog lands in Western Australia",
    alt: ["Hartog Plate", "Eendracht landing", "Dirk Hartog Island"],
    date: "1616-10-25",
    period: "early-modern",
    category: "exploration",
    region: "oceania",
    location: "Dirk Hartog Island, Shark Bay, Western Australia",
    places: ["dirk-hartog-island", "rijksmuseum"],
    civ: ["dutch-republic"],
    wiki: "Hartog Plate",
    keywords: ["VOC", "Eendracht", "Australia", "pewter plate", "Shark Bay", "exploration"],
    summary:
      "VOC skipper Dirk Hartog landed on an island off Western Australia and nailed an inscribed pewter plate to a post, the oldest surviving artefact recording a European landing in Australia.",
    overview:
      "Hartog's ship Eendracht, following the Brouwer Route to Java, came upon the coast at Shark Bay. The plate recorded the ship's name, its officers and the date of arrival. Willem de Vlamingh found it in 1697, replaced it with a copy and took the original to Batavia; it is now in the Rijksmuseum in Amsterdam.",
    context:
      "The Duyfken had charted part of northern Australia in 1606, but the west coast was unknown to Europeans. VOC ships sailing the new southern route had to guess when to turn north and sometimes overshot.",
    narrative:
      "On 25 October 1616 Hartog and his crew went ashore on the island that now bears his name. Before leaving they fixed the flattened pewter plate, inscribed with a record of the visit, to a post on a cliff. Hartog then sailed north along the coast, charting part of it, before continuing to the East Indies.\n\nThe coast, which the Dutch called Eendrachtsland, appeared on VOC maps. Over the following decades other VOC ships added to the outline of New Holland, as the continent became known to Europeans.",
    causes: [
      "The Brouwer Route bringing ships near Australia",
      "Difficulty of measuring longitude at sea",
    ],
    consequences: [
      "First recorded European landing on the west coast of Australia",
      "The coast added to Dutch charts as Eendrachtsland",
      "A surviving artefact of early European contact",
    ],
    timeline: [
      ["1616-10-25", "Hartog lands", "On Dirk Hartog Island."],
      ["1697", "De Vlamingh finds the plate", "And replaces it with a copy."],
    ],
    people: [["dirk-hartog", "Skipper of the Eendracht"]],
    relations: [["related_to", "duyfken-landing-australia", "Another early VOC encounter with Australia, on its northern coast."]],
  },
  {
    slug: "battle-of-jayakarta",
    title: "Founding of Batavia",
    alt: ["Fall of Jayakarta", "Jayakarta War", "Batavia founded"],
    date: "1619-05-30",
    period: "early-modern",
    category: "conflict",
    region: "southeast-asia",
    location: "Jayakarta (Jakarta), Java",
    places: ["batavia"],
    civ: ["dutch-republic"],
    wiki: "Fall of Jayakarta",
    keywords: ["VOC", "Jan Pieterszoon Coen", "Batavia", "Jakarta", "Java", "colonialism"],
    summary:
      "VOC forces under Jan Pieterszoon Coen captured and destroyed the Javanese port of Jayakarta and built Batavia on its ruins, which became the company's headquarters in Asia.",
    overview:
      "The VOC had a trading post at Jayakarta but faced hostility from the local ruler, the Sultanate of Banten and the English East India Company. After a siege of the Dutch fort, Coen returned with a fleet from the Moluccas and stormed the town on 30 May 1619. Batavia, today's Jakarta, remained the centre of Dutch power in Asia until the 1940s.",
    context:
      "The VOC wanted a permanent base where its ships could gather and from which it could control trade routes through the Sunda Strait. Coen, the company's Governor-General, favoured using force to secure a monopoly.",
    narrative:
      "In late 1618 and early 1619 the Dutch garrison was besieged by Jayakartan, Bantenese and English forces. Coen sailed to Ambon for reinforcements and returned in May 1619 with about a thousand men. The town was burned, and its people fled.\n\nOn the ruins the VOC built a fortified city laid out with canals in Dutch fashion, named Batavia after the ancient Batavi. It became the hub of the company's network of trading posts from the Cape to Japan, with a population of enslaved people, Chinese settlers, and people from across the archipelago.",
    causes: [
      "The VOC's need for a permanent base in Asia",
      "Rivalry with Banten and the English East India Company",
      "Coen's policy of using force",
    ],
    consequences: [
      "Batavia became the VOC's Asian headquarters",
      "The start of over three centuries of Dutch rule centred on Java",
      "Displacement of Jayakarta's inhabitants",
    ],
    timeline: [
      ["1618-12", "Dutch fort besieged", "By Jayakartan, Bantenese and English forces."],
      ["1619-05-30", "Jayakarta stormed", "By Coen's fleet."],
      ["1621", "Name Batavia adopted", "For the new city."],
    ],
    people: [["jan-pieterszoon-coen", "VOC Governor-General who led the conquest"]],
    relations: [
      ["followed_by", "conquest-of-the-banda-islands", "Two years later Coen led the conquest of the Banda Islands."],
      ["related_to", "dutch-east-india-company", "Batavia became the centre of the company's empire."],
    ],
  },
  {
    slug: "conquest-of-the-banda-islands",
    title: "Dutch conquest of the Banda Islands",
    alt: ["Banda massacre", "Nutmeg wars"],
    date: "1621-02",
    end: "1621-05",
    period: "early-modern",
    category: "conflict",
    region: "southeast-asia",
    location: "Banda Islands, Moluccas",
    places: ["banda-islands"],
    civ: ["dutch-republic"],
    wiki: "Dutch conquest of the Banda Islands",
    keywords: ["VOC", "nutmeg", "mace", "Jan Pieterszoon Coen", "genocide", "spice trade", "Run"],
    summary:
      "To seize the world's only source of nutmeg and mace, the VOC under Jan Pieterszoon Coen conquered the Banda Islands, killing, starving, enslaving or deporting most of the islanders.",
    overview:
      "The population of the islands, estimated at around 15,000 before the conquest, fell to about a thousand. The VOC divided the land into plantations worked by enslaved people brought from elsewhere, giving it a monopoly on nutmeg. Historians widely describe the conquest as a genocide.",
    context:
      "Nutmeg and mace, highly valued in Europe, grew only on the small Banda Islands. The Bandanese traded with many partners and resisted the exclusive contracts the VOC tried to impose. The English held the nearby island of Run.",
    narrative:
      "Coen arrived with a large fleet and Japanese mercenaries early in 1621. After the main island of Lonthor was taken, the Bandanese were accused of breaking an agreement; in May 1621 dozens of local leaders (orang kaya) were tortured and executed by Japanese mercenaries in the VOC's service. Many islanders died in the fighting, of starvation in the hills or by jumping from cliffs; others were enslaved and shipped to Batavia, and some escaped to other islands.\n\nThe VOC created plantations (perken) run by Dutch settlers and worked by enslaved labour. England kept a claim to Run until the Treaty of Breda in 1667, at which each side kept what it held: the Dutch kept Run, and England kept New Amsterdam.",
    causes: [
      "The VOC's drive for a monopoly on nutmeg and mace",
      "Bandanese resistance to exclusive contracts",
      "Anglo-Dutch rivalry in the Spice Islands",
    ],
    consequences: [
      "Destruction of most of the Bandanese population",
      "A VOC monopoly on nutmeg and mace",
      "A plantation economy based on slavery",
    ],
    timeline: [
      ["1609", "Earlier conflict", "VOC admiral Verhoeven killed on Banda Neira."],
      ["1621-02", "Coen's expedition arrives", "With a large fleet and Japanese mercenaries."],
      ["1621-05", "Execution of the orang kaya", "Local leaders killed at Banda Neira."],
      ["1667-07-31", "Treaty of Breda", "The Dutch keep Run."],
    ],
    people: [["jan-pieterszoon-coen", "VOC Governor-General who led the conquest"]],
    relations: [
      ["related_to", "treaty-of-breda", "At Breda the Dutch kept Run, the last English foothold in the Bandas, while England kept New Amsterdam."],
      ["related_to", "atlantic-slave-trade", "The plantations were worked by enslaved people, as in the Atlantic colonies."],
    ],
  },
  {
    slug: "amboyna-massacre",
    title: "Amboyna massacre",
    alt: ["Massacre of Amboyna"],
    date: "1623-03-09",
    period: "early-modern",
    category: "conflict",
    region: "southeast-asia",
    location: "Ambon Island, Moluccas",
    places: ["ambon-island"],
    civ: ["dutch-republic"],
    wiki: "Amboyna massacre",
    keywords: ["VOC", "English East India Company", "Ambon", "spice trade", "Anglo-Dutch rivalry", "torture"],
    dateNote: "The executions took place on 9 March 1623 in the Gregorian calendar used by the Dutch; English accounts give 27 February (Julian).",
    summary:
      "VOC officials on Ambon tortured and executed twenty men, including ten employees of the English East India Company, accused of plotting to seize the Dutch fort.",
    overview:
      "Those executed were ten Englishmen, nine Japanese mercenaries and one Portuguese man. The English denounced the trial as judicial murder based on confessions extracted under torture. The incident ended English trading ambitions in the Spice Islands and became a lasting grievance in Anglo-Dutch relations.",
    context:
      "After years of conflict, the Dutch and English companies had agreed in 1619 to share the spice trade. On Ambon the English traded under the protection of the VOC's Fort Victoria, an arrangement that bred suspicion.",
    narrative:
      "In February 1623 a Japanese soldier in Dutch service was caught asking about the fort's defences. Under torture, including a form of waterboarding, he and others implicated the English merchants led by Gabriel Towerson. The VOC governor, Herman van Speult, had them tried; they were beheaded in March.\n\nIn England pamphlets and images of the torture stirred outrage for decades and were revived during the Anglo-Dutch wars. The Treaty of Westminster in 1654 required the VOC to pay compensation to the victims' heirs. The English East India Company turned its attention to India.",
    causes: [
      "Anglo-Dutch rivalry over the spice trade",
      "Suspicion within the shared trading arrangement on Ambon",
    ],
    consequences: [
      "English withdrawal from the Spice Islands",
      "The English East India Company's focus on India",
      "A long-lasting grievance used in Anglo-Dutch wartime propaganda",
    ],
    timeline: [
      ["1619", "Anglo-Dutch accord", "The companies agree to cooperate."],
      ["1623-02", "Arrests on Ambon", "English and Japanese men detained."],
      ["1623-03-09", "Executions", "Twenty men beheaded."],
      ["1654-04-05", "Treaty of Westminster", "Compensation agreed."],
    ],
    relations: [
      ["related_to", "conquest-of-the-banda-islands", "Both followed from the VOC's pursuit of a spice monopoly in the Moluccas."],
      ["related_to", "raid-on-the-medway", "The massacre remained an English grievance during the Anglo-Dutch wars."],
    ],
  },
  {
    slug: "batavia-shipwreck",
    title: "Wreck of the Batavia and the mutiny on the Abrolhos",
    alt: ["Batavia (1628 ship)", "Batavia shipwreck", "Batavia mutiny"],
    date: "1629-06-04",
    period: "early-modern",
    category: "disaster",
    region: "oceania",
    location: "Houtman Abrolhos, off Western Australia",
    places: ["houtman-abrolhos"],
    civ: ["dutch-republic"],
    wiki: "Batavia (1628 ship)",
    // Chosen from the article's own media (the lead image is a modern replica).
    image: "File:Ongeluckige voyagie 01.jpg",
    keywords: ["VOC", "shipwreck", "mutiny", "Jeronimus Cornelisz", "Francisco Pelsaert", "Western Australia"],
    summary:
      "The VOC's new flagship Batavia struck a reef off Western Australia on its maiden voyage. While the commander sailed for help, a mutineer took control of the survivors and murdered more than a hundred of them.",
    overview:
      "Commander Francisco Pelsaert took the ship's boat to Batavia, more than 2,000 kilometres away. On the islands the undermerchant Jeronimus Cornelisz and his followers killed at least 110 men, women and children. A group of soldiers led by Wiebbe Hayes held out on another island. Pelsaert returned with a rescue ship, and the mutineers were tried and executed.",
    context:
      "The Batavia sailed from the Netherlands in October 1628 with about 340 people aboard, carrying silver to buy spices. Like other VOC ships it followed the Brouwer Route across the southern Indian Ocean.",
    narrative:
      "On 4 June 1629 the ship ran onto Morning Reef. Most people reached nearby islands, which had little water. Pelsaert and the skipper left in the longboat to search for water and then for help. Cornelisz, planning to seize any rescue ship and turn pirate, had his followers kill those who might resist.\n\nWhen Pelsaert returned in September aboard the Sardam, Hayes's men warned him in time. Cornelisz and several others were hanged on the islands, and two young mutineers were marooned on the mainland, among the first Europeans known to have stayed in Australia. The wreck was rediscovered in 1963, and parts of it are displayed in the Western Australian Museum in Fremantle.",
    causes: [
      "Navigation error on the Brouwer Route",
      "Cornelisz's plan to seize a rescue ship",
    ],
    consequences: [
      "The deaths of about 125 people in the wreck and massacre",
      "Trial and execution of the mutineers",
      "One of the best-known shipwrecks in Australian history",
    ],
    timeline: [
      ["1628-10-28", "Batavia sails", "From Texel on its maiden voyage."],
      ["1629-06-04", "Wreck on Morning Reef", "In the Houtman Abrolhos."],
      ["1629-09-17", "Rescue ship arrives", "Pelsaert returns on the Sardam."],
      ["1963", "Wreck rediscovered", "Excavation follows."],
    ],
    dateNote: "Estimates of the number murdered range from about 110 to 125; sources agree on at least 110.",
    people: [
      ["francisco-pelsaert", "Commander of the fleet"],
      ["jeronimus-cornelisz", "Undermerchant who led the mutiny"],
    ],
    relations: [["related_to", "brouwer-route", "The ship was following the southern route when it struck the reef."]],
  },
  {
    slug: "capture-of-malacca-1641",
    title: "The VOC captures Malacca from the Portuguese",
    alt: ["Siege of Malacca (1640–1641)", "Dutch Malacca"],
    date: "1640-08",
    end: "1641-01-14",
    period: "early-modern",
    category: "conflict",
    region: "southeast-asia",
    location: "Malacca, Malay Peninsula",
    places: ["malacca"],
    civ: ["dutch-republic"],
    wiki: "Siege of Malacca (1640–1641)",
    keywords: ["VOC", "Portuguese Empire", "Johor", "Strait of Malacca", "siege"],
    summary:
      "After a siege of several months, the VOC and its ally the Sultanate of Johor captured Malacca, ending more than 130 years of Portuguese control of the strategic strait.",
    overview:
      "Malacca had been held by Portugal since 1511. Its capture on 14 January 1641 gave the VOC control of the Strait of Malacca, the main sea route between the Indian Ocean and the South China Sea. The city remained Dutch until British occupation in 1795 and was ceded to Britain in 1824.",
    context:
      "The Dutch Republic was at war with Spain, which ruled Portugal under the Iberian Union from 1580 to 1640. The VOC attacked Portuguese bases across Asia and blockaded Malacca for years.",
    narrative:
      "The siege began in the summer of 1640. Disease and hunger killed many defenders and inhabitants, as well as attackers. The city fell in January 1641, its population much reduced.\n\nWith Malacca, Ceylon and later the Malabar coast in its hands, the VOC replaced Portugal as the leading European power in Asian maritime trade, though it used Batavia rather than Malacca as its main port.",
    causes: [
      "The Dutch–Iberian war",
      "VOC efforts to control Asian sea routes",
      "Alliance with the Sultanate of Johor",
    ],
    consequences: [
      "End of Portuguese rule in Malacca",
      "VOC control of the Strait of Malacca",
      "Decline of the Portuguese position in Asia",
    ],
    timeline: [
      ["1511", "Portuguese capture Malacca", "Under Afonso de Albuquerque."],
      ["1640-08", "Siege begins", "VOC and Johor forces."],
      ["1641-01-14", "Malacca falls", "Portuguese surrender."],
      ["1824-03-17", "Anglo-Dutch Treaty", "Malacca ceded to Britain."],
    ],
    relations: [
      ["occurred_during", "eighty-years-war", "Part of the Dutch war against the Iberian crowns, fought across Asia."],
      ["related_to", "vasco-da-gama-reaches-india", "The VOC displaced the Portuguese seaborne empire that da Gama's voyage had begun."],
    ],
  },
  {
    slug: "tasman-voyage",
    title: "Abel Tasman reaches Tasmania and New Zealand",
    alt: ["Abel Tasman's voyage", "Van Diemen's Land", "First European sighting of New Zealand"],
    date: "1642-08-14",
    end: "1643-06-15",
    period: "early-modern",
    category: "exploration",
    region: "oceania",
    location: "Southern Ocean and Pacific",
    places: ["tasmania"],
    civ: ["dutch-republic"],
    wiki: "Abel Tasman",
    keywords: ["VOC", "exploration", "Tasmania", "New Zealand", "Māori", "Anthony van Diemen"],
    summary:
      "Sent by the VOC to explore the great southern land, Abel Tasman became the first known European to reach Tasmania and New Zealand.",
    overview:
      "Tasman's two ships left Batavia in August 1642. He sighted Tasmania on 24 November, naming it Van Diemen's Land after the Governor-General, and New Zealand's South Island on 13 December. A clash with Māori of Ngāti Tūmatakōkiri in Golden Bay left four of his sailors dead. He returned to Batavia via Tonga and Fiji in June 1643.",
    context:
      "Governor-General Anthony van Diemen wanted to know the extent of the southern continent and whether it offered trade, and to find a route across the Pacific to South America.",
    narrative:
      "From Mauritius Tasman sailed far south, then east, and reached the west coast of Tasmania. Rough seas prevented a landing party from reaching the shore in force, but a carpenter swam ashore to plant a flag. Continuing east, he reached the west coast of New Zealand, which he believed might connect to land near South America.\n\nIn Golden Bay, Māori in canoes attacked a boat passing between the Dutch ships, and Tasman left without landing. The VOC judged the voyage disappointing because it found no trade. A second voyage in 1644 charted the north coast of Australia. Tasmania, the Tasman Sea and Abel Tasman National Park are named after him.",
    causes: [
      "VOC interest in the southern continent and new trade",
      "Anthony van Diemen's exploration policy",
    ],
    consequences: [
      "First European record of Tasmania and New Zealand",
      "A violent first encounter between Europeans and Māori",
      "Better European knowledge of the southern hemisphere",
    ],
    timeline: [
      ["1642-08-14", "Departure from Batavia", "Ships Heemskerck and Zeehaen."],
      ["1642-11-24", "Tasmania sighted", "Named Van Diemen's Land."],
      ["1642-12-13", "New Zealand sighted", "The South Island's west coast."],
      ["1642-12-19", "Clash in Golden Bay", "Four sailors killed."],
      ["1643-06-15", "Return to Batavia", "Via Tonga and Fiji."],
    ],
    people: [
      ["abel-tasman", "VOC navigator who led the voyage"],
      ["anthony-van-diemen", "Governor-General who sent the expedition"],
    ],
    relations: [["related_to", "hartog-plate", "Part of the VOC's gradual charting of Australia and the southern seas."]],
  },
  {
    slug: "siege-of-fort-zeelandia",
    title: "Koxinga drives the VOC from Taiwan",
    alt: ["Siege of Fort Zeelandia", "End of Dutch Formosa"],
    date: "1661-04-30",
    end: "1662-02-01",
    period: "early-modern",
    category: "conflict",
    region: "east-asia",
    location: "Fort Zeelandia, Tainan, Taiwan",
    places: ["fort-zeelandia"],
    civ: ["dutch-republic"],
    wiki: "Siege of Fort Zeelandia",
    keywords: ["VOC", "Koxinga", "Zheng Chenggong", "Formosa", "Taiwan", "Ming loyalists"],
    summary:
      "The Ming loyalist commander Koxinga landed on Taiwan with a large army and besieged the VOC's Fort Zeelandia for nine months, ending 38 years of Dutch rule on the island.",
    overview:
      "The VOC had ruled parts of Taiwan (Formosa) from Fort Zeelandia since 1624, trading in deerskins, sugar and Chinese silk. Koxinga, fighting the new Qing dynasty, needed a secure base. Governor Frederick Coyett surrendered on 1 February 1662, and the Dutch were allowed to leave.",
    context:
      "After the fall of the Ming dynasty in 1644, Koxinga (Zheng Chenggong) led loyalist resistance from the coast of Fujian. A failed attack on Nanjing in 1659 left him searching for a new base.",
    narrative:
      "Koxinga's fleet landed near Fort Zeelandia on 30 April 1661 and quickly took the smaller Fort Provintia. The Dutch held out in Zeelandia, but a relief fleet from Batavia failed to break the siege. After nine months, with supplies running low, Coyett surrendered.\n\nKoxinga founded the Kingdom of Tungning on Taiwan but died months later. The Qing conquered the island in 1683. Coyett was blamed by the VOC for the loss, imprisoned and later pardoned; he wrote a defence of his conduct.",
    causes: [
      "The Ming–Qing transition in China",
      "Koxinga's need for a secure base",
      "The weakness of the VOC garrison",
    ],
    consequences: [
      "End of Dutch rule on Taiwan",
      "The Kingdom of Tungning under the Zheng family",
      "Loss of an important VOC trading base",
    ],
    timeline: [
      ["1624", "Dutch establish Fort Zeelandia", "Start of Dutch Formosa."],
      ["1661-04-30", "Koxinga lands", "Siege begins."],
      ["1662-02-01", "Coyett surrenders", "The Dutch leave Taiwan."],
      ["1683", "Qing conquest of Taiwan", "End of the Kingdom of Tungning."],
    ],
    people: [
      ["koxinga", "Ming loyalist commander"],
      ["frederick-coyett", "Last Dutch governor of Formosa"],
    ],
    relations: [["related_to", "dejima-trading-post", "Taiwan and Dejima were the VOC's two footholds in East Asian trade."]],
  },
  {
    slug: "batavia-massacre-1740",
    title: "1740 Batavia massacre",
    alt: ["Geger Pacinan", "Chinezenmoord"],
    date: "1740-10-09",
    end: "1740-10-22",
    period: "early-modern",
    category: "society",
    region: "southeast-asia",
    location: "Batavia (Jakarta), Java",
    places: ["batavia"],
    civ: ["dutch-republic"],
    wiki: "1740 Batavia massacre",
    keywords: ["VOC", "Chinese Indonesians", "massacre", "Adriaan Valckenier", "sugar", "Java"],
    summary:
      "VOC soldiers and others massacred ethnic Chinese inhabitants of Batavia over two weeks; an estimated 10,000 people were killed.",
    overview:
      "Tensions had grown as the sugar industry declined and the colonial government deported Chinese residents, fuelling rumours that deportees were thrown overboard. After Chinese laborers outside the city attacked VOC posts, killings inside the walls began on 9 October 1740. The massacre led to a wider war on Java.",
    context:
      "Chinese settlers were central to Batavia's economy as traders, craftsmen and workers in sugar mills. Falling sugar prices caused unemployment, and the government under Governor-General Adriaan Valckenier responded with restrictions and deportations to Ceylon.",
    narrative:
      "In early October bands of Chinese workers clashed with VOC troops outside the city. Fearing an uprising, the authorities searched Chinese houses for weapons, and violence broke out. Soldiers, sailors and other residents killed Chinese men, women and children and burned their quarter; prisoners and hospital patients were also killed.\n\nSurvivors fled and joined Javanese forces in the Chinese War, which lasted until 1743. Valckenier was recalled, arrested and died in prison in Batavia in 1751 before his trial ended. The VOC later required Chinese residents to live in a separate district outside the walls.",
    causes: [
      "Economic decline in the sugar industry",
      "Restrictive and deportation policies against Chinese residents",
      "Fear of a Chinese uprising",
    ],
    consequences: [
      "The killing of an estimated 10,000 Chinese residents",
      "The Chinese War on Java (1740–1743)",
      "Segregation of Batavia's Chinese community",
    ],
    timeline: [
      ["1740-07", "Deportation decree", "Unemployed Chinese to be sent to Ceylon."],
      ["1740-10-07", "Attacks on VOC posts", "Outside the city."],
      ["1740-10-09", "Massacre begins", "Inside Batavia's walls."],
      ["1743", "Chinese War ends", "Javanese and Chinese forces defeated."],
    ],
    people: [["adriaan-valckenier", "VOC Governor-General at the time"]],
    relations: [["related_to", "battle-of-jayakarta", "A massacre in the city the VOC had founded in 1619."]],
  },
  {
    slug: "voc-dissolved",
    title: "The Dutch state takes over the VOC",
    alt: ["Dissolution of the Dutch East India Company", "End of the VOC", "Dutch East Indies"],
    date: "1800-01-01",
    period: "age-of-revolutions",
    category: "economy",
    region: "southeast-asia",
    location: "Dutch East Indies and the Batavian Republic",
    places: ["batavia", "amsterdam"],
    wiki: "Dutch East Indies",
    // Chosen from the article's own media (the lead image is a national flag).
    image: "File:Dutch East Indies Expansion.gif",
    keywords: ["VOC", "bankruptcy", "Batavian Republic", "colonialism", "Dutch East Indies"],
    dateNote: "The Batavian Republic nationalised the company in 1796; its charter expired on 31 December 1799, and its possessions and debts passed to the state on 1 January 1800.",
    summary:
      "After nearly two centuries the bankrupt VOC was dissolved, and its possessions and debts passed to the Dutch state, which ruled them as the colony of the Dutch East Indies.",
    overview:
      "By the late 18th century the company was deeply in debt because of corruption, military costs, competition and the Fourth Anglo-Dutch War (1780–1784), which cut it off from its trade. The new Batavian Republic nationalised it in 1796 and did not renew its charter. The colonial state that took over grew into the Dutch East Indies, which lasted until Indonesian independence.",
    context:
      "The VOC had been a state within a state, able to wage war, make treaties and govern territory. Its profits had declined for decades while its debts grew.",
    narrative:
      "Britain captured many VOC possessions during the Fourth Anglo-Dutch War and again during the French Revolutionary Wars, including the Cape, Ceylon and Malacca. In 1796 a committee of the Batavian Republic replaced the company's board, the Heeren XVII.\n\nWhen the charter lapsed at the end of 1799, the state took over. Under the restored Kingdom of the Netherlands after 1815, Dutch rule expanded across the archipelago, and from 1830 the Cultivation System forced Javanese farmers to grow export crops for the colonial government.",
    causes: [
      "Mounting debts, corruption and declining profits",
      "The Fourth Anglo-Dutch War",
      "The Batavian Revolution",
    ],
    consequences: [
      "The Dutch East Indies became a state colony",
      "Debts transferred to the Dutch state",
      "End of the world's most powerful chartered company",
    ],
    timeline: [
      ["1780", "Fourth Anglo-Dutch War", "Trade disrupted."],
      ["1796-03-01", "Company nationalised", "By the Batavian Republic."],
      ["1799-12-31", "Charter expires", "The VOC ceases to exist."],
      ["1800-01-01", "State takes over", "Possessions pass to the Batavian Republic."],
    ],
    relations: [
      ["followed_by", "indonesian-national-revolution", "Dutch colonial rule over the archipelago ended with Indonesian independence."],
      ["related_to", "dutch-east-india-company", "The end of the company founded in 1602."],
    ],
  },
];
