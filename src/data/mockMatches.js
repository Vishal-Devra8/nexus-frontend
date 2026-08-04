// All Sports & Leagues
const allSports = [
  "Cricket", "Golf", "Am. Football", "American Football", "Athletics", "Aussie Rules",
  "Badminton", "Baseball", "Beach Volleyball", "Biathlon", "Boxing", "Chess", "Cycling",
  "eSports", "E-Sports", "Field Hockey", "Formula 1", "Futsal", "Gaelic Football",
  "Handball", "Hurling", "Ice Hockey", "MMA", "Motor Racing", "Padel", "Pesapallo",
  "Politics", "Rugby League", "Rugby Union", "Sailing", "Ski Jumping", "Snooker",
  "Specials", "Speedway", "Table Tennis", "Volleyball", "Football", "Basketball",
  "Tennis", "Darts", "Greyhounds", "Horse Racing"
];

const popularLeagues = [
  "UEFA Super Cup", "Community Shield", "Premier League", "FA Cup",
  "EFL Cup", "Championship", "Premiership", "LaLiga", "Serie A",
  "Bundesliga", "Ligue 1", "NBA"
];

// EXACT Country List
const allCountries = [
  "ENG", "EUR", "INT", "SCO", "ESP", "GER", "ITA", "FRA", "POR", "TUR",
  "NED", "BEL", "ARG", "BRA", "AUT", "SUI", "DEN", "NOR", "SWE", "CRO",
  "USA", "CZE", "POL", "HUN", "IRL", "ROU", "UKR", "SLO", "SVK", "SRB",
  "ISR", "SOA", "BLR", "LAT", "COL", "ECU", "ISL", "EST", "PAR", "FRO",
  "LTU", "KOR", "CHN", "NZL", "FIN", "PAN", "URU", "AUS", "CHI", "PER",
  "BHU", "UZB", "KAZ", "IND", "KGZ", "MYA", "CRC", "BUL", "DMA", "MEX",
  "ESA", "ASI", "CAN", "MAS", "MAC", "AFR", "NCA", "IDN", "GRE", "CAR",
  "RSA", "MNE", "ARM"
];

// Time Strips (Bulletproof Local Time Generation)
const timeStrips = [
  { label: 'Live', type: 'Live', status: 'Live', offset: -0.5 },
  { label: '60 Min', type: '60 Min', status: 'Upcoming', offset: 0.5 },
  { label: '2 Hrs', type: '2 Hrs', status: 'Upcoming', offset: 1.5 },
  { label: 'Today', type: 'Today', status: 'Upcoming', offset: 5 },
  { label: 'Tomorrow', type: 'Tomorrow', status: 'Upcoming', offset: 26 },
  { label: 'In 7 Days', type: 'In 7 Days', status: 'Upcoming', offset: 100 },
  { label: 'Later', type: 'Later', status: 'Upcoming', offset: 300 }
];

const getSafeTime = (offsetHours) => {
  return new Date(Date.now() + offsetHours * 60 * 60 * 1000).toISOString();
};

const generateMassiveMockDatabase = () => {
  const matches = [];
  let idCounter = 1;

  // A. Generate matches for EVERY SPORT
  allSports.forEach(sport => {
    timeStrips.forEach(time => {
      matches.push({
        id: `gen_s_${idCounter++}`,
        sport: sport,
        league: `${sport} World Cup`,
        country: 'INT',
        time: getSafeTime(time.offset),
        homeTeam: `${sport} Team A`,
        awayTeam: `${sport} Team B`,
        status: time.status,
        liveScore: time.status === 'Live' ? { home: 2, away: 1 } : null,
        odds: { home: '1.85', draw: '3.40', away: '2.10' }
      });
    });
  });

  // B. Generate matches for EVERY POPULAR LEAGUE
  popularLeagues.forEach(league => {
    timeStrips.forEach(time => {
      matches.push({
        id: `gen_l_${idCounter++}`,
        sport: league === 'NBA' ? 'Basketball' : 'Football',
        league: league,
        country: 'Popular',
        time: getSafeTime(time.offset),
        homeTeam: `${league} Home`,
        awayTeam: `${league} Away`,
        status: time.status,
        liveScore: time.status === 'Live' ? { home: 1, away: 1 } : null,
        odds: { home: '2.00', draw: '3.10', away: '3.50' }
      });
    });
  });

  // C. Generate exactly 5 matches for EVERY COUNTRY, per TIME STRIP
  allCountries.forEach(country => {
    timeStrips.forEach(time => {
      for (let i = 1; i <= 5; i++) {
        matches.push({
          id: `gen_c_${country}_${time.type}_${i}`,
          sport: 'Football', // Defaulting country games to Football
          league: `${country} Pro League`,
          country: country,
          time: getSafeTime(time.offset),
          homeTeam: `${country} City FC ${i}`,
          awayTeam: `${country} United ${i}`,
          status: time.status,
          liveScore: time.status === 'Live' ? { home: 1, away: 0 } : null,
          odds: { home: '1.95', draw: '3.10', away: '2.60' }
        });
      }
    });
  });

  return matches;
};

export const mockMatches = generateMassiveMockDatabase();