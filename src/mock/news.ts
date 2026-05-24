import type { NewsArticle, NewsCategory, Author } from '@/types/news';

const authors: Author[] = [
  { id: 'auth-1', name: '足球报记者', avatar: '' },
  { id: 'auth-2', name: '赛事分析师', avatar: '' },
  { id: 'auth-3', name: '前线特派员', avatar: '' },
  { id: 'auth-4', name: '数据观察员', avatar: '' },
];

const mockArticles: NewsArticle[] = [
  {
    id: 'news-1',
    title: '世界杯揭幕战：阿根廷3-1轻取塞内加尔，梅西梅开二度',
    summary: '2026世界杯A组首轮，卫冕冠军阿根廷凭借梅西的两粒进球和阿尔瓦雷斯的破门，以3-1击败塞内加尔，取得开门红。',
    content: `<p>2026年世界杯A组首轮比赛在新泽西大都会人寿体育场打响，卫冕冠军阿根廷队以3-1击败塞内加尔队，取得小组赛开门红。</p>
<p>比赛第23分钟，梅西接到德保罗的精准直塞，禁区内冷静推射远角得手，阿根廷1-0领先。第38分钟，塞内加尔凭借一次快速反击由萨尔扳平比分。</p>
<p>下半场易边再战，第56分钟，梅西在禁区前沿主罚任意球直接破门，完成梅开二度。第72分钟，替补登场的阿尔瓦雷斯门前抢点破门，将比分锁定为3-1。</p>
<p>阿根廷队全场控球率达到62%，射门14次，其中7次射正，展现了强大的进攻火力。塞内加尔虽败犹荣，在防守端表现出色。</p>`,
    coverImage: '',
    author: authors[0],
    category: 'MATCH_REPORT',
    tags: ['世界杯', '阿根廷', '梅西', '揭幕战'],
    relatedMatchId: 'arg-sen-2026-05-20',
    readCount: 125680,
    commentCount: 3892,
    publishedAt: '2026-05-21T02:30:00Z',
    updatedAt: '2026-05-21T03:00:00Z',
  },
  {
    id: 'news-2',
    title: '巴西队首战告捷！维尼修斯传射建功，2-0完胜丹麦',
    summary: '五星巴西在B组首轮展现出强大实力，维尼修斯一传一射帮助球队2-0击败丹麦队。',
    content: `<p>巴西队在洛杉矶SoFi体育场迎来了2026世界杯B组首战，面对实力不俗的丹麦队，桑巴军团展现了令人信服的统治力。</p>
<p>第18分钟，维尼修斯左路突破后送出精准传中，罗德里戈头球破门，巴西1-0领先。下半场第67分钟，维尼修斯内切后右脚兜射远角，皮球直挂死角，将比分扩大为2-0。</p>
<p>巴西队全场控球率58%，射门18次，丹麦门将舒梅切尔做出了6次精彩扑救，否则比分差距可能更大。</p>`,
    coverImage: '',
    author: authors[0],
    category: 'MATCH_REPORT',
    tags: ['世界杯', '巴西', '维尼修斯'],
    relatedMatchId: 'bra-den-2026-05-21',
    readCount: 98450,
    commentCount: 2650,
    publishedAt: '2026-05-22T01:30:00Z',
    updatedAt: '2026-05-22T02:00:00Z',
  },
  {
    id: 'news-3',
    title: '重磅！姆巴佩确认世界杯后加盟皇马，转会费创纪录',
    summary: '法国前锋姆巴佩已与皇家马德里达成协议，将在世界杯结束后正式转会，转会费高达2.5亿欧元。',
    content: `<p>据多方消息确认，法国超级巨星基利安·姆巴佩已经与皇家马德里俱乐部达成个人条款，将在2026年世界杯结束后正式加盟银河战舰。</p>
<p>这笔转会的总价值预计达到2.5亿欧元，将打破内马尔在2017年创下的2.22亿欧元转会费纪录。姆巴佩将与维尼修斯、罗德里戈组成令人生畏的攻击三叉戟。</p>
<p>姆巴佩本人表示，当前专注于世界杯赛事，转会事宜将在赛事结束后公布。法国队主帅德尚对此表示理解，称姆巴佩的职业态度无可挑剔。</p>`,
    coverImage: '',
    author: authors[1],
    category: 'TRANSFER',
    tags: ['转会', '姆巴佩', '皇马', '法甲'],
    readCount: 256780,
    commentCount: 7890,
    publishedAt: '2026-05-23T08:00:00Z',
    updatedAt: '2026-05-23T09:30:00Z',
  },
  {
    id: 'news-4',
    title: '德国队遭遇伤病打击，穆西亚拉训练中受伤出战成疑',
    summary: '德国队核心球员穆西亚拉在训练中脚踝扭伤，能否出战F组首轮对阵埃及的比赛仍是未知数。',
    content: `<p>德国队主帅纳格尔斯曼确认，球队核心贾马尔·穆西亚拉在周二的训练中脚踝扭伤，目前仍在接受治疗和评估。</p>
<p>队医表示穆西亚拉的伤情并不严重，但需要观察未来48小时的恢复情况。如果穆西亚拉无法出战，维尔茨将承担更多进攻组织重任。</p>
<p>德国队将在F组首轮迎战拥有萨拉赫的埃及队，这场比赛对于小组出线至关重要。</p>`,
    coverImage: '',
    author: authors[2],
    category: 'INJURY',
    tags: ['伤病', '德国', '穆西亚拉'],
    readCount: 87430,
    commentCount: 2100,
    publishedAt: '2026-05-23T14:00:00Z',
    updatedAt: '2026-05-23T16:00:00Z',
  },
  {
    id: 'news-5',
    title: '战术分析：英格兰队三后卫体系能否在世界杯走得更远？',
    summary: '索斯盖特坚持的三后卫体系在热身赛中表现不俗，但面对强队时防守端的漏洞依然存在。',
    content: `<p>英格兰队主帅索斯盖特在2026世界杯前夕确认将继续使用3-4-3阵型，这一战术体系在过去两届大赛中帮助三狮军团取得了不错的成绩。</p>
<p>然而，战术分析师指出，英格兰队在三后卫体系下边翼卫的回防速度是最大隐患。在面对法国、巴西等拥有快速边锋的球队时，这一弱点可能被放大。</p>
<p>贝林厄姆在10号位的表现将是英格兰队进攻的关键。本赛季他在皇马的表现证明了自己是世界级的中场球员。</p>`,
    coverImage: '',
    author: authors[1],
    category: 'TACTICS',
    tags: ['战术', '英格兰', '索斯盖特', '三后卫'],
    readCount: 56340,
    commentCount: 1856,
    publishedAt: '2026-05-24T02:00:00Z',
    updatedAt: '2026-05-24T04:00:00Z',
  },
  {
    id: 'news-6',
    title: '亚马尔专访：16岁的我准备好了在世界杯大放异彩',
    summary: '西班牙16岁天才少年拉明·亚马尔接受专访，畅谈首次世界杯之旅的期待与信心。',
    content: `<p>在世界杯开赛前夕，西班牙队最年轻的球员拉明·亚马尔接受了本报独家专访。这位16岁的巴萨天才表示，虽然年纪小，但已经做好了在世界杯舞台上证明自己的准备。</p>
<p>"我从小就梦想参加世界杯。当我穿上西班牙国家队的球衣，我会全力以赴。年龄只是一个数字。"亚马尔自信地说道。</p>
<p>西班牙队主帅德拉富恩特对亚马尔赞不绝口，称他是"上帝赐予西班牙足球的礼物"。在E组中，西班牙将先后对阵美国、比利时和乌克兰。</p>`,
    coverImage: '',
    author: authors[3],
    category: 'INTERVIEW',
    tags: ['专访', '西班牙', '亚马尔', '天才少年'],
    readCount: 98760,
    commentCount: 3245,
    publishedAt: '2026-05-24T06:00:00Z',
    updatedAt: '2026-05-24T06:00:00Z',
  },
  {
    id: 'news-7',
    title: '世界杯观赛指南：今日焦点战——西班牙vs美国',
    summary: 'E组首轮焦点战即将在墨西哥城阿兹台克体育场打响，西班牙对阵东道主之一的美国队。',
    content: `<p>今晚18:00，2026世界杯E组首轮焦点战将在传奇的阿兹台克体育场举行，由西班牙队对阵东道主之一的美国队。</p>
<p>西班牙队拥有亚马尔、佩德里、罗德里等世界级球星，被认为是本届世界杯的夺冠热门之一。而美国队作为东道主，拥有主场之利，阵中普利西奇、麦肯尼等球员实力不俗。</p>
<p>历史交锋方面，两队此前交手5次，西班牙3胜1平1负占据优势。最近一次交手是2024年的友谊赛，西班牙2-0取胜。</p>
<p>预计首发阵容方面，西班牙将排出4-3-3阵型，美国队则可能使用4-4-2防守反击战术。</p>`,
    coverImage: '',
    author: authors[0],
    category: 'FEATURE',
    tags: ['世界杯', '西班牙', '美国', '前瞻'],
    readCount: 76520,
    commentCount: 2890,
    publishedAt: '2026-05-24T10:00:00Z',
    updatedAt: '2026-05-24T10:30:00Z',
  },
  {
    id: 'news-8',
    title: '快讯：国际足联确认2026世界杯使用半自动越位系统',
    summary: 'FIFA官方宣布，2026世界杯全部比赛将使用升级版半自动越位识别系统，判罚速度提升40%。',
    content: `<p>国际足联在赛前发布会上正式确认，2026年世界杯全部104场比赛将使用升级版的半自动越位识别系统。</p>
<p>新系统在2022卡塔尔世界杯版本基础上进行了全面升级：传感器采样频率从500Hz提升到1000Hz，AI判定时间从25秒缩短到15秒，准确率从99.2%提升到99.7%。</p>
<p>FIFA裁判委员会主席科里纳表示，新系统将在每座球场配备12个专用追踪摄像头，实时追踪球员身体29个数据点。</p>`,
    coverImage: '',
    author: authors[2],
    category: 'BREAKING',
    tags: ['FIFA', '越位系统', '科技', '裁判'],
    readCount: 45670,
    commentCount: 1230,
    publishedAt: '2026-05-24T12:00:00Z',
    updatedAt: '2026-05-24T12:15:00Z',
  },
  {
    id: 'news-9',
    title: '意大利2-0喀麦隆战报：蓝衣军团稳健启航',
    summary: 'A组首轮，意大利凭借巴雷拉和基耶萨的进球，2-0击败喀麦隆，展现了强大的整体实力。',
    content: `<p>意大利队在世界杯A组首轮以2-0战胜喀麦隆队，以稳健的表现开启了本届世界杯之旅。</p>
<p>第34分钟，中场核心巴雷拉在禁区外一脚远射直挂死角，为意大利首开纪录。下半场第58分钟，基耶萨接因西涅传球后小角度破门，锁定胜局。</p>
<p>意大利队展现了典型的意式防守，全场比赛只让喀麦隆队完成了3次射门。门将多纳鲁马几乎没有受到太多考验。</p>`,
    coverImage: '',
    author: authors[0],
    category: 'MATCH_REPORT',
    tags: ['世界杯', '意大利', '战报'],
    relatedMatchId: 'ita-cmr-2026-05-20',
    readCount: 67450,
    commentCount: 1890,
    publishedAt: '2026-05-22T04:30:00Z',
    updatedAt: '2026-05-22T05:00:00Z',
  },
  {
    id: 'news-10',
    title: '法国队首战展望：高卢雄鸡剑指三连胜',
    summary: 'C组的法国队被普遍看好能够以三战全胜的成绩晋级淘汰赛，首战对阵哥伦比亚备受关注。',
    content: `<p>作为2022世界杯亚军，法国队在本届赛事中被视为夺冠最大热门之一。拥有姆巴佩、登贝莱、格列兹曼等超级球星的法国队，在攻击线上堪称豪华。</p>
<p>C组的对手哥伦比亚、乌拉圭和伊朗都具备一定实力，但法国队的整体阵容深度令其他球队望尘莫及。德尚的球队在最近10场国际比赛中取得8胜2平的不败战绩。</p>
<p>法国队将在今晚的比赛中迎战哥伦比亚队，这将是检验高卢雄鸡状态的第一块试金石。</p>`,
    coverImage: '',
    author: authors[1],
    category: 'FEATURE',
    tags: ['世界杯', '法国', '姆巴佩', '前瞻'],
    readCount: 54320,
    commentCount: 1560,
    publishedAt: '2026-05-22T08:00:00Z',
    updatedAt: '2026-05-22T08:00:00Z',
  },
  {
    id: 'news-11',
    title: '梅西：这不一定是我的最后一届世界杯',
    summary: '38岁的阿根廷球王在赛前发布会上表示，只要身体允许，不排除参加2030世界杯的可能性。',
    content: `<p>阿根廷队长梅西在赛前新闻发布会上被问及这是否是他的最后一届世界杯时，给出了令球迷惊喜的回答。</p>
<p>"我一直说享受当下，不去想太多未来的事。如果到了2030年我的身体状态还允许，为什么不呢？"梅西微笑着回答。</p>
<p>如果梅西参加2030世界杯，届时他将年满42岁。2030世界杯将由阿根廷、乌拉圭和巴拉圭联合举办，对于梅西来说具有特殊意义。</p>`,
    coverImage: '',
    author: authors[3],
    category: 'INTERVIEW',
    tags: ['梅西', '阿根廷', '2030世界杯'],
    readCount: 189560,
    commentCount: 6780,
    publishedAt: '2026-05-21T10:00:00Z',
    updatedAt: '2026-05-21T11:00:00Z',
  },
  {
    id: 'news-12',
    title: '世界杯各小组出线形势预测：死亡之组花落谁家？',
    summary: '随着世界杯小组赛首轮过半，各小组出线形势逐渐明朗，B组和E组竞争最为激烈。',
    content: `<p>2026世界杯小组赛已经进行了首轮的部分比赛，各小组出线形势初现端倪。</p>
<p><strong>A组：</strong>阿根廷和意大利首轮双双取胜，两队实力明显高出塞内加尔和喀麦隆一筹，携手出线可能性极大。</p>
<p><strong>B组：</strong>巴西虽然首战告捷，但克罗地亚、丹麦实力不俗，该组第二名的争夺将非常激烈。</p>
<p><strong>E组：</strong>西班牙、比利时、美国三强争霸，是名副其实的"死亡之组"，乌克兰也具备搅局能力。</p>`,
    coverImage: '',
    author: authors[1],
    category: 'FEATURE',
    tags: ['世界杯', '小组赛', '出线形势', '分析'],
    readCount: 123450,
    commentCount: 4560,
    publishedAt: '2026-05-23T16:00:00Z',
    updatedAt: '2026-05-23T18:00:00Z',
  },
  {
    id: 'news-13',
    title: '东道主美国队主帅：我们不是来凑数的',
    summary: '美国队主帅贝尔哈特在赛前发布会上信心满满，表示东道主有能力在E组制造惊喜。',
    content: `<p>美国队将在今晚迎战西班牙，这是E组首轮的焦点之战。美国队主帅贝尔哈特在赛前发布会上表现得信心十足。</p>
<p>"我们尊重西班牙，他们是世界顶级球队。但这里是我们的主场，数万名美国球迷会给我们力量。2014年世界杯上没人看好我们，但我们从死亡之组出线了。"</p>
<p>美国队拥有普利西奇、麦肯尼、雷纳等在五大联赛效力的球员，整体实力不容小觑。</p>`,
    coverImage: '',
    author: authors[2],
    category: 'INTERVIEW',
    tags: ['美国', '东道主', '贝尔哈特', '世界杯'],
    readCount: 45670,
    commentCount: 1340,
    publishedAt: '2026-05-24T08:00:00Z',
    updatedAt: '2026-05-24T08:30:00Z',
  },
  {
    id: 'news-14',
    title: '英超收官战前瞻：曼城vs阿森纳上演天王山之战',
    summary: '英超最后一轮，曼城主场迎战阿森纳的比赛将直接决定冠军归属，两支球队仅相差1分。',
    content: `<p>英超联赛2025/26赛季最后一轮的重头戏即将在伊蒂哈德球场上演，曼城主场迎战阿森纳的比赛将直接决定冠军归属。</p>
<p>目前曼城以87分排名榜首，阿森纳86分紧随其后。曼城只要不败即可卫冕，阿森纳则必须在客场取胜才能逆袭夺冠。</p>
<p>两队在首回合交锋中战成1-1平。瓜迪奥拉与阿尔特塔这对师徒之间的斗法，将是本场比赛的最大看点。</p>`,
    coverImage: '',
    author: authors[0],
    category: 'FEATURE',
    tags: ['英超', '曼城', '阿森纳', '争冠'],
    readCount: 67890,
    commentCount: 2340,
    publishedAt: '2026-05-24T04:00:00Z',
    updatedAt: '2026-05-24T05:00:00Z',
  },
  {
    id: 'news-15',
    title: '数据解读：2026世界杯各队身价排行榜出炉',
    summary: '根据最新球员身价数据，英格兰队以总身价14.5亿欧元位居榜首，法国和巴西紧随其后。',
    content: `<p>根据德国转会市场最新数据，2026世界杯32支参赛球队的总身价排名已经出炉。</p>
<p><strong>前五名：</strong><br/>1. 英格兰 - 14.5亿欧元<br/>2. 法国 - 13.2亿欧元<br/>3. 巴西 - 12.1亿欧元<br/>4. 葡萄牙 - 10.5亿欧元<br/>5. 西班牙 - 9.8亿欧元</p>
<p>单名球员身价最高的是法国前锋姆巴佩（2.2亿欧元），其次是巴西前锋维尼修斯（1.8亿欧元）和英格兰中场贝林厄姆（1.5亿欧元）。</p>`,
    coverImage: '',
    author: authors[4],
    category: 'FEATURE',
    tags: ['身价', '排行榜', '数据', '世界杯'],
    readCount: 98760,
    commentCount: 3450,
    publishedAt: '2026-05-23T12:00:00Z',
    updatedAt: '2026-05-23T13:00:00Z',
  },
];

let articlesCache: NewsArticle[] | null = null;

export function getAllArticles(): NewsArticle[] {
  if (!articlesCache) {
    articlesCache = mockArticles;
  }
  return articlesCache;
}

export function getArticleById(id: string): NewsArticle | undefined {
  return getAllArticles().find((a) => a.id === id);
}

export function getFeaturedArticle(): NewsArticle {
  // Return the most recent news
  const sorted = [...getAllArticles()].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
  return sorted[0];
}

export function getArticlesByCategory(category?: NewsCategory | 'ALL', page = 1, pageSize = 10): { articles: NewsArticle[]; hasMore: boolean } {
  let filtered = getAllArticles();
  if (category && category !== 'ALL') {
    filtered = filtered.filter((a) => a.category === category);
  }
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    articles: filtered.slice(start, end),
    hasMore: end < filtered.length,
  };
}

export function searchArticles(query: string): NewsArticle[] {
  const q = query.toLowerCase();
  return getAllArticles().filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q)),
  );
}
