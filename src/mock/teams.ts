import type { Team, Player } from '@/types/match';

export const mockTeams: Team[] = [
  { id: 'arg', name: '阿根廷', shortName: 'ARG', logo: '', fifaRanking: 1, group: 'A', country: 'Argentina' },
  { id: 'bra', name: '巴西', shortName: 'BRA', logo: '', fifaRanking: 3, group: 'B', country: 'Brazil' },
  { id: 'fra', name: '法国', shortName: 'FRA', logo: '', fifaRanking: 2, group: 'C', country: 'France' },
  { id: 'eng', name: '英格兰', shortName: 'ENG', logo: '', fifaRanking: 4, group: 'D', country: 'England' },
  { id: 'esp', name: '西班牙', shortName: 'ESP', logo: '', fifaRanking: 5, group: 'E', country: 'Spain' },
  { id: 'ger', name: '德国', shortName: 'GER', logo: '', fifaRanking: 6, group: 'F', country: 'Germany' },
  { id: 'por', name: '葡萄牙', shortName: 'POR', logo: '', fifaRanking: 7, group: 'G', country: 'Portugal' },
  { id: 'ned', name: '荷兰', shortName: 'NED', logo: '', fifaRanking: 8, group: 'H', country: 'Netherlands' },
  { id: 'ita', name: '意大利', shortName: 'ITA', logo: '', fifaRanking: 9, group: 'A', country: 'Italy' },
  { id: 'cro', name: '克罗地亚', shortName: 'CRO', logo: '', fifaRanking: 10, group: 'B', country: 'Croatia' },
  { id: 'uru', name: '乌拉圭', shortName: 'URU', logo: '', fifaRanking: 11, group: 'C', country: 'Uruguay' },
  { id: 'mar', name: '摩洛哥', shortName: 'MAR', logo: '', fifaRanking: 12, group: 'D', country: 'Morocco' },
  { id: 'bel', name: '比利时', shortName: 'BEL', logo: '', fifaRanking: 13, group: 'E', country: 'Belgium' },
  { id: 'mex', name: '墨西哥', shortName: 'MEX', logo: '', fifaRanking: 14, group: 'F', country: 'Mexico' },
  { id: 'jpn', name: '日本', shortName: 'JPN', logo: '', fifaRanking: 15, group: 'G', country: 'Japan' },
  { id: 'kor', name: '韩国', shortName: 'KOR', logo: '', fifaRanking: 16, group: 'H', country: 'South Korea' },
  { id: 'sen', name: '塞内加尔', shortName: 'SEN', logo: '', fifaRanking: 17, group: 'A', country: 'Senegal' },
  { id: 'den', name: '丹麦', shortName: 'DEN', logo: '', fifaRanking: 18, group: 'B', country: 'Denmark' },
  { id: 'col', name: '哥伦比亚', shortName: 'COL', logo: '', fifaRanking: 19, group: 'C', country: 'Colombia' },
  { id: 'sui', name: '瑞士', shortName: 'SUI', logo: '', fifaRanking: 20, group: 'D', country: 'Switzerland' },
  { id: 'usa', name: '美国', shortName: 'USA', logo: '', fifaRanking: 21, group: 'E', country: 'United States' },
  { id: 'can', name: '加拿大', shortName: 'CAN', logo: '', fifaRanking: 22, group: 'F', country: 'Canada' },
  { id: 'srb', name: '塞尔维亚', shortName: 'SRB', logo: '', fifaRanking: 23, group: 'G', country: 'Serbia' },
  { id: 'gha', name: '加纳', shortName: 'GHA', logo: '', fifaRanking: 24, group: 'H', country: 'Ghana' },
  { id: 'cmr', name: '喀麦隆', shortName: 'CMR', logo: '', fifaRanking: 25, group: 'A', country: 'Cameroon' },
  { id: 'aus', name: '澳大利亚', shortName: 'AUS', logo: '', fifaRanking: 26, group: 'B', country: 'Australia' },
  { id: 'irn', name: '伊朗', shortName: 'IRN', logo: '', fifaRanking: 27, group: 'C', country: 'Iran' },
  { id: 'pol', name: '波兰', shortName: 'POL', logo: '', fifaRanking: 28, group: 'D', country: 'Poland' },
  { id: 'ukr', name: '乌克兰', shortName: 'UKR', logo: '', fifaRanking: 29, group: 'E', country: 'Ukraine' },
  { id: 'egy', name: '埃及', shortName: 'EGY', logo: '', fifaRanking: 30, group: 'F', country: 'Egypt' },
  { id: 'qat', name: '卡塔尔', shortName: 'QAT', logo: '', fifaRanking: 31, group: 'G', country: 'Qatar' },
  { id: 'chi', name: '智利', shortName: 'CHI', logo: '', fifaRanking: 32, group: 'H', country: 'Chile' },
];

export const mockPlayers: Record<string, Player[]> = {
  arg: [
    { id: 'arg-1', name: '梅西 (Messi)', number: 10, position: 'FW' },
    { id: 'arg-2', name: '迪马利亚 (Di María)', number: 11, position: 'FW' },
    { id: 'arg-3', name: '恩佐·费尔南德斯 (Enzo Fernández)', number: 8, position: 'MF' },
    { id: 'arg-4', name: '奥塔门迪 (Otamendi)', number: 19, position: 'DF' },
    { id: 'arg-5', name: '马丁内斯 (E. Martínez)', number: 23, position: 'GK' },
    { id: 'arg-6', name: '德保罗 (De Paul)', number: 7, position: 'MF' },
    { id: 'arg-7', name: '阿尔瓦雷斯 (Álvarez)', number: 9, position: 'FW' },
    { id: 'arg-8', name: '罗梅罗 (C. Romero)', number: 13, position: 'DF' },
    { id: 'arg-9', name: '塔利亚菲科 (Tagliafico)', number: 3, position: 'DF' },
    { id: 'arg-10', name: '莫利纳 (Molina)', number: 2, position: 'DF' },
    { id: 'arg-11', name: '麦卡利斯特 (Mac Allister)', number: 20, position: 'MF' },
  ],
  bra: [
    { id: 'bra-1', name: '维尼修斯 (Vinícius Jr.)', number: 7, position: 'FW' },
    { id: 'bra-2', name: '罗德里戈 (Rodrygo)', number: 10, position: 'FW' },
    { id: 'bra-3', name: '恩德里克 (Endrick)', number: 9, position: 'FW' },
    { id: 'bra-4', name: '吉马良斯 (Bruno Guimarães)', number: 8, position: 'MF' },
    { id: 'bra-5', name: '阿利松 (Alisson)', number: 1, position: 'GK' },
    { id: 'bra-6', name: '马尔基尼奥斯 (Marquinhos)', number: 4, position: 'DF' },
    { id: 'bra-7', name: '米利唐 (Militão)', number: 3, position: 'DF' },
    { id: 'bra-8', name: '帕奎塔 (Paquetá)', number: 6, position: 'MF' },
  ],
  fra: [
    { id: 'fra-1', name: '姆巴佩 (Mbappé)', number: 10, position: 'FW' },
    { id: 'fra-2', name: '登贝莱 (Dembélé)', number: 7, position: 'FW' },
    { id: 'fra-3', name: '格列兹曼 (Griezmann)', number: 8, position: 'MF' },
    { id: 'fra-4', name: '楚阿梅尼 (Tchouaméni)', number: 6, position: 'MF' },
    { id: 'fra-5', name: '迈尼昂 (Maignan)', number: 1, position: 'GK' },
    { id: 'fra-6', name: '孔德 (Koundé)', number: 5, position: 'DF' },
    { id: 'fra-7', name: '特奥 (T. Hernández)', number: 22, position: 'DF' },
    { id: 'fra-8', name: '萨利巴 (Saliba)', number: 4, position: 'DF' },
  ],
  eng: [
    { id: 'eng-1', name: '凯恩 (Kane)', number: 9, position: 'FW' },
    { id: 'eng-2', name: '贝林厄姆 (Bellingham)', number: 10, position: 'MF' },
    { id: 'eng-3', name: '萨卡 (Saka)', number: 7, position: 'FW' },
    { id: 'eng-4', name: '福登 (Foden)', number: 11, position: 'FW' },
    { id: 'eng-5', name: '皮克福德 (Pickford)', number: 1, position: 'GK' },
    { id: 'eng-6', name: '斯通斯 (Stones)', number: 5, position: 'DF' },
    { id: 'eng-7', name: '沃克 (Walker)', number: 2, position: 'DF' },
    { id: 'eng-8', name: '赖斯 (Rice)', number: 4, position: 'MF' },
  ],
  ger: [
    { id: 'ger-1', name: '穆西亚拉 (Musiala)', number: 10, position: 'MF' },
    { id: 'ger-2', name: '维尔茨 (Wirtz)', number: 7, position: 'MF' },
    { id: 'ger-3', name: '哈弗茨 (Havertz)', number: 9, position: 'FW' },
    { id: 'ger-4', name: '基米希 (Kimmich)', number: 6, position: 'MF' },
    { id: 'ger-5', name: '特尔施特根 (Ter Stegen)', number: 1, position: 'GK' },
    { id: 'ger-6', name: '吕迪格 (Rüdiger)', number: 2, position: 'DF' },
    { id: 'ger-7', name: '施洛特贝克 (Schlotterbeck)', number: 4, position: 'DF' },
    { id: 'ger-8', name: '格纳布里 (Gnabry)', number: 19, position: 'FW' },
  ],
  esp: [
    { id: 'esp-1', name: '拉明·亚马尔 (Lamine Yamal)', number: 19, position: 'FW' },
    { id: 'esp-2', name: '佩德里 (Pedri)', number: 8, position: 'MF' },
    { id: 'esp-3', name: '罗德里 (Rodri)', number: 16, position: 'MF' },
    { id: 'esp-4', name: '莫拉塔 (Morata)', number: 7, position: 'FW' },
    { id: 'esp-5', name: '乌奈·西蒙 (Unai Simón)', number: 23, position: 'GK' },
    { id: 'esp-6', name: '库巴西 (Cubarsí)', number: 4, position: 'DF' },
    { id: 'esp-7', name: '卡瓦哈尔 (Carvajal)', number: 2, position: 'DF' },
    { id: 'esp-8', name: '加维 (Gavi)', number: 9, position: 'MF' },
  ],
};

// Default players for teams not in detailed list
export function getDefaultPlayers(teamId: string): Player[] {
  if (mockPlayers[teamId]) return mockPlayers[teamId];
  const team = mockTeams.find((t) => t.id === teamId);
  if (!team) return [];
  return [
    { id: `${teamId}-1`, name: `${team.shortName} 1号`, number: 1, position: 'GK' },
    { id: `${teamId}-2`, name: `${team.shortName} 2号`, number: 2, position: 'DF' },
    { id: `${teamId}-3`, name: `${team.shortName} 3号`, number: 3, position: 'DF' },
    { id: `${teamId}-4`, name: `${team.shortName} 4号`, number: 4, position: 'DF' },
    { id: `${teamId}-5`, name: `${team.shortName} 5号`, number: 5, position: 'DF' },
    { id: `${teamId}-6`, name: `${team.shortName} 6号`, number: 6, position: 'MF' },
    { id: `${teamId}-7`, name: `${team.shortName} 7号`, number: 7, position: 'FW' },
    { id: `${teamId}-8`, name: `${team.shortName} 8号`, number: 8, position: 'MF' },
    { id: `${teamId}-9`, name: `${team.shortName} 9号`, number: 9, position: 'FW' },
    { id: `${teamId}-10`, name: `${team.shortName} 10号`, number: 10, position: 'MF' },
    { id: `${teamId}-11`, name: `${team.shortName} 11号`, number: 11, position: 'FW' },
  ];
}

export function getTeamName(id: string): string {
  return mockTeams.find((t) => t.id === id)?.name || id;
}

export function getTeamShortName(id: string): string {
  return mockTeams.find((t) => t.id === id)?.shortName || id;
}

export function searchTeams(query: string): import('@/types/match').Team[] {
  const q = query.toLowerCase();
  return mockTeams.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.shortName.toLowerCase().includes(q) ||
      t.country.toLowerCase().includes(q),
  );
}
