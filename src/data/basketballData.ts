export type CountryFilter = 'All' | 'USA' | 'China' | 'Philippines' | 'Canada';

export const COUNTRY_FILTERS: CountryFilter[] = [
  'All',
  'USA',
  'China',
  'Philippines',
  'Canada',
];

export interface Player {
  id: string;
  name: string;
  country: Exclude<CountryFilter, 'All'>;
  position: string;
  jerseyNumber: string;
  team: string;
  era: string;
  tagline: string;
  summary: string;
  bioDetails: string;
  image?: string;
  imageAlt?: string;
  stats: {
    label: string;
    value: string;
  }[];
  achievements: string[];
}

export interface Team {
  id: string;
  name: string;
  shortCode: string;
  country: Exclude<CountryFilter, 'All'>;
  league: string;
  city: string;
  founded: string;
  championships: string;
  summary: string;
  historyDetails: string;
  keyPlayers: string[];
  stats: {
    label: string;
    value: string;
  }[];
}

export interface RuleItem {
  id: string;
  number: string;
  title: string;
  category: string;
  keyMetric: string;
  diagramType: 'shot-clock' | 'traveling' | 'scoring-zones' | 'fouls' | 'overtime';
  summary: string;
  fullExplanation: string;
  quickChecklist: string[];
}

export interface CountryProfile {
  id: Exclude<CountryFilter, 'All'>;
  name: Exclude<CountryFilter, 'All'>;
  headline: string;
  leagueName: string;
  governingBody: string;
  image: string;
  imageAlt: string;
  summary: string;
  cultureNotes: string;
  famousMilestone: string;
  topExport: string;
  stats: {
    label: string;
    value: string;
  }[];
}

export const HERO_DATA = {
  image: '/src/assets/images/hero_bright_arena_1797009249008.jpg',
  imageAlt:
    'Bright championship basketball arena with vibrant royal blue and sunny gold-yellow court lines',
  kicker: 'Global Basketball Guide · Roman Urdu & English',
  title: 'The Art, Rules & Legends of Modern Basketball',
  subtitle:
    'Basketball ki duniya ko simple, bright aur authentic andaaz mein explore karein—from James Naismith’s 1891 court invention to global superstars, championship teams, rules, aur USA, China, Philippines aur Canada ki basketball culture.',
  highlightNote:
    'Quick Tip: Upar diye gaye country buttons (USA, China, Philippines, Canada) ya search bar se players, teams aur countries ko instantly filter karein, aur kisi bhi card par click karke complete stats dekhein.',
};

export const WHAT_IS_BASKETBALL = {
  sectionNumber: '01',
  title: 'Basketball Kya Hai?',
  subtitle: 'History, Court Structure & Core Objective',
  image: '/src/assets/images/basketball_kya_hai_ball_1797008690794.jpg',
  imageAlt: 'Classic leather basketball resting beside a crisp navy blue painted line on a maple court',
  caption: 'Fig. 01 — Regulation leather basketball aur hardwood court boundary line.',
  paragraphs: [
    'Basketball ek fast-paced team sport hai jo do teams ke darmiyan indoor ya outdoor rectangular court par khela jata hai. Har team mein ek waqt mein 5 players court par hote hain. Buniyadi maqsad (objective) yeh hai ke ball ko dribble aur pass karte hue opponent ke 10-foot (3.05 meter) oonche hoop (basket) mein daal kar points score kiye jayein aur opponent ko score karne se roka jaye.',
    'Is khel ki buniyad December 1891 mein Dr. James Naismith ne Springfield, Massachusetts (USA) mein rakhi thi—jab unhone sardi ke mausam mein athletes ko fit rakhne ke liye peach baskets ke saath ek indoor game design kiya. Aaj basketball duniya ke sab se zyada dekhe aur khele jaane wale sports mein se ek hai, jahan speed, teamwork, shooting precision aur court IQ sab se zyada ahmiyat rakhte hain.',
  ],
  keyFigures: [
    { label: 'Players Per Team', value: '5 on Court' },
    { label: 'Rim Height', value: '10 ft (3.05 m)' },
    { label: 'Founded Year', value: '1891 · Springfield' },
    { label: 'Quarter Length', value: '12m NBA / 10m FIBA' },
  ],
};

export const FAMOUS_PLAYERS: Player[] = [
  {
    id: 'michael-jordan',
    name: 'Michael Jordan',
    country: 'USA',
    position: 'Shooting Guard',
    jerseyNumber: '23',
    team: 'Chicago Bulls',
    era: '1984 – 2003',
    tagline: '6× NBA Champion · 6× Finals MVP',
    summary:
      'Basketball history ke sab se iconic player, jinhone Chicago Bulls ke saath 6 NBA titles jeete aur clutch scoring ki nayi misaal qayam ki.',
    bioDetails:
      'Michael Jordan ko aksar basketball ka greatest player (GOAT) kaha jata hai. Unki mid-range fadeaway, aerial dunks, aur relentless defensive intensity ne 1990s mein NBA ko global phenomenon bana diya. Unhone apne 6 NBA Finals mein kabhi Game 7 nahi khela aur har dafa Finals MVP jeeta.',
    stats: [
      { label: 'Career PPG', value: '30.1' },
      { label: 'Career RPG', value: '6.2' },
      { label: 'Career APG', value: '5.3' },
      { label: 'NBA Titles', value: '6' },
      { label: 'Scoring Titles', value: '10' },
      { label: 'Regular MVPs', value: '5' },
    ],
    achievements: [
      'NBA Career Scoring Average Record (30.12 PPG)',
      '1988 NBA Defensive Player of the Year',
      '2× Olympic Gold Medalist (1984, 1992 Dream Team)',
    ],
  },
  {
    id: 'lebron-james',
    name: 'LeBron James',
    country: 'USA',
    position: 'Small Forward',
    jerseyNumber: '23',
    team: 'Los Angeles Lakers',
    era: '2003 – Present',
    tagline: 'All-Time NBA Scoring Leader · 4× Champion',
    summary:
      'Longevity aur all-round court vision ki misaal—NBA history ke sab se zyada points score karne wale player.',
    bioDetails:
      'Akron, Ohio se aane wale LeBron James ne 20 se zyada seasons tak elite level par perform kiya hai. Unhone Miami Heat, Cleveland Cavaliers aur Los Angeles Lakers teeno franchises ke saath NBA Championship aur Finals MVP jeeta, jo unki adaptability aur leadership ko sabit karta hai.',
    image: '/src/assets/images/player_lebron_james_1797009248778.jpg',
    imageAlt: 'LeBron James wearing #23 gold and royal blue basketball jersey holding a basketball on court',
    stats: [
      { label: 'Career PPG', value: '27.1' },
      { label: 'Career RPG', value: '7.5' },
      { label: 'Career APG', value: '7.4' },
      { label: 'NBA Titles', value: '4' },
      { label: 'All-Star Picks', value: '20+' },
      { label: 'Career Points', value: '40,000+' },
    ],
    achievements: [
      'NBA All-Time Leading Scorer (40,000+ regular season points)',
      '4× NBA MVP & 4× Finals MVP',
      '3× Olympic Gold Medalist with Team USA',
    ],
  },
  {
    id: 'stephen-curry',
    name: 'Stephen Curry',
    country: 'USA',
    position: 'Point Guard',
    jerseyNumber: '30',
    team: 'Golden State Warriors',
    era: '2009 – Present',
    tagline: 'All-Time 3-Point Leader · 4× NBA Champion',
    summary:
      'Modern basketball ko badal dene wale shooter—unke deep 3-pointers aur off-ball movement ne pure khel ka andaaz change kar diya.',
    bioDetails:
      'Stephen Curry ne Golden State Warriors ke saath 4 NBA championships jeete aur 2016 mein NBA history ke pehle unanimous MVP bane. Unki shooting range ne defensive spacing ko hamesha ke liye badal diya hai.',
    image: '/src/assets/images/player_stephen_curry_1797009249611.jpg',
    imageAlt: 'Stephen Curry wearing #30 royal blue and yellow basketball jersey on court',
    stats: [
      { label: 'Career PPG', value: '24.8' },
      { label: '3PT Made', value: '3,700+' },
      { label: '3PT %', value: '42.6%' },
      { label: 'FT %', value: '91.0%' },
      { label: 'NBA Titles', value: '4' },
      { label: 'MVPs', value: '2' },
    ],
    achievements: [
      'NBA All-Time Leader in 3-Pointers Made',
      'First Unanimous NBA MVP (2015–16)',
      '2022 NBA Finals MVP & 2024 Olympic Gold Medalist',
    ],
  },
  {
    id: 'yao-ming',
    name: 'Yao Ming',
    country: 'China',
    position: 'Center',
    jerseyNumber: '11',
    team: 'Houston Rockets',
    era: '1997 – 2011',
    tagline: '8× NBA All-Star · Hall of Fame Pioneer',
    summary:
      'China aur Asia mein basketball ko ghar-ghar tak pohanchane wale 7-foot-6 legend, jo CBA aur NBA dono ke icon bane.',
    bioDetails:
      'Shanghai Sharks ke saath CBA Championship jeetne ke baad Yao Ming 2002 NBA Draft mein #1 overall pick bane. Houston Rockets ke liye unka soft shooting touch, post footwork aur shot-blocking skill bemisaal thi. Baad mein woh Chinese Basketball Association (CBA) ke president bhi bane.',
    stats: [
      { label: 'NBA PPG', value: '19.0' },
      { label: 'NBA RPG', value: '9.2' },
      { label: 'NBA BPG', value: '1.9' },
      { label: 'Height', value: '7 ft 6 in' },
      { label: 'All-Star Picks', value: '8' },
      { label: 'FT %', value: '83.3%' },
    ],
    achievements: [
      'Naismith Memorial Basketball Hall of Fame Inductee (2016)',
      'First Asian Player Selected #1 Overall in NBA Draft',
      '2001–02 CBA Champion & Finals MVP with Shanghai Sharks',
    ],
  },
  {
    id: 'yi-jianlian',
    name: 'Yi Jianlian',
    country: 'China',
    position: 'Power Forward',
    jerseyNumber: '9',
    team: 'Guangdong Southern Tigers',
    era: '2002 – 2023',
    tagline: '7× CBA Champion · 5× CBA MVP',
    summary:
      'China ki domestic league (CBA) aur national team ke sab se dominant forwards mein se ek, jinhone 7 championships jeete.',
    bioDetails:
      'Yi Jianlian ne apni athleticism aur face-up jumper ke sath China ke liye 4 Olympics khele aur NBA mein Milwaukee Bucks, New Jersey Nets aur Washington Wizards ki numaindagi ki. CBA mein Guangdong Southern Tigers ke saath unka career historic raha.',
    stats: [
      { label: 'CBA Titles', value: '7' },
      { label: 'CBA MVPs', value: '5' },
      { label: 'Finals MVPs', value: '3' },
      { label: 'Height', value: '7 ft 0 in' },
      { label: 'NBA Seasons', value: '5' },
      { label: 'Olympics', value: '4' },
    ],
    achievements: [
      'CBA All-Time Leading Rebounder',
      '5× CBA Regular Season MVP',
      '2015 FIBA Asia Championship MVP',
    ],
  },
  {
    id: 'june-mar-fajardo',
    name: 'June Mar Fajardo',
    country: 'Philippines',
    position: 'Center',
    jerseyNumber: '15',
    team: 'San Miguel Beermen',
    era: '2012 – Present',
    tagline: 'Record 8× PBA MVP · 10× PBA Champion',
    summary:
      'Philippines Basketball Association (PBA) ki history ke sab se zyada MVP awards jeetne wale player—"The Kraken".',
    bioDetails:
      'Cebu se talluq rakhne wale June Mar Fajardo ne PBA mein dominance ki nayi tareekh likhi hai. Unki paint scoring, rebounding aur humble sportsmanship ne unhein Filipino basketball ka sab se admired star aur Gilas Pilipinas ka key pillar banaya hai.',
    stats: [
      { label: 'PBA MVPs', value: '8' },
      { label: 'PBA Titles', value: '10' },
      { label: 'Finals MVPs', value: '4' },
      { label: 'Height', value: '6 ft 10 in' },
      { label: 'All-Star Picks', value: '10+' },
      { label: 'Best Player Conf.', value: '10+' },
    ],
    achievements: [
      'Most PBA Season MVP Awards in League History (8)',
      '10× PBA Champion with San Miguel Beermen',
      '2023 Asian Games Gold Medalist with Gilas Pilipinas',
    ],
  },
  {
    id: 'kai-sotto',
    name: 'Kai Sotto',
    country: 'Philippines',
    position: 'Center',
    jerseyNumber: '11',
    team: 'Gilas Pilipinas',
    era: '2019 – Present',
    tagline: '7-Foot-3 Rim Protector · B.League & Gilas Star',
    summary:
      'Nayi nasal ke Filipino basketball ki umeed, jo Japan B.League aur international FIBA tournaments mein Philippines ki numaindagi karte hain.',
    bioDetails:
      '7-foot-3 qad ke saath Kai Sotto ne NBL Australia aur Japan B.League mein professional basketball khela hai. Gilas Pilipinas ke saath FIBA World Cup aur Olympic Qualifiers mein unki rim protection aur finishing team ke liye bada sahara rahi hai.',
    stats: [
      { label: 'Height', value: '7 ft 3 in' },
      { label: 'FIBA PPG', value: '9.5' },
      { label: 'FIBA RPG', value: '5.8' },
      { label: 'FIBA BPG', value: '1.6' },
      { label: 'Pro Leagues', value: 'NBL / B1' },
      { label: 'National Caps', value: '25+' },
    ],
    achievements: [
      'Youngest-Ever Key Frontcourt Anchor for Gilas Pilipinas Senior Team',
      '2023 FIBA Basketball World Cup Starter for Philippines',
      'UAAP Juniors MVP & International Pro Career',
    ],
  },
  {
    id: 'shai-gilgeous-alexander',
    name: 'Shai Gilgeous-Alexander',
    country: 'Canada',
    position: 'Point Guard',
    jerseyNumber: '2',
    team: 'Oklahoma City Thunder',
    era: '2018 – Present',
    tagline: 'All-NBA First Team · Team Canada Leader',
    summary:
      'Canada ke modern superstar jo apni smooth driving aur mid-range mastery ke saath NBA aur FIBA World Cup par chhaye hue hain.',
    bioDetails:
      'Hamilton, Ontario mein palay badhay Shai Gilgeous-Alexander (SGA) ne 2023 FIBA Basketball World Cup mein Team Canada ko historic Bronze Medal dilwaya—jo 1936 ke baad Canada ka pehla World Cup medal tha. Woh lagatar All-NBA First Team aur MVP race ke top contenders mein shamil hain.',
    stats: [
      { label: 'Peak PPG', value: '31.4' },
      { label: 'Career APG', value: '5.0+' },
      { label: 'Steals Leader', value: '2.0 SPG' },
      { label: 'All-NBA 1st', value: '2×' },
      { label: 'FIBA Medal', value: 'Bronze 2023' },
      { label: 'FT %', value: '89%+' },
    ],
    achievements: [
      '2023 FIBA World Cup All-Star Five & Historic Bronze Medal',
      'Multiple All-NBA First Team Selections',
      'Northern Star Award (Canada Athlete of the Year 2023)',
    ],
  },
  {
    id: 'steve-nash',
    name: 'Steve Nash',
    country: 'Canada',
    position: 'Point Guard',
    jerseyNumber: '13',
    team: 'Phoenix Suns',
    era: '1996 – 2015',
    tagline: '2× NBA MVP · Hall of Fame Playmaker',
    summary:
      'Canadian basketball ke pioneer jinhone back-to-back NBA MVP awards jeete aur "Seven Seconds or Less" fast-break offense chalaya.',
    bioDetails:
      'Victoria, British Columbia mein parwan chadhne wale Steve Nash ne apni passing genius aur 50-40-90 shooting clubs ke zariye duniya bhar ke point guards ko inspire kiya. Unhone Canadian basketball ke modern boom ki buniyad rakhi.',
    stats: [
      { label: 'NBA MVPs', value: '2' },
      { label: 'Career Assists', value: '10,335' },
      { label: '50-40-90 Clubs', value: '4' },
      { label: 'FT %', value: '90.4%' },
      { label: 'All-Star Picks', value: '8' },
      { label: 'Hall of Fame', value: '2018' },
    ],
    achievements: [
      'Back-to-Back NBA MVP (2005, 2006)',
      '4× Member of the Elite 50-40-90 Shooting Club',
      'Top 5 All-Time in NBA Career Assists',
    ],
  },
];

export const FAMOUS_TEAMS: Team[] = [
  {
    id: 'la-lakers',
    name: 'Los Angeles Lakers',
    shortCode: 'LAL',
    country: 'USA',
    league: 'NBA',
    city: 'Los Angeles, California',
    founded: '1947',
    championships: '17 NBA Titles',
    summary:
      'Basketball ki sab se mashhoor franchises mein se ek—Magic Johnson, Kareem Abdul-Jabbar, Kobe Bryant aur LeBron James ka ghar.',
    historyDetails:
      '1947 mein Minneapolis se shuru hone wali Lakers franchise ne Los Angeles aane ke baad "Showtime" basketball se duniya bhar mein fans banaye. 17 NBA Championships aur 1 In-Season Cup ke saath yeh global basketball culture ka markaz hain.',
    keyPlayers: ['Magic Johnson', 'Kobe Bryant', 'LeBron James', 'Kareem Abdul-Jabbar'],
    stats: [
      { label: 'NBA Titles', value: '17' },
      { label: 'Conference Titles', value: '32' },
      { label: 'Founded', value: '1947' },
      { label: 'Home Arena', value: 'Crypto.com' },
    ],
  },
  {
    id: 'boston-celtics',
    name: 'Boston Celtics',
    shortCode: 'BOS',
    country: 'USA',
    league: 'NBA',
    city: 'Boston, Massachusetts',
    founded: '1946',
    championships: '18 NBA Titles',
    summary:
      'NBA history ki sab se zyada 18 championships jeetne wali team, jo apni championship defense aur team-first culture ke liye jani jati hai.',
    historyDetails:
      'Bill Russell ke daur mein lagatar 8 NBA titles se lekar Larry Bird aur 2024 mein Jayson Tatum-Jaylen Brown ki 18th banner jeet tak, Boston Celtics hamesha consistency aur winning tradition ki alamat rahe hain.',
    keyPlayers: ['Bill Russell', 'Larry Bird', 'Paul Pierce', 'Jayson Tatum'],
    stats: [
      { label: 'NBA Titles', value: '18' },
      { label: 'Finals Trips', value: '23' },
      { label: 'Founded', value: '1946' },
      { label: 'Home Arena', value: 'TD Garden' },
    ],
  },
  {
    id: 'guangdong-tigers',
    name: 'Guangdong Southern Tigers',
    shortCode: 'GDT',
    country: 'China',
    league: 'CBA',
    city: 'Dongguan, Guangdong',
    founded: '1993',
    championships: '11 CBA Titles',
    summary:
      'Chinese Basketball Association (CBA) ki sab se kamyab dynasty, jinhone record 11 league championships jeete hain.',
    historyDetails:
      'Dongguan mein base rakhne wali Guangdong Southern Tigers ne Chinese national team ke liye sab se zyada stars tayyar kiye hain—jin mein Yi Jianlian, Du Feng aur Zhu Fangyu shamil hain. Unka fast-paced transition offense pure Asia mein mashhoor hai.',
    keyPlayers: ['Yi Jianlian', 'Zhu Fangyu', 'Wang Shipeng', 'Zhou Qi'],
    stats: [
      { label: 'CBA Titles', value: '11' },
      { label: 'Finals Apps', value: '16' },
      { label: 'Founded', value: '1993' },
      { label: 'Home Arena', value: 'Dongguan Bank' },
    ],
  },
  {
    id: 'barangay-ginebra',
    name: 'Barangay Ginebra San Miguel',
    shortCode: 'GIN',
    country: 'Philippines',
    league: 'PBA',
    city: 'Metro Manila',
    founded: '1979',
    championships: '15 PBA Titles',
    summary:
      'Philippines ki sab se popular basketball team jo apne mashhoor "Never Say Die" spirit aur packed arenas ke liye jani jati hai.',
    historyDetails:
      'Robert Jaworski se lekar Coach Tim Cone ke Triangle Offense aur Justin Brownlee ke buzzer-beaters tak, Barangay Ginebra har Filipino basketball fan ke dil ke qareeb hai. Jab Ginebra khelti hai, toh Manila ke stadiums "Ginebra! Ginebra!" ke naaron se goonj uthte hain.',
    keyPlayers: ['Robert Jaworski', 'Mark Caguioa', 'Scottie Thompson', 'LA Tenorio'],
    stats: [
      { label: 'PBA Titles', value: '15' },
      { label: 'Founded', value: '1979' },
      { label: 'Coach Record', value: 'Tim Cone' },
      { label: 'Fan Base', value: '#1 in PBA' },
    ],
  },
  {
    id: 'san-miguel-beermen',
    name: 'San Miguel Beermen',
    shortCode: 'SMB',
    country: 'Philippines',
    league: 'PBA',
    city: 'Metro Manila',
    founded: '1975',
    championships: '29 PBA Titles',
    summary:
      'PBA history ki sab se decorated franchise—29 championships aur Grand Slam winning legacy ke saath.',
    historyDetails:
      '1975 mein PBA ke founding member ke taur par shuru hone wali San Miguel Beermen ne 1989 mein Grand Slam jeeta aur June Mar Fajardo ke era mein Philippine Cup par lagatar raaj kiya.',
    keyPlayers: ['June Mar Fajardo', 'Ramon Fernandez', 'Danny Ildefonso', 'CJ Perez'],
    stats: [
      { label: 'PBA Titles', value: '29' },
      { label: 'Grand Slams', value: '1 (1989)' },
      { label: 'Founded', value: '1975' },
      { label: 'League', value: 'PBA' },
    ],
  },
  {
    id: 'toronto-raptors',
    name: 'Toronto Raptors',
    shortCode: 'TOR',
    country: 'Canada',
    league: 'NBA',
    city: 'Toronto, Ontario',
    founded: '1995',
    championships: '1 NBA Title (2019)',
    summary:
      'Canada ki wahid active NBA franchise jinhone 2019 mein Kawhi Leonard aur Kyle Lowry ke saath historic NBA Championship jeeti.',
    historyDetails:
      '1995 mein launch hone ke baad Vince Carter ne Toronto mein basketball craze paida kiya, aur 2019 mein "We The North" campaign ke neeche Toronto Raptors ne pehli dafa NBA Larry O’Brien Trophy USA se bahar Canada pohanchayi.',
    keyPlayers: ['Vince Carter', 'Kyle Lowry', 'Kawhi Leonard', 'DeMar DeRozan'],
    stats: [
      { label: 'NBA Titles', value: '1 (2019)' },
      { label: 'Division Titles', value: '7' },
      { label: 'Founded', value: '1995' },
      { label: 'Home Arena', value: 'Scotiabank' },
    ],
  },
];

export const BASKETBALL_RULES: RuleItem[] = [
  {
    id: 'rule-scoring',
    number: '01',
    title: 'Scoring System (1, 2 & 3 Points)',
    category: 'Scoring',
    keyMetric: '1 / 2 / 3 PTS',
    diagramType: 'scoring-zones',
    summary:
      'Three-point arc ke bahar se shot 3 points, arc ke andar se 2 points, aur foul ke baad milne wala free throw 1 point ka hota hai.',
    fullExplanation:
      'Basketball mein har field goal ki keemat court par player ki position se tay hoti hai. Agar shooter ke dono paon three-point line se peeche hon toh 3 points milte hain. Line par paon aane ya us ke andar se shot par 2 points milte hain. Shooting foul hone par milne wale Free Throws 1 point each ke hote hain.',
    quickChecklist: [
      'Outside the 3-Point Arc = 3 Points',
      'Inside the 3-Point Arc = 2 Points',
      'Free Throw Line Shot = 1 Point',
    ],
  },
  {
    id: 'rule-shot-clock',
    number: '02',
    title: '24-Second Shot Clock & 8-Second Rule',
    category: 'Timing',
    keyMetric: '24 SEC',
    diagramType: 'shot-clock',
    summary:
      'Offensive team ko 24 seconds ke andar shot lena lazmi hai (rim ko touch karna zaroori hai), aur 8 seconds mein half-court cross karna hota hai.',
    fullExplanation:
      'Game ko tez aur exciting rakhne ke liye 24-second shot clock istemal hota hai. Jab kisi team ko ball milta hai, toh use 8 seconds ke andar apni backcourt se opponent ki frontcourt (half-court line) cross karni hoti hai, aur 24 seconds ke andar aisa shot lena hota hai jo rim ko touch kare ya basket mein jaye.',
    quickChecklist: [
      '8 Seconds: Half-court line cross karna zaroori',
      '24 Seconds: Shot clock khatam hone se pehle rim touch ho',
      '14 Seconds: Offensive rebound ke baad shot clock reset hota hai',
    ],
  },
  {
    id: 'rule-traveling',
    number: '03',
    title: 'Dribbling, Traveling & Double Dribble',
    category: 'Ball Handling',
    keyMetric: 'MAX 2 STEPS',
    diagramType: 'traveling',
    summary:
      'Bina dribble kiye 2 se zyada qadam chalna "Traveling" hai, aur dribble rok kar dobara dribble shuru karna "Double Dribble" violation hai.',
    fullExplanation:
      'Court par aage badhne ke liye player ko ball floor par bounce (dribble) karna hota hai. Agar player ball haath mein pakad kar 2 steps se zyada move kare (ya pivot foot utha kar wapis rakhe) toh referee Traveling call karta hai aur ball opponent team ko mil jati hai.',
    quickChecklist: [
      'Ek haath se hi ball ko dribble kiya ja sakta hai',
      'Dribble band karne ke baad sirf pass ya shot ki ijazat hai',
      'Gather step ke baad maximum 2 steps allowed hain',
    ],
  },
  {
    id: 'rule-fouls',
    number: '04',
    title: 'Personal, Flagrant & Technical Fouls',
    category: 'Defense & Discipline',
    keyMetric: '5 / 6 FOULS OUT',
    diagramType: 'fouls',
    summary:
      'Illegal physical contact par Personal Foul milta hai. FIBA mein 5 fouls aur NBA mein 6 fouls hone par player game se bahar ho jata hai.',
    fullExplanation:
      'Basketball ek non-contact/controlled-contact sport hai. Defender agar shooter ke haath ya jism ko illegal tareeqe se block kare toh Personal Foul hota hai. Unsportsmanlike behavior par Technical Foul, aur dangerous contact par Flagrant Foul call kiya jata hai.',
    quickChecklist: [
      'FIBA / International: 5 Personal Fouls par foul-out',
      'NBA: 6 Personal Fouls par foul-out',
      'Team Bonus: Quarter mein 4–5 team fouls ke baad free throws',
    ],
  },
  {
    id: 'rule-overtime',
    number: '05',
    title: 'Game Quarters & Overtime (OT)',
    category: 'Match Format',
    keyMetric: '4 QTRS + 5m OT',
    diagramType: 'overtime',
    summary:
      'Basketball match 4 quarters par mushtamil hota hai. Agar score barabar (tie) ho jaye toh 5-minute ka Overtime khela jata hai.',
    fullExplanation:
      'NBA aur PBA mein har quarter 12 minutes ka hota hai (kul 48 minutes), jabke FIBA, CBA aur Olympics mein 10 minutes ke 4 quarters (kul 40 minutes) hote hain. Basketball mein match draw nahi hota—jab tak winner faisla na ho, 5-minute Overtime periods khele jate hain.',
    quickChecklist: [
      'NBA & PBA: 4 × 12-minute quarters (48 mins total)',
      'FIBA & CBA: 4 × 10-minute quarters (40 mins total)',
      'Tie Score: 5-minute Overtime jab tak winner samne na aaye',
    ],
  },
];

export const COUNTRIES_DATA: CountryProfile[] = [
  {
    id: 'USA',
    name: 'USA',
    headline: 'Birthplace of Basketball & Home of the NBA',
    leagueName: 'NBA & WNBA',
    governingBody: 'USA Basketball',
    image: '/src/assets/images/country_usa_arena_1797008691141.jpg',
    imageAlt: 'Premier American indoor basketball arena with polished hardwood court and navy blue paint',
    summary:
      '1891 mein basketball ki shuruat USA se hui. Aaj NBA duniya ki sab se mashhoor aur highest-level professional basketball league hai.',
    cultureNotes:
      'America mein high school gyms aur Rucker Park jaise streetball courts se lekar NCAA March Madness aur NBA Finals tak basketball ek major cultural force hai. Team USA ne Olympic basketball mein sab se zyada Gold Medals jeete hain.',
    famousMilestone: '1992 Barcelona Olympics — Original "Dream Team" Gold Medal',
    topExport: 'Michael Jordan, LeBron James, Stephen Curry',
    stats: [
      { label: 'Olympic Golds (Men)', value: '17' },
      { label: 'Top League', value: 'NBA' },
      { label: 'NBA Teams', value: '30' },
      { label: 'World Cup Titles', value: '5' },
    ],
  },
  {
    id: 'China',
    name: 'China',
    headline: 'Asia’s Basketball Powerhouse & CBA Hub',
    leagueName: 'Chinese Basketball Association (CBA)',
    governingBody: 'Chinese Basketball Association',
    image: '/src/assets/images/country_china_arena_1797008692221.jpg',
    imageAlt: 'Modern indoor basketball stadium in China with geometric roof trusses and blue court accents',
    summary:
      'China mein basketball sab se popular team sports mein shumar hota hai, jahan 30 crore se zyada log yeh khel khelte ya follow karte hain.',
    cultureNotes:
      '1995 mein CBA launch hone aur 2002 mein Yao Ming ke NBA #1 draft pick banne ke baad China mein basketball courts har city aur university mein phail gaye. Guangdong Southern Tigers aur Liaoning Flying Leopards league ke giant clubs hain.',
    famousMilestone: '2008 Beijing Olympics — Yao Ming led China to Quarterfinals',
    topExport: 'Yao Ming, Yi Jianlian, Wang Zhizhi',
    stats: [
      { label: 'Top League', value: 'CBA' },
      { label: 'CBA Founded', value: '1995' },
      { label: 'CBA Teams', value: '20' },
      { label: 'FIBA Asia Titles', value: '16' },
    ],
  },
  {
    id: 'Philippines',
    name: 'Philippines',
    headline: 'Asia’s Oldest Pro League & Unmatched Fan Passion',
    leagueName: 'Philippine Basketball Association (PBA)',
    governingBody: 'Samahang Basketbol ng Pilipinas (SBP)',
    image: '/src/assets/images/country_philippines_hoop_1797008691859.jpg',
    imageAlt: 'Golden hour outdoor basketball hoop in Manila under clear blue sky',
    summary:
      'Philippines mein basketball sirf ek sport nahi balke lifestyle hai—har gali (barangay) mein ek hoop aur 1975 mein bani Asia ki pehli pro league (PBA) maujood hai.',
    cultureNotes:
      '1975 mein qayam hone wali PBA duniya ki dusri sab se purani professional basketball league hai (NBA ke baad). 2023 FIBA World Cup mein Manila ne record-breaking crowd (38,115 spectators) ke saath duniya ko apni deewangi dikhayi.',
    famousMilestone: '2023 FIBA World Cup — 38,115 Single-Game Attendance Record in Manila',
    topExport: 'June Mar Fajardo, Kai Sotto, Robert Jaworski',
    stats: [
      { label: 'Top League', value: 'PBA' },
      { label: 'PBA Founded', value: '1975' },
      { label: 'Asian Games Gold', value: '5 (2023)' },
      { label: 'Crowd Record', value: '38,115' },
    ],
  },
  {
    id: 'Canada',
    name: 'Canada',
    headline: 'Inventor’s Homeland & Rapidly Rising NBA Talent Hub',
    leagueName: 'NBA (Toronto Raptors) & CEBL',
    governingBody: 'Canada Basketball',
    image: '/src/assets/images/country_canada_court_1797008691976.jpg',
    imageAlt: 'Modern Canadian indoor basketball training facility with tall glass windows and navy blue walls',
    summary:
      'Basketball ke inventor Dr. James Naismith Canada se the. Aaj Canada NBA mein USA ke baad sab se zyada international players bhejta hai.',
    cultureNotes:
      'Toronto Raptors ki 2019 NBA Championship aur Steve Nash ke MVP era ke baad Canada mein basketball talent ka tufan aaya hai. Shai Gilgeous-Alexander, Jamal Murray aur RJ Barrett jaise stars ne Team Canada ko world podium par pohanchaya.',
    famousMilestone: '2019 Toronto Raptors NBA Title & 2023 FIBA World Cup Bronze Medal',
    topExport: 'Shai Gilgeous-Alexander, Steve Nash, Jamal Murray',
    stats: [
      { label: 'NBA Franchise', value: 'Raptors' },
      { label: 'Domestic League', value: 'CEBL' },
      { label: 'FIBA World Cup', value: 'Bronze 2023' },
      { label: 'Inventor Birthplace', value: 'Ontario' },
    ],
  },
];

export interface CourtPosition {
  code: 'PG' | 'SG' | 'SF' | 'PF' | 'C';
  name: string;
  roleTitle: string;
  courtZone: string;
  description: string;
  keySkills: string[];
  examplePlayerId: string;
  examplePlayerName: string;
  coords: { x: number; y: number };
}

export const COURT_POSITIONS: CourtPosition[] = [
  {
    code: 'PG',
    name: 'Point Guard',
    roleTitle: 'Floor General · Playmaker',
    courtZone: 'Top of the Key (Perimeter)',
    description:
      'Point Guard team ka dimaag aur playmaker hota hai. Yeh ball ko half-court cross karwata hai, offense set karta hai, aur teammates ko best scoring passes deta hai.',
    keySkills: ['Ball Handling', 'Court Vision & Passing', '3-Point Shooting'],
    examplePlayerId: 'stephen-curry',
    examplePlayerName: 'Stephen Curry',
    coords: { x: 160, y: 52 },
  },
  {
    code: 'SG',
    name: 'Shooting Guard',
    roleTitle: 'Perimeter Scorer · Wing Defender',
    courtZone: 'Right Wing (3-Point Arc)',
    description:
      'Shooting Guard ka main kaam perimeter se points score karna aur fast breaks finish karna hota hai. Yeh team ke sab se reliable shooters mein se ek hota hai.',
    keySkills: ['Catch-and-Shoot', 'Off-Ball Cuts', 'Perimeter Defense'],
    examplePlayerId: 'michael-jordan',
    examplePlayerName: 'Michael Jordan',
    coords: { x: 258, y: 92 },
  },
  {
    code: 'SF',
    name: 'Small Forward',
    roleTitle: 'Versatile Two-Way Wing',
    courtZone: 'Left Wing / Corner',
    description:
      'Small Forward sab se versatile position hoti hai—yeh andar drive bhi kar sakte hain, 3-pointer bhi laga sakte hain, aur multiple positions ko defend karte hain.',
    keySkills: ['Slashing & Mid-Range', 'Versatile Defense', 'Rebounding'],
    examplePlayerId: 'lebron-james',
    examplePlayerName: 'LeBron James',
    coords: { x: 62, y: 92 },
  },
  {
    code: 'PF',
    name: 'Power Forward',
    roleTitle: 'Interior Enforcer · Stretch Four',
    courtZone: 'High / Low Post',
    description:
      'Power Forward basket ke qareeb aur mid-range dono jagah khelta hai. Modern basketball mein yeh rebounding aur screens ke saath 3-point spacing bhi deta hai.',
    keySkills: ['Pick-and-Roll Screens', 'Physical Rebounding', 'Mid-Range & Post'],
    examplePlayerId: 'yi-jianlian',
    examplePlayerName: 'Yi Jianlian',
    coords: { x: 108, y: 146 },
  },
  {
    code: 'C',
    name: 'Center',
    roleTitle: 'Paint Anchor · Rim Protector',
    courtZone: 'Inside the Paint (Under Hoop)',
    description:
      'Center team ka sab se lamba player hota hai jo basket ke bilkul neeche khelta hai. Rim protection (shot blocking), rebounds aur paint scoring is ki zimmedari hai.',
    keySkills: ['Shot Blocking', 'Offensive & Defensive Rebounds', 'Paint Finishing'],
    examplePlayerId: 'yao-ming',
    examplePlayerName: 'Yao Ming',
    coords: { x: 160, y: 170 },
  },
];

export const LEAGUE_COMPARISON = [
  {
    metric: 'Game Duration',
    nba: '4 × 12 min (48 min)',
    fiba: '4 × 10 min (40 min)',
  },
  {
    metric: '3-Point Distance',
    nba: '23 ft 9 in (22 ft corner)',
    fiba: '22 ft 1.75 in (21.65 ft corner)',
  },
  {
    metric: 'Foul Out Limit',
    nba: '6 Personal Fouls',
    fiba: '5 Personal Fouls',
  },
  {
    metric: 'Shot Clock Reset',
    nba: '24s (14s Off. Rebound)',
    fiba: '24s (14s Off. Rebound)',
  },
];

export const EXTRA_PLAYERS: Player[] = [
  {
    id: 'kevin-durant',
    name: 'Kevin Durant',
    country: 'USA',
    position: 'Small Forward',
    jerseyNumber: '35',
    team: 'Phoenix Suns',
    era: '2007 – Present',
    tagline: '2× NBA Champion · 4× Olympic Gold Medalist',
    summary:
      'Nearly 7-foot height ke saath guard jaisi smooth shooting aur unstoppable mid-range pull-up—modern era ke sab se pure scorers mein se ek.',
    bioDetails:
      'Kevin Durant ne 4 NBA Scoring Titles, 2014 MVP aur Golden State Warriors ke saath 2 back-to-back NBA Championships & Finals MVP awards jeete. Team USA ke liye woh Olympic Men’s Basketball history ke All-Time Leading Scorer aur 4× Gold Medalist hain.',
    image: '/src/assets/images/player_kevin_durant_1797009249718.jpg',
    imageAlt: 'Kevin Durant wearing #35 royal blue and yellow basketball jersey holding a basketball on court',
    stats: [
      { label: 'Career PPG', value: '27.3' },
      { label: 'NBA Titles', value: '2' },
      { label: 'Finals MVPs', value: '2' },
      { label: 'Scoring Titles', value: '4' },
      { label: 'Olympic Golds', value: '4' },
      { label: 'FG %', value: '50.1%' },
    ],
    achievements: [
      '4× Olympic Gold Medalist (All-Time Team USA Men’s Olympic Scorer)',
      '2× NBA Champion & 2× NBA Finals MVP (2017, 2018)',
      '4× NBA Scoring Champion & 2013–14 NBA MVP',
    ],
  },
  {
    id: 'kobe-bryant',
    name: 'Kobe Bryant',
    country: 'USA',
    position: 'Shooting Guard',
    jerseyNumber: '24',
    team: 'Los Angeles Lakers',
    era: '1996 – 2016',
    tagline: '5× NBA Champion · 81-Point Game Legend',
    summary:
      'Mamba Mentality ke creator aur Lakers legend—jinhone 20 saal ek hi franchise ke liye khel kar 5 championships jeete.',
    bioDetails:
      'Kobe Bryant apni footwork precision, clutch fadeaways aur unmatched work ethic ke liye duniya bhar mein jane jate hain. 2006 mein Toronto Raptors ke khilaf unka 81-point game modern NBA history ka highest single-game score hai.',
    stats: [
      { label: 'Career PPG', value: '25.0' },
      { label: 'Career High', value: '81 PTS' },
      { label: 'NBA Titles', value: '5' },
      { label: 'Finals MVPs', value: '2' },
      { label: 'All-Star Picks', value: '18' },
      { label: 'Olympic Golds', value: '2' },
    ],
    achievements: [
      '2008 NBA Regular Season MVP & 2× Finals MVP',
      '81 Points in a Single Game (2nd Highest in NBA History)',
      'Both #8 and #24 Jerseys Retired by Los Angeles Lakers',
    ],
  },
  {
    id: 'jamal-murray',
    name: 'Jamal Murray',
    country: 'Canada',
    position: 'Point Guard',
    jerseyNumber: '27',
    team: 'Denver Nuggets',
    era: '2016 – Present',
    tagline: '2023 NBA Champion · Clutch Playoff Scorer',
    summary:
      'Kitchener, Ontario se talluq rakhne wale Canadian guard jinhone Denver Nuggets ko unka pehla NBA title dilwane mein bada kirdar ada kiya.',
    bioDetails:
      'Jamal Murray playoffs mein apna game next level par le jaane ke liye mashhoor hain. 2023 NBA Finals mein unhone 21.4 PPG aur 10.0 APG average karke Canada ke basketball fans ko garv ka mauqa diya.',
    stats: [
      { label: 'Playoff PPG', value: '24.2' },
      { label: '2023 Finals APG', value: '10.0' },
      { label: 'NBA Titles', value: '1 (2023)' },
      { label: 'Career High', value: '50 PTS' },
      { label: 'FT %', value: '87%+' },
      { label: 'Country', value: 'Canada' },
    ],
    achievements: [
      '2023 NBA Champion with Denver Nuggets',
      'Multiple 50-Point Games in NBA Playoffs',
      'Team Canada Paris 2024 Olympic Roster Member',
    ],
  },
];

export const EXTRA_TEAMS: Team[] = [
  {
    id: 'chicago-bulls',
    name: 'Chicago Bulls',
    shortCode: 'CHI',
    country: 'USA',
    league: 'NBA',
    city: 'Chicago, Illinois',
    founded: '1966',
    championships: '6 NBA Titles',
    summary:
      '1990s ki unbeaten NBA Finals dynasty—Michael Jordan, Scottie Pippen aur Coach Phil Jackson ka iconic ghar.',
    historyDetails:
      'Chicago Bulls ne 1991–1993 aur 1996–1998 ke darmiyan do "three-peats" jeete. 1995–96 season mein 72–10 ka record banakar unhone basketball ko duniya ke har kone mein mashhoor kiya.',
    keyPlayers: ['Michael Jordan', 'Scottie Pippen', 'Dennis Rodman', 'Derrick Rose'],
    stats: [
      { label: 'NBA Titles', value: '6' },
      { label: 'Finals Record', value: '6–0' },
      { label: 'Best Season', value: '72–10' },
      { label: 'Home Arena', value: 'United Center' },
    ],
  },
  {
    id: 'beijing-ducks',
    name: 'Beijing Ducks',
    shortCode: 'BJD',
    country: 'China',
    league: 'CBA',
    city: 'Beijing',
    founded: '1956',
    championships: '3 CBA Titles',
    summary:
      'China ke capital Beijing ki historic club jo 2012, 2014 aur 2015 mein CBA champion rahi aur Stephon Marbury era ke liye mashhoor hai.',
    historyDetails:
      'Beijing Ducks Chinese basketball ke sab se purane aur disciplined clubs mein se ek hai. Wukesong Arena mein unke home games aur 2010s ki championship runs ne Beijing mein basketball fever ko nayi bulandi di.',
    keyPlayers: ['Stephon Marbury', 'Zhai Xiaochuan', 'Fang Shuo', 'Sun Yue'],
    stats: [
      { label: 'CBA Titles', value: '3' },
      { label: 'Founded', value: '1956' },
      { label: 'City', value: 'Beijing' },
      { label: 'Home Arena', value: 'Wukesong' },
    ],
  },
  {
    id: 'team-canada',
    name: 'Team Canada Basketball',
    shortCode: 'CAN',
    country: 'Canada',
    league: 'FIBA',
    city: 'Toronto / National',
    founded: '1923',
    championships: '2023 World Cup Bronze',
    summary:
      'Canada ki men’s national basketball team jo NBA stars ke saath 2023 FIBA World Cup podium par pohanchi aur Paris 2024 Olympics mein kheli.',
    historyDetails:
      '1936 Berlin Olympics mein Silver Medal ke baad 2023 mein Team Canada ne USA ko harakar FIBA World Cup Bronze jeeta—jo Canadian basketball ke golden generation ka saboot hai.',
    keyPlayers: ['Shai Gilgeous-Alexander', 'Jamal Murray', 'RJ Barrett', 'Dillon Brooks'],
    stats: [
      { label: 'FIBA Rank', value: 'Top 5' },
      { label: 'World Cup 2023', value: 'Bronze' },
      { label: 'Olympic Silver', value: '1936' },
      { label: 'Governing Body', value: 'Canada BB' },
    ],
  },
];

