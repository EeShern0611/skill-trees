// The goal: stand out and earn. This file adds the sixth branch, the short path to it, and how each AI lesson pays.
STAGES.push({ id: 'earn', name: ['Earning', '赚钱'], sub: ['Stand out and get paid', '脱颖而出，有人付钱'] });

// The shortest useful route to a first paying customer. The other lanterns make you deeper afterwards.
const PATH = ['what-is-ai', 'llm', 'prompting', 'hallucination', 'edge', 'problem', 'ship', 'client', 'proof', 'leverage'];

LESSONS.push(
{ id: 'edge', stage: 'earn', name: ['Your edge', '你的优势'],
  idea: ['When everyone has the same AI, “I can use AI” is no longer special. What you add to it is.', '人人都有同样的 AI 时，“会用 AI”就不特别了。特别的是你加进去的东西。'],
  notes: [
    ['AI makes **average** work cheap: average text, average logos, average code. So average is where prices fall first.', 'AI 让**普通**的东西变便宜：普通文案、普通标志、普通代码。所以最先降价的就是“普通”。'],
    ['What stays scarce: **taste** (knowing which of ten drafts is good), **trust** (people who rely on you), and **responsibility** (you fix it when it breaks).', '依然稀缺的是：**品味**（十个版本里知道哪个好）、**信任**（有人放心靠你）、**负责**（出问题你来解决）。'],
    ['**Stack skills.** Being good at one thing is common. Being good at three that rarely meet, such as music + AI + a local language, is rare.', '**叠加技能。**一样东西做得好的人很多；三样很少同时出现的都不错，比如音乐 + AI + 本地语言，就很少了。'],
    ['**Pick a small pond.** “AI websites” competes with the world. “Booking pages for piano teachers in my city” competes with almost nobody.', '**选个小池塘。**“AI 做网站”要和全世界竞争；“帮本市钢琴老师做预约网页”几乎没有对手。'],
  ],
  keep: ['Don’t be the best at AI. Be the only one who mixes it with your things.', '不用做最懂 AI 的人，做唯一把它和你的本事结合起来的人。'],
  earn: ['Open your persimmon tree. Pick three skills, write “I help ___ do ___ using ___”, and read it to one person. If they ask a question back, keep it.', '打开你的柿子树，挑三项技能，写一句“我用___帮___做到___”，念给一个人听。对方会追问，就留下它。'],
  quiz: [
    { q: ['Which kind of work loses value fastest when AI is everywhere?', 'AI 普及后，哪种工作最快贬值？'], o: [['Average work anyone can generate', '谁都能生成的普通成品'], ['Work that depends on people’s trust', '靠别人信任的工作'], ['Work that mixes unusual skills', '结合少见技能的工作']], why: ['When supply explodes, the price of “good enough” drops.', '供应暴增，“差不多就好”的东西就会降价。'] },
    { q: ['Which offer stands out the most?', '哪个服务最突出？'], o: [['Booking pages for tuition centres in Cheras', '帮蕉赖的补习中心做预约网页'], ['AI services for all businesses', '为所有公司提供 AI 服务'], ['Websites, logos, videos and more', '网站、标志、视频，什么都做']], why: ['A narrow offer is easy to remember, easy to recommend and easy to trust.', '范围小的服务好记、好推荐，也让人放心。'] },
    { q: ['Two people use the same AI tool. Why might a client choose the second?', '两个人用同一个 AI 工具，客户为什么会选第二个？'], o: [['They judge quality and stand behind it', '他会把关，而且负责到底'], ['They paid for more AI tools', '他买了更多 AI 工具'], ['They promise it is 100% AI-made', '他保证百分之百由 AI 制作']], why: ['The tool is the same, so the person is the difference.', '工具一样，差别就在人。'] },
  ] },
{ id: 'problem', stage: 'earn', name: ['A paying problem', '值钱的问题'],
  idea: ['Nobody pays for AI. They pay for a headache to go away.', '没有人为 AI 付钱，人们是为了“头不再痛”付钱。'],
  notes: [
    ['A problem worth solving is **painful**, happens **often**, and belongs to someone **able to pay**. Miss one and it is a hobby.', '值得解决的问题要：**够痛**、**常发生**、而且那个人**付得起钱**。少一样，就只是兴趣。'],
    ['Look for work people already pay for or do by hand: answering the same WhatsApp question 30 times, retyping orders, chasing bookings.', '去找人们已经花钱、或用手慢慢做的事：同一个 WhatsApp 问题回三十次、重打订单、追客人确认预约。'],
    ['**Talk before you build.** Ask about the past, not the future: “When did this last happen? What did you do? What did it cost you?”', '**先聊，再做。**问过去，不问将来：“上次发生是什么时候？你怎么处理？花了多少？”'],
    ['“Great idea!” is politeness. Real signals: they show you their messy spreadsheet, introduce you to someone, or pay a deposit.', '“好主意！”只是客气。真正的信号是：给你看他乱糟糟的表格、介绍别人给你、或先付订金。'],
  ],
  keep: ['Painful + often + can pay.', '够痛 + 常发生 + 付得起。'],
  earn: ['Talk to five shop owners, tutors or creators you can reach. Ask what they did by hand this week. Write down their exact words. Sell nothing.', '找五位你接触得到的店主、补习老师或创作者聊聊，问他们这星期哪些事是手动做的。记下原话，先不要推销。'],
  quiz: [
    { q: ['Which is the strongest sign that people want it?', '哪个最能证明有人真的想要？'], o: [['Someone pays a deposit', '有人先付了订金'], ['Ten friends say “cool idea”', '十个朋友说“好酷”'], ['A post gets 200 likes', '帖子有 200 个赞']], why: ['Money and time are costly to give. Compliments are free.', '钱和时间是有代价的，称赞是免费的。'] },
    { q: ['What is the best question for a café owner?', '问咖啡店老板，哪个问题最好？'], o: [['“How did you handle bookings last week?”', '“上星期的预约你是怎么处理的？”'], ['“Would you use my booking app?”', '“你会用我的预约 App 吗？”'], ['“Do you like AI?”', '“你喜欢 AI 吗？”']], why: ['The past is fact. “Would you” invites a polite yes.', '过去是事实；问“你会不会”，只会得到客气的“会”。'] },
    { q: ['A problem is very painful but happens once in ten years. It is…', '一个问题很痛，但十年才发生一次，那么……'], o: [['Hard to build steady income on', '很难靠它有稳定收入'], ['Perfect for a subscription', '最适合按月收费'], ['Impossible to solve', '不可能解决']], why: ['Frequency is what brings people back.', '常发生，客人才会一直回来。'] },
  ] },
{ id: 'ship', stage: 'earn', name: ['Ship it small', '先做小的'],
  idea: ['Cook one bowl and let a stranger taste it before you open the restaurant.', '先煮一碗给陌生人尝，再决定要不要开餐馆。'],
  notes: [
    ['An **MVP** (minimum viable product) is the smallest thing that solves the problem for one real person.', '**MVP（最小可用产品）**是能替一个真实的人解决问题的最小版本。'],
    ['Time-box it to a weekend. If it does not fit, cut features, not sleep. AI makes the first version fast, so there is no excuse for month three.', '限时一个周末。做不完就砍功能，不要砍睡眠。AI 让第一版很快，所以没理由拖到第三个月。'],
    ['Doing it **by hand behind the scenes** is fine. Run the service with a form and WhatsApp first; automate what hurts.', '背后**用手做**也可以。先用表单和 WhatsApp 跑起来，哪里最累再自动化哪里。'],
    ['Before you hand it over, check what AI made: click every button, check every fact, and try it on a phone. The mistakes carry your name.', '交出去之前，检查 AI 做的东西：每个按钮点一遍，每个事实核对一遍，用手机试一遍。错了，丢脸的是你。'],
  ],
  keep: ['One person, one problem, one weekend.', '一个人、一个问题、一个周末。'],
  earn: ['Pick one person from your five chats. Build the smallest fix this weekend and put it in their hands. Watch them use it and say nothing.', '从聊过的五个人里选一个，这个周末做出最小的解决办法，交到他手上。看着他用，不要说话。'],
  quiz: [
    { q: ['What is an MVP for a tuition centre’s booking problem?', '补习中心的预约问题，MVP 应该是？'], o: [['One page with a form that messages the owner', '一页表单，填完就通知老板'], ['An app with payments, chat and a leaderboard', '有付款、聊天、排行榜的 App'], ['A 40-page business plan', '40 页的商业计划书']], why: ['It solves the real problem today, and teaches you what is missing.', '今天就能解决问题，还能让你知道缺什么。'] },
    { q: ['The weekend is nearly over and it is not done. What do you do?', '周末快结束了还没做完，怎么办？'], o: [['Cut features and hand it over', '砍掉一些功能，先交出去'], ['Add another month', '再多做一个月'], ['Start a different idea', '换一个新点子']], why: ['A small thing in use beats a big thing in your head.', '有人在用的小东西，胜过脑袋里的大东西。'] },
    { q: ['AI wrote the opening hours on a client’s page. Before launch you…', '客户网页上的营业时间是 AI 写的，上线前你应该……'], o: [['Confirm them with the client', '跟客户确认'], ['Trust it, it sounds right', '相信它，看起来没错'], ['Ask the same AI if it is sure', '问同一个 AI 确不确定']], why: ['Likely-sounding is not checked. Go to the source.', '听起来对，不等于查证过，要问源头。'] },
  ] },
{ id: 'client', stage: 'earn', name: ['First client', '第一位客户'],
  idea: ['Charge for the result. If you charge by the hour, getting faster with AI gives you a pay cut.', '按成果收费。按小时收费的话，AI 让你越快，你就赚得越少。'],
  notes: [
    ['**Start warm.** First clients usually come from people who already know you, or know someone who does. Ask for introductions before you post ads.', '**从熟人开始。**第一批客户多半是认识你的人，或朋友的朋友。先请人介绍，再考虑打广告。'],
    ['A message that works is short: what you noticed about **them**, one result you can deliver, one easy next step. No life story, no word “AI” needed.', '有用的讯息很短：你注意到**对方**的什么、你能带来一个什么成果、一个简单的下一步。不用自我介绍一大段，也不必提“AI”。'],
    ['**Fixed price, fixed scope.** Write down what is included, how many changes, when it is due. Ask for part of it up front.', '**固定价格，固定范围。**写清楚包括什么、可以改几次、什么时候交，先收一部分订金。'],
    ['**Paperwork in Malaysia:** a business must be registered with SSM within 30 days of starting, and the owner must be 18 or over. **Under 18?** Most contracts will not hold, so do it with a parent or guardian. Fiverr allows ages 13 to 17 only through a parent’s account; Upwork is 18+. Rules change, so check ssm.com.my first.', '**在马来西亚：**开始营业 30 天内要向 SSM 注册，而且注册人必须满 18 岁。**未满 18 岁？**签的合约大多无效，请和父母或监护人一起做。Fiverr 规定 13 至 17 岁只能用父母的账号；Upwork 要满 18 岁。规定会变，先到 ssm.com.my 查清楚。'],
  ],
  keep: ['Sell the result, not the hours.', '卖成果，不卖时间。'],
  earn: ['Send five personal messages this week offering one clear result at one clear price. Log every reply. A “no” counts as progress.', '这星期发五条针对个人的讯息，提供一个明确的成果和一个明确的价格。每个回复都记下来，被拒绝也算进步。'],
  quiz: [
    { q: ['You charge RM40 an hour. AI cuts a 10-hour job to 2 hours. Your income for that job…', '你每小时收 RM40，AI 把 10 小时的工作缩到 2 小时，这份工作的收入会……'], o: [['Falls from RM400 to RM80', '从 RM400 跌到 RM80'], ['Stays at RM400', '还是 RM400'], ['Rises to RM800', '升到 RM800']], why: ['2 × RM40 = RM80. A fixed RM400 price would have kept the gain in your pocket.', '2 × RM40 = RM80。如果固定收 RM400，省下的时间就归你。'] },
    { q: ['Which opening message is best?', '哪条开场讯息最好？'], o: [['“Your menu link is broken on phones. I can fix it by Friday.”', '“你的菜单链接在手机上打不开，我星期五前可以修好。”'], ['“Hi, I am an AI expert, do you need anything?”', '“你好，我是 AI 专家，需要什么吗？”'], ['“Dear Sir, we offer many services at low prices”', '“您好，我们提供多种低价服务”']], why: ['It is about them, it is specific, and it is easy to say yes to.', '讲的是对方的事，具体，而且很容易答应。'] },
    { q: ['Which one protects you most from endless changes?', '哪个最能防止没完没了的修改？'], o: [['A written scope with a number of revisions', '写清楚范围和修改次数'], ['A very low price', '价格压得很低'], ['Saying “unlimited changes”', '说“无限次修改”']], why: ['Clear limits keep both sides friendly.', '界线清楚，双方才能好好合作。'] },
  ] },
{ id: 'proof', stage: 'earn', name: ['Show proof', '拿出证明'],
  idea: ['Anyone can say “I’m good”. A before-and-after picture says it for you.', '谁都能说“我很厉害”；一张前后对比图会替你说。'],
  notes: [
    ['AI fills the internet with claims, so **evidence** gets more valuable: real clients, real results, real faces.', 'AI 让网上到处都是自夸，所以**证据**更值钱：真实的客户、真实的成果、真实的人。'],
    ['One good **case study** beats ten certificates: the problem, what you did, what changed, one sentence from the client.', '一个好的**案例**胜过十张证书：问题是什么、你做了什么、改变了什么、客户的一句话。'],
    ['**Build in public.** Post what you made and what went wrong. It costs nothing and people find you while you sleep.', '**公开地做。**把做了什么、哪里失败了发出来。不用花钱，你睡觉时也有人找到你。'],
    ['Never fake it. No invented reviews, no made-up numbers, ask before naming a client. Trust takes months to build and one screenshot to lose.', '千万不要造假：不编评价，不编数字，公开客户名字前先问。信任要几个月建立，一张截图就能毁掉。'],
  ],
  keep: ['Show, don’t claim.', '用事实说话。'],
  earn: ['Turn your first job into one page: before, after, one line from the client (with permission). Post it where people like them hang out.', '把第一份工作写成一页：之前、之后、客户的一句话（先征得同意）。发到同类客户常去的地方。'],
  quiz: [
    { q: ['Which convinces a new client most?', '哪个最能说服新客户？'], o: [['A before-and-after from a similar shop', '一家类似店铺的前后对比'], ['A list of the AI tools you use', '你会用的 AI 工具清单'], ['The word “expert” in your bio', '简介里写着“专家”']], why: ['They can picture the same thing happening to them.', '他们能想象同样的改变发生在自己身上。'] },
    { q: ['You have no clients yet. How do you get honest proof?', '还没有客户，怎么得到诚实的证明？'], o: [['Do one small real job and document it', '做一份小而真实的工作并记录下来'], ['Let AI write some reviews', '叫 AI 写几条评价'], ['Borrow someone else’s portfolio', '借别人的作品集']], why: ['One true example is enough to start. Fake ones can end you.', '一个真实例子就够起步；造假会毁掉你。'] },
    { q: ['What should you do before posting a client’s results?', '公开客户的成果之前要先做什么？'], o: [['Ask their permission', '征得对方同意'], ['Round the numbers up', '把数字说大一点'], ['Remove your own name', '去掉自己的名字']], why: ['It is their business. Asking also often brings a nice quote.', '那是人家的生意。开口问，往往还能得到一句好评。'] },
  ] },
{ id: 'leverage', stage: 'earn', name: ['Earn while you sleep', '不靠时间赚钱'],
  idea: ['Busking pays while you play. A recording pays after you have gone home.', '街头表演，弹的时候才有钱；录成唱片，回家了还有收入。'],
  notes: [
    ['Selling hours has a ceiling: there are 24 of them. **Leverage** means one piece of work can pay more than once.', '卖时间有上限：一天只有 24 小时。**杠杆**就是做一次，可以收很多次钱。'],
    ['Climb in order: **custom job** → same job as a **fixed package** → a **template or tool** people use without you.', '一步步来：**定制工作** → 变成**固定套餐** → 变成不需要你在场的**模板或工具**。'],
    ['**Recurring** beats one-off: looking after ten sites every month is calmer than hunting ten new clients every month.', '**持续收入**胜过一次性：每月维护十个网站，比每月找十个新客户轻松。'],
    ['Do not skip to the last step. The third client who asks for the same thing is telling you what the product is. And nothing here is guaranteed, so keep costs small.', '不要直接跳到最后一步。第三个客户提出同样要求时，就在告诉你产品是什么。这些都没有保证，所以成本要小。'],
  ],
  keep: ['Do it once by hand, twice by package, then as a product.', '先手做一次，再做成套餐，最后变成产品。'],
  earn: ['List every job you have done. Circle the one asked for most. Write it as a package: one name, one price, one list of what is included.', '列出做过的每份工作，圈出最常被要求的那个，写成套餐：一个名字、一个价格、一张内容清单。'],
  quiz: [
    { q: ['Which one has the most leverage?', '哪个杠杆最大？'], o: [['A template sold to many shops', '卖给很多店的模板'], ['A custom job paid by the hour', '按小时收费的定制工作'], ['A longer working day', '每天工作更久']], why: ['The second sale costs you almost no extra time.', '卖第二份时，几乎不用多花时间。'] },
    { q: ['When is it time to turn a service into a product?', '什么时候该把服务变成产品？'], o: [['Several clients want the same thing', '好几个客户要同样的东西'], ['Before talking to anyone', '还没和任何人聊之前'], ['After buying a course', '买了课程之后']], why: ['Repeated demand is the evidence. Guessing is expensive.', '重复的需求就是证据，瞎猜很贵。'] },
    { q: ['8 clients pay RM50 a month each. How much is that in a year?', '8 位客户每月各付 RM50，一年是多少？'], o: [['RM4,800', 'RM4,800'], ['RM400', 'RM400'], ['RM600', 'RM600']], why: ['8 × 50 × 12 = 4,800, if they all stay. Keeping them is the real job.', '8 × 50 × 12 = 4800，前提是他们都留下。留住客户才是真功夫。'] },
  ] },
);

// How each AI lesson turns into money or an edge.
const PAYS = {
  'what-is-ai': ['Most business owners cannot tell hype from help. Explaining it in one plain sentence already makes you the person they ask.', '很多老板分不清噱头和真帮助。你能用一句白话讲清楚，就成了他们会来问的人。'],
  data: ['Shops sit on messy lists: orders, customers, stock. Cleaning one up is a small, sellable job, and often the first one.', '店里常有乱糟糟的名单：订单、顾客、库存。帮忙整理就是一份能收钱的小工作，常常也是第一份。'],
  math: ['Few people selling “AI” understand what is under it. This is how you spot a bad tool before a client pays for it.', '卖“AI”的人很少懂底层原理。懂了，你就能在客户花钱前看出工具好不好。'],
  ml: ['Predicting which stock runs out or which customer leaves is something firms pay for. Knowing the type of learning tells you whether it is even possible.', '预测哪样货会卖完、哪位顾客会离开，公司愿意付钱。知道用哪种学习，才知道做不做得到。'],
  neuron: ['You will not sell a neuron. But being able to say why a model does something is what separates an adviser from a button-presser.', '神经元不能拿来卖，但能讲清楚模型为什么这样做，就是顾问和只会按按钮的人的差别。'],
  training: ['Clients ask “can we train our own?” Usually they should not. Saving them that bill earns more trust than saying yes.', '客户会问：“可以训练自己的模型吗？”通常不需要。帮他省下这笔钱，比说“可以”更得人信任。'],
  backprop: ['This one is depth, not cash. It is what lets you keep up when the tools change next year.', '这一课是深度，不是现钱。明年工具换了，它让你跟得上。'],
  overfit: ['“99% accurate!” sells bad software. Ask “on data it had never seen?” and you become the most useful person in the room.', '“准确率 99%！”常用来卖烂软件。问一句“是没见过的数据吗？”，你就是现场最有用的人。'],
  cnn: ['Counting stock from photos, checking damaged parcels, reading paper forms: ordinary shops have these jobs.', '用照片点货、检查破损包裹、读取纸质表格：普通店家就有这些工作。'],
  diffusion: ['Anyone can generate a picture. People pay for the one that fits their brand, so sell your eye. Check the tool’s licence for commercial use.', '谁都能生成图片，人们付钱买的是适合自己品牌的那一张，所以卖的是你的眼光。商用前先看工具的授权条款。'],
  tokens: ['Tokens are your costs. Knowing the token count of a job lets you price an AI service without losing money.', 'Token 就是你的成本。知道一份工作用多少 token，给 AI 服务定价才不会亏。'],
  embeddings: ['Search by meaning over a shop’s products or FAQs is a small build that customers notice at once.', '让顾客按意思搜索商品或常见问题，做起来不大，效果却马上看得到。'],
  attention: ['It teaches a money habit too: put what matters in the prompt and cut the rest. Better answers, lower bills.', '它也教你省钱：重要的放进提示词，其余删掉。回答更好，费用更低。'],
  transformer: ['When a headline says “new architecture”, you can judge if it matters, while others only repost it.', '新闻说“全新架构”时，你能判断重不重要，别人只会转发。'],
  llm: ['The engine behind most AI work sold today: writing, replies, summaries, translation. Know its limits and you will only promise what it can do.', '今天卖的 AI 服务多半靠它：写作、回复、总结、翻译。懂它的极限，就不会乱承诺。'],
  finetune: ['A small model tuned to one trade’s style can be a niche product. Try a good prompt first, because it is cheaper.', '按某个行业的风格微调小模型，可以变成小众产品。先试好的提示词，因为更便宜。'],
  prompting: ['The fastest skill to turn into money. A tested prompt for one trade saves that person time every day.', '最快能变现的技能。为某个行业测试好的提示词，每天都帮人省时间。'],
  rag: ['“A chatbot that only answers from our own documents” is a clear thing to sell to schools, clinics and shops.', '“只根据我们自己文件回答的聊天机器人”，是能卖给学校、诊所、店家的明确产品。'],
  agents: ['Find one boring weekly task and let an agent do it. Charge for the hours it gives back, and keep a human check.', '找一件每周重复的无聊工作交给智能体。按省下的时间价值收费，并保留人工检查。'],
  mcp: ['Businesses already use Gmail, Sheets and calendars. Connecting AI to them is often worth more than a new app.', '公司已经在用 Gmail、表格、日历。把 AI 接上去，往往比做新 App 更值钱。'],
  hallucination: ['One invented price can lose a client. Being the person who checks is a selling point: “AI speed, human-checked”.', '编错一个价格就可能丢掉客户。你会核对，这就是卖点：“AI 的速度，人来把关”。'],
  safety: ['Clients hand you customer data. Handling it carefully, and saying how, wins jobs that careless people lose.', '客户会把顾客资料交给你。小心处理，并说清楚怎么处理，就能赢过粗心的人。'],
};

Object.assign(PICTURES, {
  edge: { slide: ['Skills you combine', '结合几项技能'], min: 1, max: 3, at: 1, draw(t, L) {
    const n = 300, hit = [30, 3, 0][t - 1], r = RNG(8), S = new Set(); while (S.size < hit) S.add(r() * n | 0);
    return Array.from({ length: n }, (_, i) => DOT(12 + i % 25 * 7.6, 14 + (i / 25 | 0) * 10.500, 2.8, S.has(i) ? RED : '#dcc3a0')).join('') + (t === 3 ? DOT(106, 77, 9, GOLD, `stroke="${RED}" stroke-width="3"`) : '')
      + T(260, 66, ['1 in ', '每 '][L] + [10, 100, '1,000'][t - 1] + ['', ' 人'][L], { s: 23, w: 800, c: RED }) + T(260, 90, [['one skill', '一项技能'], ['two skills', '两项技能'], ['three: just you', '三项：只剩你']][t - 1][L]) + T(160, 162, ['Example: top 10% in each, unrelated skills', '举例：每项都在前 10%，互不相关'][L], { s: 12 });
  } },
  problem: { slide: ['Try a problem', '换一个问题'], min: 0, max: 4, at: 0, draw(t, L) {
    const P = [[['Tutor chases 30 bookings by hand', '老师手动追 30 个预约'], [80, 95, 70]], [['My phone wallpaper is boring', '手机壁纸很无聊'], [8, 60, 90]], [['Broke student wants free notes', '没钱的学生想要免费笔记'], [60, 80, 5]], [['Café answers the same question 40× a day', '咖啡店每天回答同一问题 40 次'], [70, 98, 65]], [['Moving office, once in ten years', '十年搬一次办公室'], [85, 4, 90]]][t], N = [['painful', '够痛'], ['often', '常发生'], ['can pay', '付得起']], ok = P[1].every(v => v >= 50);
    return T(160, 20, P[0][L], { w: 800, s: 15 }) + P[1].map((v, i) => T(84, 54 + i * 30, N[i][L], { a: 'end' }) + BOX(94, 40 + i * 30, 200, 20, '#f3e2c6', 'none', 4) + BOX(94, 40 + i * 30, v * 2, 20, v < 50 ? SOFT : GOLD, 'none', 4)).join('') + T(160, 156, ok ? ['Worth a conversation', '值得去聊一聊'][L] : ['One bar is missing: leave it', '缺了一样，先放下'][L], { w: 800, s: 16, c: ok ? TEAL : RED });
  } },
  ship: { slide: ['Weeks gone by', '过了几周'], min: 1, max: 12, at: 4, draw(t, L) {
    const row = (y, f, c) => Array.from({ length: 12 }, (_, i) => DOT(24 + i * 24.700, y, 9, i >= t ? '#f3e2c6' : f(i) ? c : '#d9bfa4') + (i < t && f(i) ? `<path d="M${19 + i * 24.7},${y} l4,4 l7,-8" fill="none" stroke="#fff" stroke-width="2.500"/>` : '')).join('');
    return T(14, 26, ['Hand it over every week', '每周交一次'][L], { a: 'start', w: 800, c: RED }) + row(48, () => 1, RED) + T(14, 92, ['Hide it until it is perfect', '藏到完美才拿出来'][L], { a: 'start', w: 800, c: TEAL }) + row(114, i => i === 11, TEAL) + T(160, 158, [`Lessons from real people: ${t} vs ${t > 11 ? 1 : 0}`, `真人反馈：${t} 次对 ${t > 11 ? 1 : 0} 次`][L], { w: 800, s: 16 });
  } },
  client: { slide: ['Hours AI saves you', 'AI 帮你省几小时'], min: 0, max: 8, at: 5, draw(t, L) {
    const h = 10 - t, B = (y, n, rm, c) => T(14, y - 6, n, { a: 'start' }) + BOX(14, y, rm * .5, 26, c, 'none', 4) + T(22 + rm * .5, y + 18, 'RM' + rm, { a: 'start', w: 800, s: 16 });
    return B(28, ['Charge by the hour (RM40)', '按小时收费（RM40）'][L], h * 40, SOFT) + B(88, ['Charge for the result', '按成果收费'][L], 400, RED) + T(160, 144, [`The job now takes ${h} hours`, `现在只要 ${h} 小时`][L], { w: 800, s: 15 }) + T(160, 163, ['Example prices, not a market rate', '举例用的价格，不是行情'][L], { s: 12, c: SOFT });
  } },
  proof: { slide: ['People who see your work', '看到你作品的人数'], min: 1, max: 20, at: 4, draw(t, L) {
    const see = t * 50, ask = Math.round(see * .04), pay = Math.floor(ask / 4), F = (y, w, c, n, l) => `<polygon points="${100 - w},${y} ${100 + w},${y} ${100 + w * .8},${y + 36} ${100 - w * .8},${y + 36}" fill="${c}"/>` + T(100, y + 25, n, { s: 18, w: 800, c: c === GOLD ? INK : '#fff' }) + T(206, y + 23, l, { a: 'start' });
    return F(8, 88, TEAL, see, ['see it', '看到'][L]) + F(50, 66, GOLD, ask, ['ask about it', '来问'][L]) + F(92, 48, RED, pay, ['pay', '付钱'][L]) + T(160, 160, ['Example rates: 4% ask, 1 in 4 of them pay', '举例：4% 来问，其中四分之一付钱'][L], { s: 12 });
  } },
  leverage: { slide: ['Customers', '客户数量'], min: 1, max: 20, at: 3, draw(t, L) {
    const a = t * 10, b = 60 + t, B = (y, n, h, c) => T(14, y - 6, n, { a: 'start' }) + BOX(14, y, h * 1.150, 26, c, 'none', 4) + T(22 + h * 1.15, y + 18, h + ['h', ' 小时'][L], { a: 'start', w: 800, s: 16 });
    return B(28, ['Custom work, 10 hours each', '定制，每位 10 小时'][L], a, SOFT) + B(88, ['Product: 60 hours once, then 1 each', '产品：先花 60 小时，之后每位 1 小时'][L], b, RED) + T(160, 146, a < b ? ['Too early for a product', '现在做产品还太早'][L] : ['Now the product wins', '现在产品更划算'][L], { w: 800, s: 16, c: a < b ? TEAL : RED }) + T(160, 164, ['Example hours', '举例用的时间'][L], { s: 12, c: SOFT });
  } },
});
