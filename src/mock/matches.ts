import type { Match, MatchEvent, MatchStatistics, HeadToHeadRecord, Lineup, Score, MatchSummary } from '@/types/match';
import { MatchStatus, MatchEventType } from '@/types/match';
import type { Competition } from '@/types/competition';
import { mockTeams, getDefaultPlayers } from './teams';
import { COMPETITIONS } from '@/constants/competitions';

const wcCompetition: Competition = COMPETITIONS.WORLD_CUP_2026;
const eplCompetition: Competition = COMPETITIONS.PREMIER_LEAGUE;
const clCompetition: Competition = COMPETITIONS.CHAMPIONS_LEAGUE;

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

// Generate realistic World Cup group stage fixtures
const groupMatches = [
  // Group A - ARG, ITA, SEN, CMR
  { home: 'arg', away: 'sen', stage: 'A组', date: '2026-05-20T18:00:00Z', venue: 'MetLife Stadium', city: 'New York' },
  { home: 'ita', away: 'cmr', stage: 'A组', date: '2026-05-20T21:00:00Z', venue: 'MetLife Stadium', city: 'New York' },
  { home: 'arg', away: 'ita', stage: 'A组', date: '2026-05-25T18:00:00Z', venue: 'MetLife Stadium', city: 'New York' },
  { home: 'sen', away: 'cmr', stage: 'A组', date: '2026-05-25T21:00:00Z', venue: 'Lincoln Financial Field', city: 'Philadelphia' },
  { home: 'cmr', away: 'arg', stage: 'A组', date: '2026-05-30T21:00:00Z', venue: 'MetLife Stadium', city: 'New York' },
  { home: 'sen', away: 'ita', stage: 'A组', date: '2026-05-30T21:00:00Z', venue: 'Lincoln Financial Field', city: 'Philadelphia' },

  // Group B - BRA, CRO, DEN, AUS
  { home: 'bra', away: 'den', stage: 'B组', date: '2026-05-21T18:00:00Z', venue: 'SoFi Stadium', city: 'Los Angeles' },
  { home: 'cro', away: 'aus', stage: 'B组', date: '2026-05-21T21:00:00Z', venue: 'SoFi Stadium', city: 'Los Angeles' },
  { home: 'bra', away: 'cro', stage: 'B组', date: '2026-05-26T18:00:00Z', venue: 'SoFi Stadium', city: 'Los Angeles' },
  { home: 'den', away: 'aus', stage: 'B组', date: '2026-05-26T21:00:00Z', venue: "Levi's Stadium", city: 'San Francisco' },
  { home: 'aus', away: 'bra', stage: 'B组', date: '2026-05-31T21:00:00Z', venue: 'SoFi Stadium', city: 'Los Angeles' },
  { home: 'den', away: 'cro', stage: 'B组', date: '2026-05-31T21:00:00Z', venue: "Levi's Stadium", city: 'San Francisco' },

  // Group C - FRA, URU, COL, IRN
  { home: 'fra', away: 'col', stage: 'C组', date: '2026-05-22T18:00:00Z', venue: 'AT&T Stadium', city: 'Dallas' },
  { home: 'uru', away: 'irn', stage: 'C组', date: '2026-05-22T21:00:00Z', venue: 'AT&T Stadium', city: 'Dallas' },
  { home: 'fra', away: 'uru', stage: 'C组', date: '2026-05-27T18:00:00Z', venue: 'AT&T Stadium', city: 'Dallas' },
  { home: 'col', away: 'irn', stage: 'C组', date: '2026-05-27T21:00:00Z', venue: 'NRG Stadium', city: 'Houston' },

  // Group D - ENG, MAR, SUI, POL
  { home: 'eng', away: 'pol', stage: 'D组', date: '2026-05-23T18:00:00Z', venue: 'Wembley Stadium', city: 'London' },
  { home: 'mar', away: 'sui', stage: 'D组', date: '2026-05-23T21:00:00Z', venue: 'Wembley Stadium', city: 'London' },

  // Group E - ESP, BEL, USA, UKR
  { home: 'esp', away: 'usa', stage: 'E组', date: '2026-05-24T18:00:00Z', venue: 'Estadio Azteca', city: 'Mexico City' },
  { home: 'bel', away: 'ukr', stage: 'E组', date: '2026-05-24T21:00:00Z', venue: 'Estadio Azteca', city: 'Mexico City' },
];

function generateScore(match: typeof groupMatches[number], status: MatchStatus): { score: Score; htScore: Score; events: MatchEvent[] } {
  // Generate deterministic but realistic scores based on team rankings
  const homeTeam = mockTeams.find((t) => t.id === match.home)!;
  const awayTeam = mockTeams.find((t) => t.id === match.away)!;

  const homeStrength = 33 - homeTeam.fifaRanking;
  const awayStrength = 33 - awayTeam.fifaRanking;
  const diff = homeStrength - awayStrength;

  let homeGoals = 0;
  let awayGoals = 0;

  const seed = (match.home.charCodeAt(0) + match.away.charCodeAt(0) + match.date.length) % 10;
  if (status !== MatchStatus.SCHEDULED) {
    if (diff > 5) {
      homeGoals = 2 + (seed % 2);
      awayGoals = seed % 3 > 0 ? 0 : 1;
    } else if (diff < -5) {
      awayGoals = 2 + (seed % 2);
      homeGoals = seed % 3 > 0 ? 0 : 1;
    } else {
      homeGoals = seed % 3;
      awayGoals = (seed * 2) % 3;
    }
  }

  const htHome = Math.max(0, homeGoals > 0 ? Math.floor(homeGoals / 2) + (homeGoals % 2) : 0);
  const htAway = Math.max(0, awayGoals > 0 ? Math.floor(awayGoals / 2) : 0);

  const events: MatchEvent[] = [];
  let eventId = 0;

  if (homeGoals > 0) {
    for (let i = 0; i < homeGoals; i++) {
      const minute = 15 + i * 25 + (seed % 10);
      const players = getDefaultPlayers(match.home);
      const scorer = players.find((p) => p.position === 'FW') || players[7];
      events.push({
        id: `evt-${match.home}-${match.away}-${++eventId}`,
        type: MatchEventType.GOAL,
        minute: Math.min(minute, 90),
        player: scorer.name,
        teamId: match.home,
      });
    }
  }
  if (awayGoals > 0) {
    for (let i = 0; i < awayGoals; i++) {
      const minute = 30 + i * 20 + ((seed * 3) % 15);
      const players = getDefaultPlayers(match.away);
      const scorer = players.find((p) => p.position === 'FW') || players[7];
      events.push({
        id: `evt-${match.home}-${match.away}-${++eventId}`,
        type: MatchEventType.GOAL,
        minute: Math.min(minute, 90),
        player: scorer.name,
        teamId: match.away,
      });
    }
  }

  // Add a yellow card or two
  if (homeGoals + awayGoals > 1 || seed > 5) {
    const p = getDefaultPlayers(match.home);
    events.push({
      id: `evt-${match.home}-${match.away}-${++eventId}`,
      type: MatchEventType.YELLOW_CARD,
      minute: 40 + seed * 4,
      player: p[5].name,
      teamId: match.home,
    });
  }

  events.sort((a, b) => a.minute - b.minute);

  return {
    score: { home: homeGoals, away: awayGoals },
    htScore: { home: htHome, away: htAway },
    events,
  };
}

function generateStats(match: typeof groupMatches[number]): MatchStatistics {
  const seed = (match.home.charCodeAt(0) + match.away.charCodeAt(0)) % 10;
  return {
    possession: { home: 45 + seed * 2, away: 55 - seed * 2 },
    shots: { home: 10 + seed, away: 8 + (10 - seed) },
    shotsOnTarget: { home: 4 + Math.floor(seed / 2), away: 3 + Math.floor((10 - seed) / 2) },
    corners: { home: 4 + (seed % 4), away: 3 + ((10 - seed) % 4) },
    fouls: { home: 10 + (seed % 5), away: 8 + ((10 - seed) % 5) },
    yellowCards: { home: seed % 3, away: (seed * 2) % 3 },
    redCards: { home: seed % 7 === 0 ? 1 : 0, away: seed % 11 === 0 ? 1 : 0 },
    offsides: { home: 1 + (seed % 3), away: 1 + ((seed * 2) % 3) },
    passes: { home: 400 + seed * 30, away: 350 + (10 - seed) * 30 },
    passAccuracy: { home: 78 + seed, away: 76 + (10 - seed) },
  };
}

function generateH2H(homeTeamId: string, awayTeamId: string): HeadToHeadRecord {
  const recent: MatchSummary[] = [
    { id: 'h2h-1', date: '2024-03-26', competition: '国际友谊赛', homeTeam: mockTeams.find(t=>t.id===homeTeamId)?.shortName||'', awayTeam: mockTeams.find(t=>t.id===awayTeamId)?.shortName||'', score: { home: 2, away: 1 } },
    { id: 'h2h-2', date: '2022-11-30', competition: '世界杯 2022', homeTeam: mockTeams.find(t=>t.id===homeTeamId)?.shortName||'', awayTeam: mockTeams.find(t=>t.id===awayTeamId)?.shortName||'', score: { home: 1, away: 1 } },
    { id: 'h2h-3', date: '2021-06-15', competition: '国际友谊赛', homeTeam: mockTeams.find(t=>t.id===homeTeamId)?.shortName||'', awayTeam: mockTeams.find(t=>t.id===awayTeamId)?.shortName||'', score: { home: 0, away: 2 } },
    { id: 'h2h-4', date: '2019-10-10', competition: '国际友谊赛', homeTeam: mockTeams.find(t=>t.id===homeTeamId)?.shortName||'', awayTeam: mockTeams.find(t=>t.id===awayTeamId)?.shortName||'', score: { home: 2, away: 0 } },
    { id: 'h2h-5', date: '2018-06-22', competition: '世界杯 2018', homeTeam: mockTeams.find(t=>t.id===homeTeamId)?.shortName||'', awayTeam: mockTeams.find(t=>t.id===awayTeamId)?.shortName||'', score: { home: 1, away: 2 } },
  ];

  let homeWins = 0, awayWins = 0, draws = 0;
  recent.forEach((m) => {
    if (m.score.home! > m.score.away!) homeWins++;
    else if (m.score.home! < m.score.away!) awayWins++;
    else draws++;
  });

  return { totalMatches: 5, homeWins, awayWins, draws, recentMatches: recent };
}

function generateLineup(teamId: string, isHome: boolean): Lineup {
  const allPlayers = getDefaultPlayers(teamId);
  const startingXI = allPlayers.slice(0, 11);
  const substitutes = allPlayers.slice(11);
  return {
    teamId,
    formation: isHome ? '4-3-3' : '4-4-2',
    startingXI,
    substitutes,
    coach: mockTeams.find((t) => t.id === teamId)?.shortName + ' 主教练',
  };
}

export function generateAllMatches(): Match[] {
  const now = new Date();
  const nowISO = now.toISOString();

  return groupMatches.map((m) => {
    const matchDate = new Date(m.date);
    const diffMs = now.getTime() - matchDate.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    let status: MatchStatus;
    let minute: number | undefined;

    if (diffHours < 0) {
      status = MatchStatus.SCHEDULED;
    } else if (diffHours < 1.75) {
      // Match in progress (2 hours duration max)
      if (diffHours < 0.75) {
        status = MatchStatus.FIRST_HALF;
        minute = Math.floor(diffHours * 60) + 1;
      } else if (diffHours < 0.9) {
        status = MatchStatus.HALFTIME;
        minute = 45;
      } else if (diffHours < 1.5) {
        status = MatchStatus.SECOND_HALF;
        minute = 45 + Math.floor((diffHours - 0.9) * 60);
      } else {
        // Nearly finished
        status = MatchStatus.SECOND_HALF;
        minute = 80 + Math.floor(Math.random() * 10);
      }
    } else {
      status = MatchStatus.FINISHED;
    }

    const { score, htScore, events } = generateScore(m, status);
    const stats = generateStats(m);
    const h2h = generateH2H(m.home, m.away);
    const homeLineup = generateLineup(m.home, true);
    const awayLineup = generateLineup(m.away, false);

    const winnerId =
      (score.home ?? 0) > (score.away ?? 0) ? m.home
      : (score.away ?? 0) > (score.home ?? 0) ? m.away
      : null;

    return {
      id: `${m.home}-${m.away}-${m.date.slice(0, 10)}`,
      competition: wcCompetition,
      stage: m.stage,
      homeTeam: mockTeams.find((t) => t.id === m.home)!,
      awayTeam: mockTeams.find((t) => t.id === m.away)!,
      score,
      status,
      kickoffTime: m.date,
      minute,
      venue: m.venue,
      city: m.city,
      attendance: 50000 + Math.floor(Math.random() * 40000),
      referee: '裁判员',
      events: status !== MatchStatus.SCHEDULED ? events : [],
      statistics: stats,
      homeLineup,
      awayLineup,
      headToHead: h2h,
      winnerId,
      halfTimeScore: htScore,
      fullTimeScore: null,
      penaltyScore: null,
    };
  });
}

// Generate a few EPL matches for variety
function generateEplMatches(): Match[] {
  const eplTeams = [
    { id: 'epl-mci', name: '曼城', shortName: 'MCI', logo: '', fifaRanking: 0, group: '', country: 'England' },
    { id: 'epl-ars', name: '阿森纳', shortName: 'ARS', logo: '', fifaRanking: 0, group: '', country: 'England' },
    { id: 'epl-liv', name: '利物浦', shortName: 'LIV', logo: '', fifaRanking: 0, group: '', country: 'England' },
    { id: 'epl-mun', name: '曼联', shortName: 'MUN', logo: '', fifaRanking: 0, group: '', country: 'England' },
  ];

  const fixtures = [
    { home: 'epl-mci', away: 'epl-ars', date: '2026-05-24T15:00:00Z', venue: 'Etihad Stadium', city: 'Manchester' },
    { home: 'epl-mun', away: 'epl-liv', date: '2026-05-24T17:30:00Z', venue: 'Old Trafford', city: 'Manchester' },
  ];

  return fixtures.map((f) => {
    const hTeam = eplTeams.find((t) => t.id === f.home)!;
    const aTeam = eplTeams.find((t) => t.id === f.away)!;
    return {
      id: `epl-${f.home}-${f.away}`,
      competition: eplCompetition,
      stage: '第38轮',
      homeTeam: hTeam,
      awayTeam: aTeam,
      score: { home: null, away: null },
      status: MatchStatus.SCHEDULED,
      kickoffTime: f.date,
      venue: f.venue,
      city: f.city,
      attendance: 55000,
      events: [],
      statistics: generateStats({ home: 'epl-mci', away: 'epl-ars', stage: 'EPL', date: f.date, venue: f.venue, city: f.city }),
      homeLineup: null,
      awayLineup: null,
      headToHead: null,
      winnerId: null,
      halfTimeScore: null,
      fullTimeScore: null,
      penaltyScore: null,
    };
  });
}

let allMatchesCache: Match[] | null = null;

export function getAllMatches(): Match[] {
  if (!allMatchesCache) {
    allMatchesCache = [...generateAllMatches(), ...generateEplMatches()];
  }
  return allMatchesCache;
}

export function getMatchById(id: string): Match | undefined {
  return getAllMatches().find((m) => m.id === id);
}

export function getLiveMatches(): Match[] {
  return getAllMatches().filter(
    (m) =>
      m.status === MatchStatus.FIRST_HALF ||
      m.status === MatchStatus.SECOND_HALF ||
      m.status === MatchStatus.HALFTIME ||
      m.status === MatchStatus.EXTRA_TIME,
  );
}

export function filterMatches(params: {
  date?: string;
  competitionId?: string;
  status?: string;
}): Match[] {
  let matches = getAllMatches();

  if (params.date) {
    const targetDate = params.date.split('T')[0];
    matches = matches.filter((m) => m.kickoffTime.startsWith(targetDate));
  }

  if (params.competitionId) {
    matches = matches.filter((m) => m.competition.id === params.competitionId);
  }

  if (params.status && params.status !== 'ALL') {
    if (params.status === 'LIVE') {
      matches = matches.filter(
        (m) =>
          m.status === MatchStatus.FIRST_HALF ||
          m.status === MatchStatus.SECOND_HALF ||
          m.status === MatchStatus.HALFTIME ||
          m.status === MatchStatus.EXTRA_TIME ||
          m.status === MatchStatus.PENALTIES,
      );
    } else if (params.status === 'FINISHED') {
      matches = matches.filter(
        (m) =>
          m.status === MatchStatus.FINISHED ||
          m.status === MatchStatus.EXTRA_TIME_FINISHED ||
          m.status === MatchStatus.PENALTIES_FINISHED,
      );
    } else if (params.status === 'SCHEDULED') {
      matches = matches.filter((m) => m.status === MatchStatus.SCHEDULED);
    }
  }

  return matches;
}

export function searchMatches(query: string): Match[] {
  const q = query.toLowerCase();
  return getAllMatches().filter(
    (m) =>
      m.homeTeam.name.toLowerCase().includes(q) ||
      m.awayTeam.name.toLowerCase().includes(q) ||
      m.homeTeam.shortName.toLowerCase().includes(q) ||
      m.awayTeam.shortName.toLowerCase().includes(q) ||
      m.competition.name.toLowerCase().includes(q) ||
      m.stage.toLowerCase().includes(q),
  );
}

// Simulate live score updates
export function simulateLiveTick(): void {
  const liveMatches = getLiveMatches();
  liveMatches.forEach((m) => {
    if (m.minute !== undefined && m.minute < 90) {
      m.minute += 1;
      // 5% chance of a goal each minute tick
      if (Math.random() < 0.05) {
        const isHome = Math.random() > 0.4;
        if (isHome) {
          m.score.home = (m.score.home ?? 0) + 1;
        } else {
          m.score.away = (m.score.away ?? 0) + 1;
        }
        const players = getDefaultPlayers(isHome ? m.homeTeam.id : m.awayTeam.id);
        const scorer = players.find((p) => p.position === 'FW') || players[7];
        m.events.push({
          id: `evt-live-${Date.now()}`,
          type: MatchEventType.GOAL,
          minute: m.minute,
          player: scorer.name,
          teamId: isHome ? m.homeTeam.id : m.awayTeam.id,
        });
      }
    }
  });
}

export { delay };
