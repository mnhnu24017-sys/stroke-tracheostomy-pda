// Bilingual content data for the PDA interactive web.
const CONTENT = {
  brand: {
    zh: "陪伴您做决定",
    en: "A Companion for Your Decision",
  },
  cover: {
    kicker: { zh: "脑卒中患者气管切开 · 代理决策辅助工具", en: "Shared Decision Aid for Tracheostomy" },
    title: {
      zh: ["写给正在为家人做决定的", "您"],
      en: ["A gentle guide for anyone making a medical decision", "on behalf of someone they love"],
    },
    sub: {
      zh: "我们理解，此刻的您可能正在经历一段艰难的时光。这份手册不是考试，没有标准答案——它只是陪您一起，慢慢想清楚。",
      en: "We understand this is a hard moment. This booklet is not a test; it is a companion.",
    },
    meta: [
      { zh: "5 个部分 · 约 20 分钟", en: "5 Chapters · ~20 min" },
      { zh: "随时可以停下来", en: "Pause whenever you need" },
      { zh: "不需要一次读完", en: "Return as often as you like" },
    ],
  },
  chapters: [
    { id: "p1", num: "Ⅰ", zh: "认识您的处境", en: "Where you are" },
    { id: "p2", num: "Ⅱ", zh: "了解气管切开", en: "Understanding the choice" },
    { id: "p3", num: "Ⅲ", zh: "明确什么是重要的", en: "What matters most" },
    { id: "p4", num: "Ⅳ", zh: "情感支持", en: "Caring for yourself" },
    { id: "p5", num: "Ⅴ", zh: "准备做出决定", en: "Ready to decide" },
  ],

  // ------ PART 1 ------
  p1: {
    intro: {
      zh: "这一部分帮您了解当前的处境、您的角色，以及您拥有的时间。",
      en: "This chapter helps you understand the situation, your role, and the time you have.",
    },
    s11: {
      num: "1.1",
      title: { zh: "为什么会面临这个决定？", en: "Why are you facing this decision?" },
      body: [
        "您的家人因为脑卒中（也叫中风）住进了医院。脑卒中会影响大脑控制身体的能力，有时候会让人暂时无法自己呼吸。",
        "现在，您的家人正在通过一根插在嘴里的管子（叫气管插管）连接呼吸机，帮助他呼吸。但这根管子不能在嘴里放太久，时间长了会损伤喉咙和嘴巴。",
        "如果医生判断您的家人短期内还不能自己呼吸，就会建议做气管切开手术——在脖子上开一个小口，把呼吸管换到那里，这样可以更安全地帮助他呼吸更长时间。",
      ],
      pull: {
        zh: "简单来说：气管切开是把帮助呼吸的管子从嘴里换到脖子上，让患者可以更舒适、更安全地继续接受呼吸支持。",
        en: "In short: tracheostomy moves the breathing tube from the mouth to a small opening in the neck — gentler, safer, for longer support.",
      },
    },
    s12: {
      num: "1.2",
      title: { zh: "为什么需要您来做这个决定？", en: "Why you?" },
      body: [
        "因为脑卒中的影响，您的家人现在可能无法清醒地表达自己的想法。在这种情况下，最了解他、最关心他的人——也就是您——需要帮助他做出这个决定。",
        "这不是要您替他决定生或死，而是要您站在他的角度，想一想：如果他能说话，他会希望怎么做？您是在帮他表达他的意愿，而不是在替他做主。",
      ],
      quote: { zh: "这是一件充满爱的事情。", en: "This is an act of love." },
    },
    s13: {
      num: "1.3",
      title: { zh: "您有时间慢慢考虑", en: "You have time" },
      body: [
        "这个决定虽然重要，但通常不是紧急到必须立刻做出的。医生会根据您家人的具体情况，告诉您大概有多少时间来考虑。一般来说，您会有几天的时间。",
      ],
      bullets: [
        { zh: "仔细阅读这份手册", en: "Read this booklet at your own pace" },
        { zh: "和家人商量", en: "Talk it through with family" },
        { zh: "把您的疑问记下来，找医生护士解答", en: "Write down questions for the team" },
        { zh: "给自己一些时间消化这些信息", en: "Give yourself time to absorb" },
      ],
    },
    s14: {
      num: "1.4",
      title: { zh: "先了解一下您现在的状态", en: "A gentle self-check" },
      intro: { zh: "下面几个问题可以帮您了解自己目前的想法。这不是测试，只是帮您整理思绪。", en: "A few questions to settle your thoughts. Not a test." },
      qs: [
        { id: "know", zh: "我对气管切开这件事了解吗？", en: "Do I understand what a tracheostomy is?",
          opts: [{v:3, zh:"很了解", en:"Yes"},{v:2, zh:"有一些了解", en:"Some"},{v:1, zh:"不太了解", en:"Not much"},{v:0, zh:"完全不了解", en:"No"}] },
        { id: "risks", zh: "我知道各个选项的好处和风险吗？", en: "Do I know the benefits and risks of each option?",
          opts: [{v:3, zh:"清楚", en:"Clear"},{v:2, zh:"大概知道", en:"Somewhat"},{v:1, zh:"不太清楚", en:"Not really"},{v:0, zh:"完全不知道", en:"No"}] },
        { id: "wish", zh: "我清楚家人可能会希望怎么做吗？", en: "Do I sense what my loved one would want?",
          opts: [{v:3, zh:"清楚", en:"Clear"},{v:2, zh:"大概知道", en:"Somewhat"},{v:1, zh:"不太清楚", en:"Not really"},{v:0, zh:"完全不知道", en:"No"}] },
        { id: "pressure", zh: "我对做这个决定感到有压力吗？", en: "How much pressure do I feel?",
          opts: [{v:0, zh:"非常有压力", en:"A great deal"},{v:1, zh:"有一些压力", en:"Some"},{v:2, zh:"压力不大", en:"A little"},{v:3, zh:"没有压力", en:"None"}] },
        { id: "regret", zh: "我担心做出让自己后悔的决定吗？", en: "Am I afraid of regret?",
          opts: [{v:0, zh:"非常担心", en:"Very"},{v:1, zh:"有些担心", en:"Somewhat"},{v:2, zh:"不太担心", en:"Not much"},{v:3, zh:"不担心", en:"No"}] },
      ],
    },
  },

  // ------ PART 2 ------
  p2: {
    intro: { zh: "了解您的家人正在经历什么，以及可供选择的路径。", en: "What is happening, and what paths are possible." },
    s21: {
      num: "2.1",
      title: { zh: "什么是脑卒中？", en: "What is a stroke?" },
      body: [
        "脑卒中，老百姓常说的中风，是因为大脑的血管出了问题——要么是血管堵住了（脑梗死），要么是血管破裂出血了（脑出血）。",
        "大脑是我们身体的指挥中心，控制着我们的思考、说话、活动，也控制着呼吸。当脑卒中比较严重时，大脑可能暂时无法正常指挥身体。",
        "好消息是，大脑有一定的恢复能力。有些患者经过治疗和康复，可以逐渐恢复一部分功能。但恢复需要时间，每个人的情况也不一样。",
      ],
      symptoms: [
        { zh: "意识不清醒", en: "Altered consciousness" },
        { zh: "无法说话或回应", en: "Cannot speak or respond" },
        { zh: "无法自主呼吸", en: "Cannot breathe alone" },
        { zh: "吞咽困难", en: "Difficulty swallowing" },
      ],
    },
    s22: {
      num: "2.2",
      title: { zh: "气管切开是怎么回事？", en: "How the procedure works" },
      body: [
        "气管切开是一个小手术。医生会在脖子前面靠下的位置开一个小切口（大约 2–3 厘米），然后在气管上开一个小孔，放入一根短管子，连接呼吸机。",
        "手术是在麻醉下进行的，患者不会感到疼痛。整个手术通常需要 20–40 分钟。",
      ],
      facts: [
        { label: { zh: "切口大小", en: "Incision" }, value: "2–3 cm" },
        { label: { zh: "手术时长", en: "Duration" }, value: "20–40 min" },
        { label: { zh: "麻醉", en: "Anesthesia" }, value: { zh: "全程镇静", en: "Sedated" } },
      ],
    },
    s23: {
      num: "2.3",
      title: { zh: "您现在面临的选择", en: "Your options" },
      note: { zh: "不是所有选择都适合每一位患者。请和医生确认哪些选项适合您的家人。", en: "Not every option suits every patient. Please confirm with the medical team." },
      options: [
        { letter: "A",
          name: { zh: "早期气管切开", en: "Early tracheostomy" },
          when: { zh: "插管后约 7 天", en: "~7 days after intubation" },
          body: { zh: "适合医生判断短期内难以脱离呼吸机的患者。可减少口腔插管带来的问题，可能让患者更舒适。", en: "For patients unlikely to wean from the ventilator soon. Reduces oral-tube complications; may improve comfort." },
          pros: [{zh:"减少口腔和喉咙损伤",en:"Less oral/throat injury"},{zh:"更早开始康复训练",en:"Earlier rehabilitation"},{zh:"可能更早离开 ICU",en:"Possibly earlier ICU discharge"}],
          cons: [{zh:"需要手术",en:"Requires surgery"},{zh:"如果后期自行好转，可能本可避免",en:"May be avoidable if patient recovers quickly"}],
        },
        { letter: "B",
          name: { zh: "传统时机气管切开", en: "Standard timing" },
          when: { zh: "插管后 10–14 天", en: "10–14 days after intubation" },
          body: { zh: "医生会继续观察病情变化。有些患者可能在这段时间好转，就不需要做气管切开了。", en: "The team keeps observing. Some patients improve enough to avoid the surgery altogether." },
          pros: [{zh:"有机会避免手术",en:"Chance to avoid surgery"},{zh:"更充分的观察期",en:"Longer observation"}],
          cons: [{zh:"口腔插管时间延长带来的风险",en:"Risks of prolonged oral intubation"},{zh:"患者不适感可能更多",en:"More discomfort"}],
        },
        { letter: "C",
          name: { zh: "不做气管切开", en: "Comfort-focused care" },
          when: { zh: "—", en: "—" },
          body: { zh: "选择不进行气管切开，把治疗重点放在减轻患者的不适、让他尽量舒适上。这意味着接受疾病的自然进程。", en: "Choose not to proceed; focus shifts to comfort. This accepts the natural course of illness." },
          pros: [{zh:"避免手术和长期依赖",en:"Avoids surgery and long dependence"},{zh:"以舒适为中心",en:"Prioritizes comfort"},{zh:"尊重患者意愿时可行",en:"Honors prior wishes"}],
          cons: [{zh:"接受自然进程",en:"Accepts natural course"},{zh:"情感上可能非常艰难",en:"Emotionally very difficult"}],
        },
        { letter: "D",
          name: { zh: "气管切开 + 观察期", en: "Time-limited trial" },
          when: { zh: "先做，设定观察期限", en: "Do it, then review" },
          body: { zh: "先进行气管切开，同时和医疗团队约定一个观察期（比如 1–2 个月）。在这段时间内积极治疗和康复，定期评估病情变化。", en: "Proceed now, but agree with the team on a review period (e.g. 1–2 months) with active rehab and regular re-evaluation." },
          pros: [{zh:"给恢复留出机会",en:"Gives recovery a chance"},{zh:"为后续决定留有余地",en:"Keeps future options open"}],
          cons: [{zh:"仍需手术",en:"Surgery still required"},{zh:"观察期结束后可能需要再次决策",en:"May need another decision later"}],
        },
      ],
    },
    s24: {
      num: "2.4",
      title: { zh: "好处 与 风险", en: "Benefits & Risks" },
      intro: { zh: "了解这些可以帮您做出更明智的选择。", en: "Seeing them side by side can help." },
      good: [
        { zh: "比口腔插管更舒适，患者痛苦更少", en: "More comfortable than oral intubation" },
        { zh: "方便清理呼吸道的痰液", en: "Easier airway suctioning" },
        { zh: "降低口腔、喉咙损伤的风险", en: "Lower risk of mouth/throat injury" },
        { zh: "可能减少肺部感染的机会", en: "May reduce lung infections" },
        { zh: "患者更容易进行康复锻炼", en: "Easier rehabilitation" },
        { zh: "病情稳定后可能更早离开 ICU", en: "Possibly earlier ICU discharge" },
      ],
      risks: [
        { zh: "手术风险：出血、感染等（发生率较低）", en: "Surgical risks: bleeding, infection (uncommon)" },
        { zh: "脖子上会有一个切口和管子", en: "A visible stoma and tube on the neck" },
        { zh: "初期无法正常说话", en: "Cannot speak normally at first" },
        { zh: "需要每天护理和清洁", en: "Daily care required" },
        { zh: "少数人可能长期无法拔管", en: "Some may never be decannulated" },
        { zh: "不能保证患者一定能恢复", en: "No guarantee of recovery" },
      ],
    },
    s25: {
      num: "2.5",
      title: { zh: "您可能想知道的问题", en: "Things you may be wondering" },
      faqs: [
        { q: { zh: "气管切开手术疼吗？", en: "Will the surgery hurt?" },
          a: { zh: "手术是在麻醉下进行的，患者不会感到疼痛。术后可能会有一些不适，医生会给予适当的处理。", en: "It is done under anesthesia; the patient feels no pain. Post-op discomfort is managed by the team." } },
        { q: { zh: "气管切开后还能说话吗？", en: "Will my loved one be able to speak?" },
          a: { zh: "刚做完时因为空气不经过声带，无法正常说话。但随着病情恢复，部分患者可以通过特殊的说话装置恢复语言交流。", en: "Not at first — air bypasses the vocal cords. With recovery, special speaking valves may restore speech." } },
        { q: { zh: "气管切开后还能吃东西吗？", en: "Can they eat?" },
          a: { zh: "这取决于患者的吞咽功能恢复情况。有些患者可以慢慢恢复经口吃饭，有些可能需要通过管子来进食。医生会根据具体情况评估。", en: "It depends on swallowing recovery. Some return to eating; some need tube feeding. The team will assess." } },
        { q: { zh: "气管切开后能出院吗？", en: "Can they be discharged?" },
          a: { zh: "可以的。当患者病情稳定后，即使还带着气管切开管，也可以出院。出院前，护士会教您怎么在家护理。", en: "Yes, once stable. Nurses will teach you home care before discharge." } },
        { q: { zh: "气管切开管可以拔掉吗？", en: "Can the tube be removed later?" },
          a: { zh: "如果患者恢复了自主呼吸的能力，经过医生评估后，是可以把管子拔掉的。拔管后脖子上的小口通常会慢慢自己长好。", en: "Yes, if they regain independent breathing. The opening usually heals on its own." } },
        { q: { zh: "做了气管切开，如果没好转怎么办？", en: "What if they don’t improve?" },
          a: { zh: "您可以随时和医疗团队讨论，调整治疗方案。做了气管切开并不意味着必须无限期地维持，后续可以根据病情变化做出新的决定。", en: "You can always revisit the plan with the team. Proceeding does not commit you forever." } },
      ],
    },
  },

  // ------ PART 3 ------
  p3: {
    intro: { zh: "这一部分可能是最难的，但也是最重要的。", en: "This may be the hardest chapter, and the most important." },
    s31: {
      num: "3.1",
      title: { zh: "回忆您的家人", en: "Remembering them" },
      intro: { zh: "这些问题是帮您回忆和思考的。您可以在心里默想，也可以和其他家人聊聊——不需要写下答案。", en: "These are gentle prompts. You may think them silently, or talk with family. Nothing needs to be written down." },
      groups: [
        { title: { zh: "关于他生病前的生活", en: "Before the illness" },
          qs: [
            { zh: "他平时最喜欢做什么？什么事情让他开心？", en: "What did they love doing? What made them happy?" },
            { zh: "他是一个什么样的人？独立、要强，还是随和、知足？", en: "What kind of person are they — independent, easy-going?" },
            { zh: "他的身体状况怎么样？平时活动能力如何？", en: "How was their health and activity before?" },
          ] },
        { title: { zh: "关于他对医疗的态度", en: "Their view of medicine" },
          qs: [
            { zh: "他平时对医院、看病的态度是怎样的？", en: "How did they feel about hospitals?" },
            { zh: "他以前有没有说过'如果我生重病了，希望怎样'这类话？", en: "Have they ever said what they would want if seriously ill?" },
            { zh: "他对身边其他生过重病的亲友是什么态度？", en: "How did they respond to others' serious illness?" },
          ] },
        { title: { zh: "试着站在他的角度想", en: "Standing in their shoes" },
          qs: [
            { zh: "如果他知道活着可能需要长期依赖机器和他人照顾，他会怎么想？", en: "If they knew life might mean long dependence on machines and others — how would they feel?" },
            { zh: "对他来说，什么样的生活是有意义的？什么是他无法接受的？", en: "What makes life meaningful to them? What would feel unacceptable?" },
          ] },
      ],
    },
    s32: {
      num: "3.2",
      title: { zh: "关于生活质量的思考", en: "Quality of life" },
      intro: { zh: "请根据您对他的了解来勾选。可以多选，也可以完全不选。", en: "Select based on what you know about them. Choose any, or none." },
      good: {
        heading: { zh: "可以接受的状态", en: "Acceptable to them" },
        items: [
          { zh: "能认出家人", en: "Can recognize family" },
          { zh: "能用眼神、表情或简单动作与家人交流", en: "Can communicate by eyes / gestures" },
          { zh: "能自己吃东西（不需要鼻饲管）", en: "Can eat by mouth" },
          { zh: "能坐起来或下床活动", en: "Can sit or move" },
          { zh: "能回家居住", en: "Can live at home" },
          { zh: "只要活着就好", en: "Simply being alive is enough" },
        ],
      },
      risk: {
        heading: { zh: "难以接受的状态", en: "Hard to accept" },
        items: [
          { zh: "完全无法与家人交流", en: "Cannot communicate at all" },
          { zh: "完全依赖他人照顾日常生活", en: "Complete dependence for daily care" },
          { zh: "长期住在医院或护理机构", en: "Long-term hospitalization" },
          { zh: "需要持续依赖呼吸机维持生命", en: "Permanent ventilator dependence" },
          { zh: "无法自己吃东西，需要长期使用鼻饲管", en: "Long-term tube feeding" },
        ],
      },
      priority: {
        heading: { zh: "在延长生命 与 生活质量 之间，您认为家人会更看重：", en: "Between length of life and quality of life, they would value:" },
        opts: [
          { id: "length", zh: "更看重延长生命，即使生活质量受影响", en: "Length of life, even if quality suffers" },
          { id: "both", zh: "两者同样重要", en: "Both equally" },
          { id: "quality", zh: "更看重生活质量，不希望仅仅是活着", en: "Quality of life — not merely surviving" },
          { id: "unsure", zh: "不确定", en: "Unsure" },
        ],
      },
    },
    s33: {
      num: "3.3",
      title: { zh: "家庭的实际情况", en: "Your family's reality" },
      intro: { zh: "这不是'金钱和生命哪个重要'——而是要确保您做出的决定是可以长期坚持的。", en: "This is not 'money vs. life.' It is about making a decision your family can truly sustain." },
      rows: [
        { id: "care", q: { zh: "如果需要长期照护，家庭能承担吗？", en: "Can your family sustain long-term care?" },
          opts: [{v:"able",zh:"能够承担",en:"Yes"},{v:"hard-ok",zh:"有困难但可克服",en:"Hard, but manageable"},{v:"hard",zh:"困难较大",en:"Very hard"},{v:"no",zh:"无法承担",en:"No"},{v:"unsure",zh:"不确定",en:"Unsure"}] },
        { id: "money", q: { zh: "家庭对治疗和照护费用的承受能力？", en: "Financial capacity for treatment and care?" },
          opts: [{v:"ok",zh:"可以承受",en:"Manageable"},{v:"press-ok",zh:"有压力但可承受",en:"Tight but possible"},{v:"press",zh:"压力较大",en:"Heavy strain"},{v:"no",zh:"难以承受",en:"Unsustainable"},{v:"unsure",zh:"不确定",en:"Unsure"}] },
        { id: "agree", q: { zh: "主要家庭成员对这个决定的看法一致吗？", en: "Do family members agree?" },
          opts: [{v:"agree",zh:"一致",en:"Aligned"},{v:"mostly",zh:"基本一致",en:"Mostly"},{v:"some",zh:"有些分歧",en:"Some disagreement"},{v:"big",zh:"分歧较大",en:"Major disagreement"}] },
      ],
      note: { zh: "如果家庭经济或照护能力有困难，并不意味着您'不孝'或'不爱家人'。勉强做出无法长期维持的决定，反而可能让整个家庭都陷入困境。诚实地面对现实，是负责任的表现。", en: "Struggling financially or logistically does not mean you love them less. A decision you cannot sustain may harm everyone. Honesty is a form of care." },
    },
  },

  // ------ PART 4 ------
  p4: {
    intro: { zh: "照顾好您自己，才能更好地帮助家人。", en: "Care for yourself, so you can care for them." },
    s41: {
      num: "4.1",
      title: { zh: "您现在可能有的感受", en: "What you may be feeling" },
      intro: { zh: "作为代理决策者，您可能正在经历各种复杂的情绪。请相信，这些感受都是正常的。", en: "As a surrogate decision-maker, many emotions may arise. All of them are normal." },
      emotions: [
        { zh: "焦虑、担心", en: "Anxious", body: { zh: "不知道该怎么决定，担心做错选择。", en: "Unsure how to decide; afraid of a wrong choice." } },
        { zh: "悲伤、难过", en: "Sorrowful", body: { zh: "看到家人生病，心里很难受。", en: "Heartbroken watching them ill." } },
        { zh: "内疚、自责", en: "Guilty", body: { zh: "觉得自己应该早点发现，或照顾得更好。", en: "Feeling you should have noticed sooner, or cared better." } },
        { zh: "无助、挫败", en: "Helpless", body: { zh: "想帮忙却不知道能做什么。", en: "Wanting to help without knowing how." } },
        { zh: "疲惫、压力大", en: "Exhausted", body: { zh: "又要照顾病人，又要做决定，身心俱疲。", en: "Caregiving and deciding at once — worn thin." } },
        { zh: "麻木、不真实感", en: "Numb", body: { zh: "有时候觉得这一切不像是真的。", en: "It doesn’t quite feel real." } },
      ],
      quote: { zh: "您不是在决定家人的生死。您是在帮助他表达他自己可能的意愿。", en: "You are not deciding whether they live or die. You are helping voice what they would have wished." },
    },
    s42: {
      num: "4.2",
      title: { zh: "如果您需要帮助", en: "When you need help" },
      rows: [
        { when: { zh: "需要更多时间考虑", en: "Need more time" },
          then: { zh: "告诉医生您需要多想想。问清楚还有多少时间，不要勉强自己马上决定。", en: "Tell the team you need to think. Ask how much time you have. Don’t rush yourself." } },
        { when: { zh: "家人意见不一致", en: "Family disagrees" },
          then: { zh: "可以请医生或护士组织一次家庭会议，一起听病情介绍，当面讨论。", en: "Ask for a family meeting with the clinical team so everyone hears the same information." } },
        { when: { zh: "想听听其他医生的意见", en: "Want a second opinion" },
          then: { zh: "这是您的权利。可以请医院安排会诊，或咨询其他医院的专家。", en: "It is your right. Ask for a consultation or seek another hospital's expertise." } },
        { when: { zh: "情绪快撑不住了", en: "Emotionally overwhelmed" },
          then: { zh: "请告诉护士或医生。医院通常有社工或心理咨询师可以提供帮助。", en: "Tell the ward. Hospitals often have social workers or counselors." } },
      ],
      hotlines: [
        { number: "12356", label: { zh: "全国心理援助热线 · 24 小时", en: "National Psychological Assistance · 24/7" } },
        { number: "400-161-9995", label: { zh: "希望 24 热线 · 24 小时", en: "Hope 24 Hotline · 24/7" } },
      ],
      hotlineFoot: { zh: "电话那头会有专业的人倾听您、陪伴您。您不需要独自扛着。", en: "Someone trained is waiting to listen. You do not have to carry this alone." },
    },
    s43: {
      num: "4.3",
      title: { zh: "照顾好自己", en: "Care for yourself" },
      items: [
        { zh: "尽量保证基本的吃饭和休息", en: "Eat. Rest, even briefly." },
        { zh: "找信任的人倾诉您的感受", en: "Speak to someone you trust" },
        { zh: "不要独自承担所有压力，让其他家人分担", en: "Share the weight with family" },
        { zh: "允许自己有脆弱的时刻", en: "Let yourself be fragile sometimes" },
        { zh: "如果感到难以承受，可以寻求专业的心理支持", en: "Seek professional support if it becomes too much" },
      ],
    },
    s44: {
      num: "4.4",
      title: { zh: "可能用得上的资源", en: "Resources you may need" },
      rows: [
        { name: { zh: "医保报销", en: "Medical insurance" }, body: { zh: "气管切开手术和住院费用大部分可以医保报销，具体比例因地区和医保类型而异。", en: "Most costs are covered by insurance; details vary by region." } },
        { name: { zh: "医疗救助", en: "Medical aid" }, body: { zh: "拨打 12345 政务服务热线咨询民政救助、低保、大病救助等政策；也可向医院社工了解慈善救助项目。", en: "Dial 12345 for welfare programs, or speak with hospital social workers about charity aid." } },
        { name: { zh: "长期照护机构", en: "Long-term care" }, body: { zh: "包括康复医院、护理院、养老机构等。可拨打 12320 卫生健康热线。", en: "Rehab hospitals, nursing homes. Dial 12320 for guidance." } },
        { name: { zh: "居家护理服务", en: "Home care" }, body: { zh: "部分地区有上门护理服务，可帮助家属在家照护患者。", en: "Some regions offer home visits for ongoing patient care." } },
        { name: { zh: "康复服务", en: "Rehabilitation" }, body: { zh: "脑卒中患者通常需要康复治疗。出院前可请医生转介到康复科或康复医院。", en: "Stroke patients usually need rehab. Ask for a referral before discharge." } },
      ],
    },
  },

  // ------ PART 5 ------
  p5: {
    intro: { zh: "整理您的思路，准备与医疗团队沟通。", en: "Collect your thoughts. Prepare to talk with the team." },
    s51: {
      num: "5.1",
      title: { zh: "您准备好了吗？", en: "Are you ready?" },
      rows: [
        { id: "info", zh: "我已了解各个选项及其利弊", en: "I understand each option, its benefits, its risks" },
        { id: "wish", zh: "我已思考过家人可能的意愿", en: "I have considered what my loved one would want" },
        { id: "family", zh: "我已考虑过家庭的实际情况", en: "I have considered our family's reality" },
        { id: "lean", zh: "我对目前倾向的选择感到基本安心", en: "I feel reasonably settled about my current leaning" },
        { id: "talk", zh: "我知道接下来该和医生沟通什么", en: "I know what I need to discuss with the team" },
      ],
    },
    s52: {
      num: "5.2",
      title: { zh: "与医疗团队沟通清单", en: "Questions for the team" },
      intro: { zh: "勾选 ✓ 表示已经了解；标 ? 表示需要重点询问。", en: "Mark ✓ if answered. Mark ? if you want to ask." },
      groups: [
        { title: { zh: "关于患者目前的病情", en: "Current condition" },
          qs: [
            "患者现在的病情有多严重？",
            "他现在的意识状态怎么样？有可能好转吗？",
            "他的呼吸功能怎么样？能脱离呼吸机吗？",
            "除了呼吸问题，还有哪些需要担心的情况？",
            "整体来看，他的病情是在好转、稳定还是恶化？",
          ] },
        { title: { zh: "关于气管切开手术", en: "About the procedure" },
          qs: [
            "为什么医生建议做气管切开？",
            "如果不做气管切开，还有别的办法吗？",
            "手术有什么风险？发生的可能性大吗？",
            "手术由谁来做？在哪里做？",
            "早一点做和晚一点做有什么区别？",
            "我们还有多少时间来考虑？",
          ] },
        { title: { zh: "关于气管切开后的情况", en: "After the procedure" },
          qs: [
            "做了气管切开后，患者恢复的可能性有多大？",
            "气管切开后，大概还要住院多久？",
            "气管切开后，患者还能说话吗？能吃东西吗？",
            "气管切开后，患者的生活质量可能会怎样？",
            "气管切开的管子以后可以拔掉吗？需要什么条件？",
            "如果做了之后病情没有好转，后面怎么办？",
          ] },
        { title: { zh: "关于出院后的照护", en: "After discharge" },
          qs: [
            "出院后需要怎么照顾？家属需要学什么技能？",
            "出院后需要什么设备或耗材？",
            "多久需要回医院复查一次？",
            "在家遇到紧急情况怎么办？",
            "有没有上门护理服务可以用？",
            "如果家里没法照顾，可以去什么机构？",
          ] },
        { title: { zh: "关于费用", en: "Costs" },
          qs: [
            "气管切开手术大概要多少钱？",
            "住院期间的费用大概是多少？",
            "哪些费用可以用医保报销？",
            "出院后长期照护大概要花多少钱？",
            "有没有医疗救助或补贴政策？",
          ] },
        { title: { zh: "关于选择不做气管切开", en: "If choosing comfort-focused care" },
          qs: [
            "如果不做气管切开，接下来会怎样？",
            "不做的话，患者还能维持多长时间？",
            "怎样让患者尽量舒适、不受罪？",
            "这个决定做出后，还可以改变主意吗？",
          ] },
      ],
    },
    s53: {
      num: "5.3",
      title: { zh: "您可以告诉医生的信息", en: "What you can share with the team" },
      items: [
        "家人以前说过的关于生病、治疗的想法",
        "我对家人价值观和生活态度的了解",
        "家人生病前的生活状态和活动能力",
        "我们家庭的照护能力（时间、人手）",
        "我们家庭的经济承受能力",
        "家庭成员之间是否有不同意见",
        "我目前倾向的选择",
        "我目前最担心的事情",
      ],
    },
    s54: {
      num: "5.4",
      title: { zh: "做出决定之后", en: "After the decision" },
      proceed: {
        heading: { zh: "如果您决定进行气管切开", en: "If you proceed with tracheostomy" },
        items: [
          "医生会安排手术时间，向您详细说明手术过程",
          "您需要签署知情同意书",
          "术后医疗团队会继续观察和治疗",
          "出院前护士会教您气管切开的日常护理方法",
        ],
      },
      decline: {
        heading: { zh: "如果您决定不进行气管切开", en: "If you choose comfort-focused care" },
        items: [
          "医疗团队会与您讨论后续的照护方案",
          "重点会放在让患者舒适、减轻痛苦上",
          "医疗团队会继续陪伴和支持您",
        ],
      },
      remind: { zh: "医疗决策不是一成不变的。如果以后病情发生变化，或您有了新的想法，随时可以和医疗团队沟通，重新评估。", en: "Medical decisions are not fixed. If things change — or you change — you can always revisit the plan." },
    },
  },

  // ------ Closing ------
  closing: {
    title: { zh: "写在最后", en: "A closing note" },
    body: [
      "感谢您读完这份手册。我们知道，这段时间对您来说非常艰难。",
      "无论您最终做出什么决定，只要是基于对家人的了解、基于您对他的爱、基于您认真的思考——那就是一个好的决定。",
      "没有人能预知未来，我们只能在当下做出我们认为最好的选择。请相信自己，也请照顾好自己。",
      "您不是一个人在面对这一切。",
    ],
    en: [
      "Thank you for reading. We know this time is very hard.",
      "Whatever you choose — if it comes from your knowledge of them, your love, your careful thought — that is a good decision.",
      "You are not facing this alone.",
    ],
  },
};

window.CONTENT = CONTENT;
