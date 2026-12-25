// The seventh branch: what stays valuable when everyone has the same AI. Loaded after earn.js.
STAGES.splice(5, 0, { id: 'human', name: ['Human edge', '人的优势'], sub: ['What AI cannot copy', 'AI 学不走的本事'] });
PATH.splice(0, PATH.length, 'what-is-ai', 'llm', 'prompting', 'hallucination', 'workflow', 'build', 'edge', 'problem', 'finish', 'ship', 'client', 'proof', 'leverage');

LESSONS.push(
{ id: 'workflow', stage: 'human', name: ['Team up with AI', '和 AI 分工'],
  idea: ['Treat AI like a fast intern: it drafts, you decide. The skill is knowing which part to hand over.', '把 AI 当成手快的实习生：它打草稿，你做决定。本事在于知道哪一部分该交出去。'],
  notes: [
    ['Split any job into three: **before** (goal, facts, audience), **middle** (drafts, options, sorting) and **after** (check, choose, sign). AI is strongest in the middle. You own both ends.', '任何工作都能分三段：**前**（目标、事实、对象）、**中**（草稿、选项、整理）、**后**（检查、选择、负责）。AI 最擅长中间，两头是你的。'],
    ['AI helps beginners catch up fast. In a study of customer-support agents, productivity rose about 14% on average, and about 34% for the newest and least skilled.', 'AI 能让新手快速追上。一项客服研究里，平均生产力提高约 14%，新手和技能较低的人提高约 34%。'],
    ['That cuts both ways: if AI lifts everyone to “decent”, decent stops being special. Use the time you save to go deeper, not only to do more.', '但这是双面刃：如果 AI 让人人都“还不错”，“还不错”就不特别了。省下的时间要用来做得更深，而不只是做更多。'],
    ['Good test: could you **tell if it was wrong**? If yes, delegate. If no, learn it first or ask someone who knows.', '好用的判断：如果它做错了，你**看得出来**吗？看得出，就交给它；看不出，先学会，或问懂的人。'],
  ],
  keep: ['You start it, AI drafts it, you finish it.', '你开头，AI 打草稿，你收尾。'],
  earn: ['Write down everything you did yesterday. Mark each one A (AI could draft it), M (only me) or S (stop doing it). Hand over one A task today.', '写下昨天做过的每件事，标上 A（AI 能打草稿）、M（只能我做）、S（根本不用做）。今天就交出一件 A。'],
  quiz: [
    { q: ['Which part should you keep for yourself?', '哪一部分应该自己来？'], o: [['Deciding the goal and signing off', '决定目标和最后把关'], ['Writing the first messy draft', '写第一份粗糙草稿'], ['Listing twenty possible titles', '列出二十个标题']], why: ['Direction and responsibility cannot be delegated. Drafts can.', '方向和责任交不出去，草稿可以。'] },
    { q: ['AI writes a legal letter in a language you cannot read. Should you send it?', 'AI 用你看不懂的语言写了一封法律信，应该寄出吗？'], o: [['No, I cannot tell if it is wrong', '不应该，我看不出对错'], ['Yes, it looks professional', '应该，看起来很专业'], ['Yes, if it is long enough', '够长就可以']], why: ['If you cannot spot the mistake, you cannot own the result.', '看不出错误，就没办法对结果负责。'] },
    { q: ['AI saves you three hours a week. What makes you stand out?', 'AI 每周帮你省三小时，怎么用最能脱颖而出？'], o: [['Going deeper on quality or people', '把质量或人际关系做得更深'], ['Producing three times more average work', '做三倍的普通作品'], ['Trying every new AI tool', '试遍每个新 AI 工具']], why: ['Everyone else will also produce more. Few will go deeper.', '别人也会做更多，但很少人会做更深。'] },
  ] },
{ id: 'build', stage: 'human', name: ['Build with AI', '用 AI 做产品'],
  idea: ['You used to need a programmer to test an idea. Now you need a clear description and the patience to test.', '以前想试点子要找程序员，现在要的是讲清楚，还有耐心去测试。'],
  notes: [
    ['Tools such as Claude Code turn plain words into working pages and small apps. People call the loose version **vibe coding**.', 'Claude Code 这类工具能把白话变成能用的网页和小程序。比较随性的做法叫 **vibe coding**。'],
    ['Describe the **person, the job and the finish line**, not the code: “A tutor opens this on her phone, sees today’s students, taps to mark who paid.”', '描述**谁、做什么、怎样算完成**，而不是代码：“老师用手机打开，看到今天的学生，点一下标记谁付了钱。”'],
    ['Work in **small steps**. One change, test it, save it, next. Ten changes at once and you will not know what broke.', '**小步走**：改一样、测试、保存，再改下一样。一次改十样，坏了都不知道是哪一个。'],
    ['Red lines: no passwords or keys inside the code, no real customer data in a test, and no payments or private data until someone who knows security has checked it.', '红线：代码里不放密码和密钥，测试不用真实顾客资料；涉及付款或隐私，要先让懂安全的人检查。'],
  ],
  keep: ['Describe, build a little, test, repeat.', '讲清楚、做一点、测一下、再来。'],
  earn: ['Build one tiny page that you personally would use this week. One screen, one button. Open it on your phone and use it for three days.', '做一个你自己这星期会用的小网页：一个画面、一个按钮。用手机打开，连续用三天。'],
  quiz: [
    { q: ['Which request will an AI coding tool handle best?', '哪个要求 AI 编程工具做得最好？'], o: [['“Add a button that marks a student as paid”', '“加一个按钮，标记学生已付款”'], ['“Make the app better and more modern”', '“把 App 做得更好更现代”'], ['“Build the next Facebook”', '“做出下一个 Facebook”']], why: ['One clear change that you can test in ten seconds.', '一个清楚的改动，十秒就能测试。'] },
    { q: ['It worked, then you asked for five changes and now it is broken. Best move?', '本来能用，你一次要求五个改动后坏了，最好怎么做？'], o: [['Go back and add them one at a time', '退回去，一次加一个'], ['Ask for five more changes', '再要求五个改动'], ['Start a new project', '重新开一个项目']], why: ['Then the last change you made is the one to blame.', '这样最后改的那个就是凶手。'] },
    { q: ['What must never be typed into your page’s code?', '什么绝对不能写进网页代码？'], o: [['A password or secret key', '密码或密钥'], ['The colour of a button', '按钮的颜色'], ['The shop’s opening hours', '店的营业时间']], why: ['Anyone can read a web page’s code in the browser.', '任何人都能在浏览器里看到网页代码。'] },
  ] },
{ id: 'taste', stage: 'human', name: ['Taste', '品味'],
  idea: ['AI can cook a hundred dishes a minute. Someone still has to taste them.', 'AI 一分钟能做一百道菜，总得有人来尝。'],
  notes: [
    ['**Taste** is seeing the gap between “fine” and “good”, and being able to say why. When making is cheap, choosing becomes the job.', '**品味**就是看得出“还行”和“真好”的差别，而且说得出为什么。做东西变便宜，选择就成了工作。'],
    ['It is trained, not born. Look at excellent work daily and ask one question: “What did they **leave out**?”', '它是练出来的，不是天生的。每天看好作品，只问一个问题：“他们**删掉了**什么？”'],
    ['Keep a **swipe file**: screenshots of things you love, each with one sentence on why. In three months you have a style.', '建一个**收藏夹**：截下喜欢的作品，每张写一句为什么。三个月后，你就有自己的风格。'],
    ['With AI, ask for ten, throw away nine, and fix the last one by hand. The hand-made part is what people feel.', '用 AI 时，要十个、丢九个，最后一个亲手改。人们感受到的，正是你亲手改的那部分。'],
  ],
  keep: ['Making is cheap. Choosing is rare.', '制作很便宜，会选才稀有。'],
  earn: ['Save five things you love this week: a poster, a video opening, a shop sign. Write one sentence each: what did they leave out?', '这星期收藏五样喜欢的东西：海报、视频开头、招牌都行。每样写一句：他们删掉了什么？'],
  quiz: [
    { q: ['What does taste mean at work?', '工作中的“品味”是什么？'], o: [['Telling good from fine, and saying why', '分得出“好”和“还行”，并说得出原因'], ['Liking expensive things', '喜欢贵的东西'], ['Following every trend', '跟上每个潮流']], why: ['The “why” is what lets you repeat it and teach it.', '说得出原因，才能重复，也才能教人。'] },
    { q: ['AI gives you ten logo ideas. What is the best next step?', 'AI 给了十个标志，下一步最好是？'], o: [['Pick one, say why, refine it by hand', '选一个，说出理由，亲手修改'], ['Send all ten to the client', '十个全发给客户'], ['Ask for a hundred more', '再要一百个']], why: ['Clients pay you to choose, not to forward.', '客户付钱是请你选，不是请你转发。'] },
    { q: ['Which habit builds taste fastest?', '哪个习惯最能培养品味？'], o: [['Studying great work and noting why', '研究好作品，写下原因'], ['Scrolling faster', '刷得更快'], ['Never showing your work', '从不给人看作品']], why: ['Noticing plus words turns a feeling into a skill.', '观察加上文字，感觉就变成了技能。'] },
  ] },
{ id: 'explain', stage: 'human', name: ['Explain it well', '讲清楚'],
  idea: ['The person who can explain it gets the client, even when someone else built it better.', '能讲清楚的人拿到客户，就算别人做得更好。'],
  notes: [
    ['Say the **point first**, then the reason, then one example. People decide in the first sentence whether to keep listening.', '**先讲重点**，再讲理由，最后给一个例子。人们听第一句就决定要不要听下去。'],
    ['Easy frame: **What? So what? Now what?** What is it, why should they care, what should they do next.', '好用的框架：**是什么？所以呢？接下来呢？**讲清楚这是什么、跟对方有什么关系、下一步做什么。'],
    ['Stories beat claims. “Aunty Mei stopped losing bookings” sticks. “Our solution optimises scheduling” does not.', '故事胜过口号。“美姨再也没漏过预约”记得住；“我们的方案优化排程”记不住。'],
    ['Being bilingual is an edge: you can carry an idea to people the English-only internet does not reach.', '双语是优势：你能把想法带给只看英文的人触及不到的地方。'],
  ],
  keep: ['What? So what? Now what?', '是什么？所以呢？接下来呢？'],
  earn: ['Record yourself explaining one lantern in 60 seconds. Listen back, cut a third, record again. Send the second one to a friend.', '用 60 秒录下你讲解一盏灯。听一遍，删掉三分之一，再录一次。把第二版发给朋友。'],
  quiz: [
    { q: ['Which opening is strongest?', '哪个开头最有力？'], o: [['“You lose bookings at night. This fixes it.”', '“你晚上会漏掉预约，这个能解决。”'], ['“Let me first introduce my background.”', '“请让我先介绍我的背景。”'], ['“We use a multi-agent RAG pipeline.”', '“我们用了多智能体 RAG 流程。”']], why: ['It starts with them and gets to the point.', '从对方出发，直接讲重点。'] },
    { q: ['In “What? So what? Now what?”, what is “So what?” for?', '“是什么？所以呢？接下来呢？”里，“所以呢”是用来……'], o: [['Showing why it matters to them', '说明跟对方有什么关系'], ['Listing the features', '列出功能'], ['Saying goodbye', '说再见']], why: ['Without it, they hear a fact and feel nothing.', '少了它，对方只听到一个事实，没有感觉。'] },
    { q: ['How do you make a claim easier to remember?', '怎么让一句话更好记？'], o: [['Tell a short true story', '讲一个简短的真实故事'], ['Add more adjectives', '多加形容词'], ['Speak faster', '讲快一点']], why: ['A person and a change are easier to hold than an adjective.', '一个人和一个改变，比形容词好记多了。'] },
  ] },
{ id: 'learnfast', stage: 'human', name: ['Learn fast', '学得快'],
  idea: ['Tools change every few months. The person who learns quickest is never out of date.', '工具几个月就换一次，学得最快的人永远不会过时。'],
  notes: [
    ['**Test yourself instead of rereading.** In a well-known 2006 study, students who practised recalling a text remembered more a week later than those who reread it.', '**考自己，别重读。**2006 年一项有名的研究里，练习回想的学生，一周后记得比重读的学生更多。'],
    ['**Space it out.** Review just as you start to forget. That is why your lanterns fade after 3, 10, 30 and 90 days.', '**隔开来复习。**快忘记时再复习最有效，所以你的灯会在 3、10、30、90 天后变暗。'],
    ['**Teach it.** Explain it in simple words, as if to a 12-year-old. Wherever you get stuck is what you have not learned yet (the Feynman technique).', '**教别人。**用 12 岁孩子听得懂的话讲一遍，卡住的地方就是还没学会的地方（费曼学习法）。'],
    ['Use AI as an **examiner**, not an answer machine: “Quiz me one question at a time, and do not give the answer until I try.”', '让 AI 当**考官**，不要当答案机：“一次问我一题，我没答之前别告诉我答案。”'],
  ],
  keep: ['Recall it, space it, teach it.', '回想、间隔、教别人。'],
  earn: ['Pick one careless mistake you made this week. Write why it happened, then redo a similar question tomorrow and again in three days.', '挑一个这星期粗心犯的错，写下原因，明天重做一道类似的题，三天后再做一次。'],
  quiz: [
    { q: ['Exam in a week. What works best for remembering?', '一周后考试，哪个方法最能记住？'], o: [['Close the book and recall it', '合上书，自己回想'], ['Read the notes four times', '把笔记读四遍'], ['Highlight in three colours', '用三种颜色画重点']], why: ['Rereading feels easy because you recognise it. Exams ask you to recall it.', '重读觉得容易，是因为眼熟；考试要的是想得出来。'] },
    { q: ['How should you use AI to study?', '学习时该怎么用 AI？'], o: [['Ask it to quiz you, one at a time', '请它一题一题考你'], ['Copy its answers neatly', '把它的答案抄整齐'], ['Let it do the homework', '让它写作业']], why: ['The effort of trying is what builds the memory.', '努力回想的过程，才会变成记忆。'] },
    { q: ['You get stuck explaining attention to a friend. That means…', '你跟朋友讲注意力机制时卡住了，这表示……'], o: [['You found exactly what to relearn', '你找到了该重学的地方'], ['You are bad at AI', '你不适合学 AI'], ['Your friend is not clever', '你的朋友不聪明']], why: ['Getting stuck is a map, not a verdict.', '卡住是一张地图，不是判决书。'] },
  ] },
{ id: 'finish', stage: 'human', name: ['Finish things', '把它做完'],
  idea: ['Everyone has ideas and the same AI. Very few people finish. Finishing is the edge.', '人人都有点子，也有同样的 AI，但很少人把事情做完。做完就是优势。'],
  notes: [
    ['Planning feels like progress because it is safe. Only things that **leave your laptop** count: sent, posted, handed over.', '做计划感觉像在进步，因为很安全。只有**离开你电脑**的才算：发出去、贴出来、交出去。'],
    ['Use an **if-then plan**: “If it is 8 pm after dinner, then I open the page and write one line.” A review of 94 tests found this helps people act on their goals.', '用**“如果……就……”计划**：“如果晚上八点吃完饭，我就打开页面写一行。”一篇综合 94 项测试的分析发现，这样更容易付诸行动。'],
    ['**One project at a time.** Three half-built things earn nothing. One small finished thing can earn today.', '**一次只做一个项目。**三个做一半的东西赚不到钱，一个小而完成的今天就能赚。'],
    ['Make starting tiny and stopping public: two minutes to begin, and one person who knows your deadline.', '开始要小，截止要公开：花两分钟开始，再让一个人知道你的期限。'],
  ],
  keep: ['One thing, one date, one person who is waiting.', '一件事、一个日期、一个在等的人。'],
  earn: ['Choose one unfinished project. Cut it until it fits in two evenings. Tell one person the date, and write your if-then plan below their message.', '选一个没做完的项目，砍到两个晚上能做完。告诉一个人截止日期，并写下你的“如果……就……”计划。'],
  quiz: [
    { q: ['Which is an if-then plan?', '哪个是“如果……就……”计划？'], o: [['“If I finish dinner, then I write one line”', '“如果吃完晚饭，我就写一行”'], ['“I will try harder this month”', '“这个月我会更努力”'], ['“Work on the website more often”', '“多花点时间做网站”']], why: ['It names the moment, so you do not have to decide when it comes.', '它指定了时刻，到时候就不用再做决定。'] },
    { q: ['Which counts as progress?', '哪个算真正的进步？'], o: [['A rough page sent to one shop', '把粗糙的网页发给一家店'], ['A perfect colour-coded plan', '一份完美的彩色计划'], ['A new folder with a good name', '一个名字很好的新文件夹']], why: ['It left your laptop, so the world can answer.', '它离开了你的电脑，世界才能回应你。'] },
    { q: ['You have three half-done projects. What now?', '你有三个做一半的项目，现在怎么办？'], o: [['Finish the smallest, park the others', '先做完最小的，其他先放下'], ['Do a little of each every day', '每天每个都做一点'], ['Start a fourth, fresher idea', '开始第四个更新鲜的点子']], why: ['One finished thing gives you proof, feedback and energy.', '完成一个，就有了证明、反馈和动力。'] },
  ] },
);

Object.assign(PICTURES, {
  workflow: { slide: ['Pick a task', '换一件工作'], min: 0, max: 5, at: 0, draw(t, L) {
    const K = [[['Choose who the page is for', '决定网页给谁看'], 10], [['Write 20 headline ideas', '写 20 个标题'], 90], [['Sort 300 messy orders', '整理 300 张乱订单'], 80], [['Call an unhappy customer', '打给不满意的顾客'], 5], [['Translate a menu', '翻译菜单'], 70], [['Decide the final price', '决定最后的价格'], 15]][t], a = K[1];
    return T(160, 26, K[0][L], { w: 800, s: 17 }) + BOX(16, 48, 288, 44, '#f3e2c6') + BOX(16, 48, 2.88 * a, 44, TEAL) + BOX(16 + 2.88 * a, 48, 2.88 * (100 - a), 44, RED) + (a > 20 ? T(16 + 1.44 * a, 76, ['AI drafts', 'AI 打草稿'][L], { c: '#fff', w: 800, s: 15 }) : '') + T(16 + 2.88 * a + 1.44 * (100 - a), 76, a > 75 ? ['you', '你'][L] : ['you', '你来'][L], { c: '#fff', w: 800, s: 15 })
      + T(160, 124, a > 50 ? ['Hand it over, then check it', '交出去，再检查'][L] : ['Keep this one', '这件自己来'][L], { w: 800, s: 17, c: a > 50 ? TEAL : RED }) + T(160, 158, ['A rough guide, not a measurement', '大概的参考，不是测量结果'][L], { s: 12, c: SOFT });
  } },
  build: { slide: ['Small steps', '一小步一小步'], min: 0, max: 4, at: 1, draw(t, L) {
    const say = [['“A page with today’s students”', '“做一页今天的学生”'], ['“Add a Paid button to each”', '“每个加上已付款按钮”'], ['“Count who has not paid”', '“算出还有谁没付”'], ['“Make it readable on a phone”', '“让手机也看得清楚”'], ['Tested. Send it to her.', '测试好了，发给老师。']], N = [['Aina', '小雅'], ['Wei', '小伟'], ['Ravi', '小文']], w = t > 2 ? 112 : 130;
    return BOX(14, 8, w, 154, '#fff', INK, t > 2 ? 16 : 4) + T(14 + w / 2, 32, ['Today', '今天'][L], { w: 800, s: 16 }) + N.map((n, i) => BOX(24, 44 + i * 30, w - 20, 24, PALE) + T(32, 61 + i * 30, n[L], { a: 'start' }) + (t > 0 ? BOX(w - 40, 47 + i * 30, 40, 18, i < 2 ? TEAL : '#fff', TEAL, 9) + T(w - 20, 60 + i * 30, i < 2 ? '✓' : '', { c: '#fff', s: 12 }) : '')).join('') + (t > 1 ? T(14 + w / 2, 153, ['1 not paid', '1 人未付'][L], { w: 800, c: RED }) : '')
      + T(234, 60, [`Step ${t + 1}`, `第 ${t + 1} 步`][L], { s: 24, w: 800, c: RED }) + T(236, 90, say[t][L], { s: 13, w: 700 }) + T(236, 118, ['test it, save it', '测试，保存'][L], { s: 13, c: TEAL });
  } },
  taste: { slide: ['Take things away', '拿掉多余的'], min: 0, max: 4, at: 0, draw(t, L) {
    const s = BOX(96, 6, 128, 140, t > 2 ? '#7d2440' : '#ffe27a', INK, 2), star = (x, y, c) => `<path transform="translate(${x} ${y})" d="M0-11l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="${c}"/>`;
    return s + (t < 1 ? star(112, 24, RED) + star(208, 26, TEAL) + star(112, 128, '#7a4fb0') + star(208, 126, RED) : '') + (t < 2 ? BOX(104, 88, 112, 16, TEAL, 'none', 0) + T(160, 101, ['BEST! No.1! WOW!', '最好！第一！哇！'][L], { c: '#fff', s: 12, w: 800 }) : '') + (t < 3 ? T(160, 122, ['Call now, open daily', '立刻来电，天天营业'][L], { s: 11, c: RED }) : '')
      + (t > 2 ? DOT(160, 88, 27, GOLD) + `<path d="M141 84h38l-5 22h-28z" fill="#fff3dc"/><path d="M152 78q-5-7 0-13M166 78q-5-7 0-13" stroke="#fff3dc" stroke-width="2.500" fill="none"/>` : `<path d="M141 56h38l-5 22h-28z" fill="${INK}"/>`) + T(160, t > 2 ? 40 : 46, ['Tea, slowly.', '慢慢喝茶'][L], { s: t > 2 ? 20 : 17, w: 800, c: t > 2 ? '#fff3dc' : INK })
      + (t === 4 ? T(160, 134, ['Lane 3', '三巷'][L], { c: GOLD, s: 12 }) : '') + T(160, 165, [['Shouting', '在大喊'], ['Still busy', '还是很乱'], ['Calmer', '安静一点'], ['One idea', '只剩一个想法'], ['Now you remember it', '现在记得住了']][t][L], { w: 800, s: 16, c: t > 2 ? TEAL : RED });
  } },
  explain: { slide: ['Cut it down', '再删短一点'], min: 0, max: 3, at: 0, draw(t, L) {
    const S = [[['We leverage AI-powered', 'automation to optimise your', 'end-to-end booking workflow', 'and maximise engagement.'], ['我们利用人工智能自动化', '技术，全面优化您的端到端', '预约流程，', '并最大化客户参与度。']], [['We use AI to make', 'your booking process', 'better and faster.'], ['我们用 AI 让您的', '预约流程更好更快。']], [['Customers can book', 'at midnight. You sleep.'], ['客人半夜也能预约，', '你照样睡觉。']], [['Never miss a booking.'], ['不再漏掉预约。']]][t][L], n = L ? S.join('').replace(/[，。]/g, '').length : S.join(' ').split(' ').length;
    return BOX(10, 8, 230, 112, '#fff', INK) + S.map((x, i) => T(24, 64 - (S.length - 1) * 12 + 5 + i * 24, x, { a: 'start', s: t > 1 ? 18 : 15, w: t > 1 ? 800 : 500 })).join('') + `<path d="M40 119l0 18 18-18z" fill="#fff" stroke="${INK}" stroke-width="1.6"/><path d="M41 118h16" stroke="#fff" stroke-width="3"/>` + T(280, 64, n, { s: 36, w: 800, c: RED }) + T(280, 86, ['words', '个字'][L]) + T(190, 160, [['Nobody remembers this', '没有人会记得'], ['Clear, but forgettable', '清楚，但容易忘'], ['Now I can picture it', '现在有画面了'], ['They will repeat it for you', '别人会替你传开']][t][L], { w: 800, s: 15, c: t > 1 ? TEAL : RED });
  } },
  learnfast: { slide: ['How many times you test yourself', '自己考自己几次'], min: 0, max: 4, at: 1, draw(t, L) {
    const R = [3, 10, 30, 60].slice(0, t), X = d => 26 + d * 3.1, Y = m => 132 - m * 112; let last = 0, st = 6, pts = []; const mem = d => Math.exp(-(d - last) / st);
    for (let d = 0; d <= 90; d++) { pts.push(X(d).toFixed(1) + ',' + Y(mem(d)).toFixed(1)); if (R.includes(d)) { last = d; st *= 2.6; pts.push(X(d).toFixed(1) + ',' + Y(1)); } }
    return LN(26, 132, 306, 132) + LN(26, 14, 26, 132) + `<polyline points="${pts.join(' ')}" fill="none" stroke="${RED}" stroke-width="3.500" stroke-linejoin="round"/>` + R.map(d => DOT(X(d), Y(1), 6, GOLD, `stroke="${INK}"`)).join('') + T(30, 149, ['today', '今天'][L], { a: 'start', s: 12 }) + T(306, 149, ['90 days', '90 天'][L], { a: 'end', s: 12 }) + T(160, 167, [`Still there after 90 days: ${Math.round(mem(90) * 100)}% (illustration)`, `90 天后还记得：${Math.round(mem(90) * 100)}%（示意图）`][L], { w: 800, c: RED });
  } },
  finish: { slide: ['Projects at the same time', '同时做几个项目'], min: 1, max: 5, at: 3, draw(t, L) {
    const C = [RED, GOLD, TEAL, '#7d2440', SOFT], c = 27, row = (y, f) => Array.from({ length: 10 }, (_, i) => { const k = f(i); return BOX(20 + i * 28, y, c, 24, k < 0 ? '#f3e2c6' : C[k], 'none', 3); }).join('');
    return T(20, 22, ['A bit of each, every week', '每周每个都做一点'][L], { a: 'start' }) + row(30, i => i < 2 * t ? i % t : -1) + T(20, 86, ['One, then the next', '做完一个再做下一个'][L], { a: 'start' }) + row(94, i => i < 2 * t ? i / 2 | 0 : -1) + T(160, 144, t < 2 ? ['First one finished in week 2', '第一个在第 2 周完成'][L] : [`First one finished: week ${t + 1} vs week 2`, `第一个完成：第 ${t + 1} 周对第 2 周`][L], { w: 800, s: 16, c: RED }) + T(160, 164, ['Example: each project needs 2 weeks', '举例：每个项目需要 2 周'][L], { s: 12, c: SOFT });
  } },
});
