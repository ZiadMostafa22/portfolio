/**
 * ============================================================================
 * SOCIAL MEDIA MANAGER PORTFOLIO — CENTRAL DATA FILE (EN / AR)
 * ============================================================================
 * لتعديل أي بيانات أو إضافة فيديوهات وبوستات جديدة:
 * 1) الصور: ضعي الصور داخل مجلد public/images/
 * 2) الفيديوهات (Reels): ضعي ملفات الـ MP4 داخل مجلد public/videos/
 *    واكتبي اسم الملف في حقل videoUrl (مثال: '/videos/restaurant-reel.mp4')
 *    أو ضعي رابط الريل مباشرة في externalUrl.
 * ============================================================================
 */

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const portfolioData = {
  brandMark: {
    en: 'LOGY',
    ar: 'لوجي',
  },

  profile: {
    avatar: asset('images/lojy.jpeg'),
    email: 'logingad1@gmail.com',
    phone: '01272910703',
    cvUrl: asset('logy-gad.pdf'),
    linkedinHandle: 'in/login-gad',
    linkedinUrl:
      'https://www.linkedin.com/in/login-gad-391a02327?utm_source=share_via&utm_content=profile&utm_medium=member_ios',

    en: {
      firstName: 'Logy',
      lastName: 'Gad',
      fullName: 'Logy Gad',
      status: 'Cairo, Egypt · Open to brands & agencies',
      folio: 'Social Portfolio · 2026',
      currentRole: 'Social Media Manager · Restaurants, Shops & Pages',
      roles: ['Social Media Manager', 'Reels & Content Creator', 'Campaign Strategist'],
      positioningBefore: 'I turn brand pages into ',
      positioningEm1: 'scroll-stopping feeds,',
      positioningMid: ' loyal communities, and ',
      positioningEm2: 'real daily customers.',
      scrollCue: 'Scroll — the vibe & strategy first',
      links: {
        li: 'LinkedIn',
        em: 'Email',
        cv: 'CV',
      },
      about: {
        num: '02',
        qLabel: 'Who am I?',
        titlePrefix: 'Who ',
        titleEm: 'is',
        titleSuffix: ' behind the feed',
        badgeLeft: '1.05M+ Reel Views',
        badgeRight: 'F&B & Retail Specialist',
        leadBefore: "A creative storyteller's eye, ",
        leadEm: 'driven by trends and sales.',
        rows: [
          {
            label: 'Short bio',
            text: "I'm Logy Gad, a Social Media Manager specializing in restaurants, cafés, local boutiques, and fast-growing lifestyle pages. I handle everything from content calendars and on-location Reels shoots to influencer tastings and Meta ad campaigns.",
          },
          {
            label: 'Background',
            text: 'The work in this portfolio is for local restaurant pages on Facebook: Wahet Atta Allah, Clash Burger, El-Wensh, Pizza Over, Eskimo, Broastaky, Abo Elkhier, and Dragon Burger. The seven reels together have 947.5K views.',
          },
          {
            label: 'Approach',
            text: 'Pretty feeds alone don’t pay the bills. Every Reel hook, carousel post, and story sequence I create is designed to make people feel the vibe, save the location, tag their friends, and actually visit or order.',
          },
        ],
      },
      footerTag: 'Vibe first. Growth always.',
    },

    ar: {
      firstName: 'لوجي',
      lastName: 'جاد',
      fullName: 'لوجي جاد',
      status: 'القاهرة، مصر · متاحة لإدارة الصفحات والحملات',
      folio: 'بورتفوليو السوشيال ميديا · 2026',
      currentRole: 'مديرة منصات سوشيال ميديا · مطاعم، محلات وصفحات',
      roles: ['إدارة حسابات السوشيال ميديا', 'صناعة Reels ومحتوى', 'استراتيجية الحملات'],
      positioningBefore: 'أحوّل صفحات البراندات إلى ',
      positioningEm1: 'محتوى يخطف العين،',
      positioningMid: ' مجتمع متفاعل، و ',
      positioningEm2: 'عملاء ومبيعات حقيقية.',
      scrollCue: 'اسحب للأسفل — الفكرة قبل البوست',
      links: {
        li: 'لينكدإن',
        em: 'الإيميل',
        cv: 'السيرة الذاتية',
      },
      about: {
        num: '02',
        qLabel: 'من أنا؟',
        titlePrefix: 'من ',
        titleEm: 'تقف',
        titleSuffix: ' وراء هذه الصفحات؟',
        badgeLeft: '947.5K مشاهدة على الريلز',
        badgeRight: 'متخصصة مطاعم ومحلات',
        leadBefore: 'عين إبداعية شغوفة بالتفاصيل، ',
        leadEm: 'مبنية على الترند والمبيعات.',
        rows: [
          {
            label: 'نبذة سريعة',
            text: 'أنا لوجي جاد، Social Media Manager متخصصة في إدارة حسابات المطاعم، الكافيهات، المحلات التجارية، وصفحات اللايف ستايل. أتولى الرحلة كاملة من خطة المحتوى وتصوير الـ Reels حتى إدارة التعليقات وحملات الإعلانات الممولة.',
          },
          {
            label: 'الخبرة',
            text: 'الشغل المعروض هنا لصفحات مطاعم على فيسبوك: واحة عطا الله، كلاش برجر، الونش، بيتزا أوفر، إسكيمو، بروستاكي، أبو الخير، ودراجون برجر. السبع ريلز سوا وصلوا 947.5 ألف مشاهدة.',
          },
          {
            label: 'أسلوبي',
            text: 'الشكل الحلو لوحده مش كفاية. كل Reel أو Carousel أو Story أخططه بيكون هدفه إن المتابع يحس بالروح، يعمل Save للمكان، يعمل Tag لأصحابه، ويطلب أو يزور المحل فعلاً.',
          },
        ],
      },
      footerTag: 'الروح الحلوة أولاً. والنتائج دائماً.',
    },
  },

  navigation: {
    en: [
      { id: 'about', label: 'About' },
      { id: 'think', label: 'Process' },
      { id: 'expertise', label: 'Services' },
      { id: 'work', label: 'Campaigns' },
      { id: 'showcase', label: 'Reels & Posts' },
      { id: 'contact', label: 'Contact' },
    ],
    ar: [
      { id: 'about', label: 'نبذة عني' },
      { id: 'think', label: 'أسلوب العمل' },
      { id: 'expertise', label: 'التخصصات' },
      { id: 'work', label: 'الحملات' },
      { id: 'showcase', label: 'فيديوهات وبوستات' },
      { id: 'contact', label: 'تواصل' },
    ],
  },

  think: {
    en: {
      num: '03',
      qLabel: 'How I think',
      titlePrefix: 'The ',
      titleEm: 'vibe',
      titleSuffix: ' has a strategy',
      strikeNo: '“Let’s just post 3 pretty photos a week?”',
      strikeYesBefore: '“What makes someone ',
      strikeYesSpan: 'stop, crave it,',
      strikeYesAfter: ' and visit today?”',
      steps: [
        { title: 'Brand Personality', desc: 'Defining the tone, colors, and feminine/youthful energy your page owns.' },
        { title: 'Audience Pulse', desc: 'Studying what your local diners and shoppers actually save, share, and ask in DMs.' },
        { title: 'Content Pillars', desc: 'Balancing craving visuals, behind-the-scenes stories, UGC, and irresistible offers.' },
        { title: '3-Second Hook', desc: 'Scripting Reels that grab attention in the first frame—no boring slow intros.' },
        { title: 'Shoot & Edit Rhythm', desc: 'On-site mobile/camera shooting, trendy audio, snappy pacing, and aesthetic color grading.' },
        { title: 'Community & Trends', desc: 'Replying like a real human, hopping on audio trends fast, and activating micro-creators.' },
        { title: 'Footfall & Conversions', desc: 'Boosting top-performing organic Reels into Meta Ads that bring actual table bookings & orders.' },
      ],
      venn: ['CONTENT', 'COMMUNITY', 'COMMERCE'],
      methodLabel: 'Content × Community × Commerce',
      methodText:
        'A viral video means nothing if nobody knows where your shop is or how to order. I connect creative Reels, warm community replies, and smart paid boosts so every view works for your business.',
    },
    ar: {
      num: '03',
      qLabel: 'أسلوب تفكيري',
      titlePrefix: 'الإبداع ',
      titleEm: 'المبني',
      titleSuffix: ' على خطة',
      strikeNo: '«ننزل 3 صور شكلهم حلو في الأسبوع وخلاص؟»',
      strikeYesBefore: '«إيه اللي يخلي العميل ',
      strikeYesSpan: 'يقف، يشتهي المنتج،',
      strikeYesAfter: ' ويزورك النهاردة؟»',
      steps: [
        { title: 'شخصية البراند', desc: 'تحديد الروح والألوان ونبرة الكلام القريبة من الجمهور الشبابي.' },
        { title: 'نبض الجمهور', desc: 'فهم إيه اللي بيشد عملاء المطعم أو المحل ويخليهم يعملوا Save وShare.' },
        { title: 'محاور المحتوى', desc: 'توازن ذكي بين صور تشهي، كواليس المكان، آراء العملاء، والعروض.' },
        { title: 'أول 3 ثواني (Hook)', desc: 'كتابة بداية قوية للـ Reels تشد الانتباه من أول ثانية بدون ملل.' },
        { title: 'التصوير والمونتاج', desc: 'تصوير ميداني في المكان بإضاءة حلوة، صوتيات ترند، وإيقاع سريع مبهج.' },
        { title: 'التفاعل والترندات', desc: 'ردود لطيفة في الرسائل والتعليقات، واقتناص الترندات في وقتها.' },
        { title: 'الزيارات والمبيعات', desc: 'تحويل أنجح الفيديوهات لإعلانات ممولة تجيب حجوزات وطلبات فعلية.' },
      ],
      venn: ['المحتوى', 'المجتمع', 'المبيعات'],
      methodLabel: 'المحتوى × المجتمع × المبيعات',
      methodText:
        'الفيديو اللي يجيب مشاهدات من غير ما يعرّف الناس مكانك أو يخليهم يطلبوا، مجهود ضايع. عشان كده بربط بين التصوير الجذاب، التفاعل اليومي، والإعلانات الممولة الذكية.',
    },
  },

  expertise: {
    en: {
      num: '04',
      qLabel: 'My expertise',
      titlePrefix: 'Four ',
      titleEm: 'skills,',
      titleSuffix: ' one cohesive feed',
      openLabel: 'Open playbook →',
      items: [
        {
          id: 1,
          tag: '1 / Strategy',
          title: 'Content & Feed Strategy',
          summary:
            'Growing page reach and engagement through catchy content ideas, hooks, and posts that spark real interaction.',
          bullets: [
            'Monthly Content Calendars',
            'Catchy Hooks & Engaging Copy',
            'Reach & Engagement Growth',
            'Seasonal & Offer Campaigns',
            'Competitor & Trend Audits',
          ],
          quote: 'Every post has a job: make them <b>save, share, or crave.</b>',
          how: 'I focus on boosting page reach and driving real engagement by crafting catchy, scroll-stopping posts and Reels that spark comments, shares, and saves—turning casual scrollers into active followers and customers.',
          flow: [
            ['Audit', 'Review current grid, insights & competitors'],
            ['Pillars', 'Set 4 content buckets tailored to your crowd'],
            ['Calendar', 'Plan 16–24 posts & Reels with hooks'],
            ['Visuals', 'Shot list, moodboard & shoot day'],
            ['Review', 'Monthly report & next month tweaks'],
          ],
          deliverables: [
            ['Monthly Content Calendar', 'Notion / Sheet'],
            ['Visual Moodboard & Grid Plan', 'Figma / Canva'],
            ['Captions & Hashtag Banks', 'Copy Deck'],
            ['Story Sequences & Polls', 'Daily Flow'],
          ],
          proof: [
            ['8', 'Pages in this portfolio', 'Local restaurant pages on Facebook', 1],
            ['1.05M+', 'Combined reel views', 'Across the nine Facebook reels', 2],
          ],
          tools: 'PowerPoint · Canva · Word · Meta',
        },
        {
          id: 3,
          tag: '2 / Community',
          title: 'Community & Engagement',
          summary:
            'Warm DM & comment management that turns followers into regulars.',
          bullets: [
            'Friendly DM & Comment Care',
          ],
          quote: 'Your comment section is your <b>digital storefront.</b>',
          how: 'I reply to DMs and comments in your brand’s warm personality.',
          flow: [
            ['Voice', 'Friendly reply scripts & FAQ shortcuts'],
            ['Seeding', 'Curate local micro-creators who match vibe'],
            ['Host', 'Coordinate store visits or PR boxes'],
            ['Amplify', 'Repost UGC & run interactive Story polls'],
            ['Retain', 'Turn first-timers into loyal regulars'],
          ],
          deliverables: [
            ['Creator Shortlist & Outreach', 'Tracker'],
            ['Visit / Unboxing Briefs', 'Creator Guide'],
            ['Daily Stories & Engagement', 'Live Mgmt'],
            ['Automated DM Keyword Flows', 'ManyChat'],
          ],
          proof: [
            ['2.5K', 'Dragon Burger likes', 'On the Facebook feed post', 3],
            ['449', 'El-Wensh likes', 'On the mixed-grill feed post', 3],
          ],
          tools: 'Meta · Canva · Word',
        },
        {
          id: 4,
          tag: '3 / Growth',
          title: 'Paid Social & Campaigns',
          summary:
            'Seasonal launches, grand openings, and Meta Ads boosting winning Reels to bring local foot traffic and online orders.',
          bullets: [],
          quote: 'First we test organically, then we <b>put budget behind winners.</b>',
          how: 'Instead of boosting random posts, I watch which organic Reels get the highest saves and shares, then build targeted Meta campaigns around your shop’s radius or online store to drive reservations and orders.',
          flow: [
            ['Test', 'Launch organic Reels & track retention'],
            ['Pick', 'Select top 20% highest-save creatives'],
            ['Target', 'Geo-radius & interest audiences'],
            ['Optimize', 'Swap hooks & refine offers weekly'],
            ['Report', 'Clear breakdown of spend vs. orders'],
          ],
          deliverables: [
            ['Campaign Launch Roadmap', 'Deck'],
            ['Meta Business Suite Ad Sets', 'Ads Manager'],
            ['Promo Offer Visuals & Copy', 'Ad Creatives'],
            ['Monthly Growth Scorecard', 'PDF Report'],
          ],
          proof: [
            ['9', 'Facebook reels', 'Published for client pages', 4],
            ['4', 'Feed posts', 'Dragon Burger, Pizza Over, El-Wensh & Wahet Atta Allah', 4],
          ],
          tools: 'Meta · PowerPoint · Canva',
        },
      ],
    },
    ar: {
      num: '04',
      qLabel: 'تخصصاتي',
      titlePrefix: 'أربع ',
      titleEm: 'مهارات،',
      titleSuffix: ' تصنع صفحة متكاملة',
      openLabel: 'عرض خطة العمل ←',
      items: [
        {
          id: 1,
          tag: 'A / الاستراتيجية',
          title: 'استراتيجية المحتوى والـ Feed',
          summary:
            'خطط محتوى شهرية، تنسيق بصري مبهج للـ Grid، ونبرة كلام شبابية مخصصة للمطاعم والكافيهات والمحلات.',
          bullets: [
            'خطط محتوى شهرية متكاملة',
            'تنسيق شكل الـ Instagram Grid',
            'كتابة نصوص جذابة (Copywriting)',
            'حملات المواسم والعروض',
            'تحليل المنافسين والترندات',
          ],
          quote: 'كل بوست له هدف: إما يخلي العميل <b>يحفظه، يشاركه، أو يطلبه.</b>',
          how: 'ببني خطة مخصصة لكل مطعم أو محل حسب شخصيته وجمهوره—نخطط لإطلاق المنيو الجديد، أجواء الويك إند، تجارب العملاء، والعروض الموسمية بشكل منظم ومستمر.',
          flow: [
            ['تحليل', 'مراجعة الصفحة الحالية والمنافسين'],
            ['محاور', 'تحديد 4 أنواع محتوى تناسب الجمهور'],
            ['خطة شهرية', 'جدولة 16–24 بوست وReel بأفكار واضحة'],
            ['تصوير', 'تحضير Moodboard وقائمة اللقطات'],
            ['تقييم', 'تقرير شهري وتطوير الشهر التالي'],
          ],
          deliverables: [
            ['خطة المحتوى الشهرية', 'Notion / Sheet'],
            ['تصور الشكل البصري والـ Grid', 'Canva / Figma'],
            ['نصوص البوستات والهاشتاجات', 'Copy Deck'],
            ['أفكار الستوري اليومية التفاعلية', 'Daily Flow'],
          ],
          proof: [
            ['8', 'صفحات في البورتفوليو', 'مطاعم محلية على فيسبوك', 1],
            ['947.5K', 'مجموع مشاهدات الريلز', 'على السبع فيديوهات', 2],
          ],
          tools: 'PowerPoint · Canva · Word · Meta',
        },
        {
          id: 2,
          tag: 'B / الفيديو',
          title: 'تصوير ومونتاج الـ Reels',
          summary:
            'من كتابة الـ Hook الخاطف حتى التصوير داخل المطعم أو المحل والمونتاج السريع المتناغم مع الترندات.',
          bullets: [
            'كتابة بداية قوية (Viral Hooks)',
            'تصوير ميداني للأكل والمنتجات',
            'مونتاج احترافي على CapCut',
            'فيديوهات POV وقصص قصيرة',
            'كواليس المكان وتحضير الطلبات',
          ],
          quote: 'الجمهور مبيملش من الفيديو اللي <b>يحسه حقيقي ويفتح النفس.</b>',
          how: 'بجهّز قائمة اللقطات، بصوّر جوه المكان مع التركيز على التفاصيل الشهية أو تجربة الشراء، وبعمل مونتاج سريع مع صوتيات ترند وألوان مبهجة تخلي المشاهد يكمل الفيديو للآخر.',
          flow: [
            ['Hook', 'كتابة أول 3 ثواني بجاذبية عالية'],
            ['قائمة اللقطات', 'تحديد الزوايا والإضاءة والمنتجات'],
            ['يوم التصوير', 'تصوير مكثف للمكان في ساعتين'],
            ['المونتاج', 'قص سريع، نصوص واضحة، وتلوين'],
            ['النشر', 'اختيار أنسب وقت وغلاف مرتب'],
          ],
          deliverables: [
            ['سكريبتات وأفكار الـ Reels', 'Production Doc'],
            ['12–16 فيديو شهرياً جاهز للنشر', '9:16 MP4'],
            ['أغلفة متناسقة للـ Reels', 'IG Grid Kit'],
            ['متابعة أسبوعية لأصوات الترند', 'Weekly Drop'],
          ],
          proof: [
            ['395K', 'أعلى ريل', 'واحة عطا الله على فيسبوك', 1],
            ['262K', 'كلاش برجر', 'تاني أعلى ريل في المعرض', 2],
          ],
          tools: 'CapCut · Canva · Meta',
        },
        {
          id: 3,
          tag: 'C / المجتمع',
          title: 'إدارة الجمهور والتفاعل',
          summary:
            'الرد السريع واللطيف على الرسائل والتعليقات لبناء ثقة وولاء مع العملاء.',
          bullets: [
            'إدارة الرسائل والتعليقات بود واحترافية',
          ],
          quote: 'قسم التعليقات والرسائل هو <b>واجهة محلك الرقمية.</b>',
          how: 'برد على العملاء بأسلوب ودود وسريع يحوّل الاستفسار لحجز أو أوردر.',
          flow: [
            ['النبرة', 'تجهيز ردود ذكية وودودة للعملاء'],
            ['اختيار المؤثرين', 'ترشيح بلوجرز قريبين من ذوق المكان'],
            ['التنسيق', 'إدارة زيارات التذوق أو إرسال الهدايا'],
            ['التفاعل', 'إعادة نشر تجارب العملاء على الستوري'],
            ['الولاء', 'تحويل الزائر لأول مرة لعميل دائم'],
          ],
          deliverables: [
            ['قائمة المؤثرين والتواصل', 'Tracker'],
            ['بريف الزيارة أو المراجعة', 'Creator Guide'],
            ['إدارة الستوري اليومية', 'Live Mgmt'],
            ['ردود آلية ذكية على رسائل الـ DM', 'ManyChat'],
          ],
          proof: [
            ['2.5K', 'لايكات دراجون برجر', 'على بوست الفيسبوك', 3],
            ['449', 'لايكات الونش', 'على بوست المشاوي', 3],
          ],
          tools: 'Meta · Canva · Word',
        },
        {
          id: 4,
          tag: 'D / النمو والإعلانات',
          title: 'الإعلانات الممولة والحملات',
          summary:
            'حملات الافتتاح والمواسم، وتمويل أنجح الفيديوهات عبر Meta لجذب زوار للمكان وطلبات أونلاين.',
          bullets: [],
          quote: 'نختبر المحتوى عضوياً أولاً، ثم <b>ندفع الميزانية للأفضل.</b>',
          how: 'بدل صرف الميزانية على بوستات عشوائية، بختار الفيديوهات اللي حققت أعلى حفظ ومشاركة طبيعية، وبشغّل عليها إعلانات موجهة للمنطقة المحيطة بالمطعم أو لجمهور الشراء أونلاين.',
          flow: [
            ['اختبار', 'نشر الـ Reels ومتابعة التفاعل الطبيعي'],
            ['اختيار', 'تحديد أفضل 20% فيديوهات جذباً'],
            ['استهداف', 'ضبط الموقع الجغرافي والاهتمامات'],
            ['تحسين', 'تحديث العروض وتجديد الإعلانات أسبوعياً'],
            ['تقرير', 'عرض واضح للمصروف مقابل المبيعات'],
          ],
          deliverables: [
            ['خارطة إطلاق الحملة', 'Deck'],
            ['إعداد الحملات على Meta Business', 'Ads Manager'],
            ['تصميمات ونصوص العروض', 'Ad Creatives'],
            ['تقرير النتائج الشهري', 'PDF Report'],
          ],
          proof: [
            ['7', 'ريلز على فيسبوك', 'منشورة لصفحات مطاعم', 4],
            ['3', 'بوستات', 'دراجون برجر، الونش، وواحة عطا الله', 4],
          ],
          tools: 'Meta · PowerPoint · Canva',
        },
      ],
    },
  },

  caseStudies: [
    {
      id: 1,
      image: asset('images/brands/wahet attalah.jpg'),
      year: '2026',
      en: {
        client: 'Wahet Atta Allah',
        category: 'Restaurant Page · Facebook Reel & Post',
        title: 'Wahet Atta Allah — Top-Performing Facebook Reel at 395K Views',
        summary:
          'Produced a short-form Facebook Reel and matching feed post for Wahet Atta Allah, driving 395K views on the Reel alongside 75 likes on the feed post.',
        highlight: '395K Reel Views',
        storyChallenge: 'Standing out in a crowded local dining feed on Facebook.',
        storyStrategy: 'Fast-paced local restaurant Reel paired with a dedicated feed post.',
        storyImpact: '395K views on Facebook Reels and 75 likes on the feed post.',
        facts: [
          { label: 'Client', value: 'Wahet Atta Allah' },
          { label: 'Role', value: 'Social Media & Content' },
          { label: 'Platform', value: 'Facebook Reels & Posts' },
          { label: 'Reel Views', value: '395K' },
        ],
        insight:
          'Showing authentic food energy and local atmosphere in the first seconds keeps viewers watching and sharing.',
        challenge:
          'Local restaurant audiences scroll quickly past static ads; the page needed content that felt native to Facebook Reels.',
        strategy:
          'Focused on a direct, appetizing Reel hook backed by a clean feed post so visitors discovering the page could engage across both formats.',
        results: [
          { num: '395K', label: 'Facebook Reel Views' },
          { num: '75', label: 'Feed Post Likes' },
        ],
        deliverables: [
          'Facebook Reel Production & Edit',
          'Feed Post Visual & Publishing',
          'Hook & Pacing Direction',
          'Platform-Native Formatting',
        ],
      },
      ar: {
        client: 'واحة عطا الله',
        category: 'صفحة مطعم · ريل وبوست فيسبوك',
        title: 'واحة عطا الله — أعلى ريل في البورتفوليو بـ 395 ألف مشاهدة',
        summary:
          'إنتاج ريل فيسبوك سريع الإيقاع مع بوست على الصفحة لمطعم واحة عطا الله، وحقق الريل 395 ألف مشاهدة بجانب 75 لايك على البوست.',
        highlight: '395K مشاهدة',
        storyChallenge: 'التميز وسط زحمة محتوى المطاعم المحلية على فيسبوك.',
        storyStrategy: 'ريل محلي خاطف للعين مدعوم ببوست على الصفحة.',
        storyImpact: '395 ألف مشاهدة على الريل و75 لايك على البوست.',
        facts: [
          { label: 'الصفحة', value: 'واحة عطا الله' },
          { label: 'الدور', value: 'إدارة وصناعة المحتوى' },
          { label: 'المنصة', value: 'Facebook Reels & Posts' },
          { label: 'المشاهدات', value: '395K' },
        ],
        insight:
          'إظهار أجواء المكان والأكل من أول ثانية بيخلي المشاهد يكمل الفيديو ويشاركه.',
        challenge:
          'جمهور المطاعم على فيسبوك بيتخطى الإعلانات التقليدية بسرعة، فكان لازم محتوى طبيعي ومناسب لإيقاع الريلز.',
        strategy:
          'التركيز على بداية جذابة في الريل مع بوست مكمل على الصفحة لزيادة التفاعل والظهور.',
        results: [
          { num: '395K', label: 'مشاهدات ريل الفيسبوك' },
          { num: '75', label: 'لايك على البوست' },
          { num: '#1', label: 'أعلى ريل في المعرض' },
        ],
        deliverables: [
          'إنتاج ومونتاج ريل فيسبوك',
          'تجهيز ونشر بوست الصفحة',
          'صياغة الـ Hook وإيقاع الفيديو',
          'تنسيق المحتوى المناسب للمنصة',
        ],
      },
    },
    {
      id: 2,
      image: asset('images/brands/clashburger.jpg'),
      year: '2026',
      en: {
        client: 'Clash Burger',
        category: 'Burger Restaurant · Facebook Reels',
        title: 'Clash Burger — 262K Views on a High-Craving Burger Reel',
        summary:
          'Crafted a high-energy Facebook Reel spotlighting Clash Burger, reaching 262K views as the second-highest performing video in the portfolio.',
        highlight: '262K Reel Views',
        storyChallenge: 'Capturing attention in the competitive burger category.',
        storyStrategy: 'Close-up craving visuals + snappy vertical pacing.',
        storyImpact: '262K views on Facebook Reels.',
        facts: [
          { label: 'Client', value: 'Clash Burger' },
          { label: 'Role', value: 'Reels & Content' },
          { label: 'Platform', value: 'Facebook Reels' },
          { label: 'Reel Views', value: '262K' },
        ],
        insight:
          'Close-up texture and bold pacing make burger content instantly craveable on mobile screens.',
        challenge:
          'Burger pages need strong visual hooks to stand out when dozens of food videos compete in the same feed.',
        strategy:
          'Led with immediate food close-ups and tight cuts tailored for vertical mobile viewing on Facebook Reels.',
        results: [
          { num: '262K', label: 'Facebook Reel Views' },
          { num: '9:16', label: 'Vertical Reel Format' },
        ],
        deliverables: [
          'Vertical Burger Reel Edit',
          'Craving-First Visual Pacing',
          'Cover Frame Selection',
          'Facebook Reels Publishing',
        ],
      },
      ar: {
        client: 'كلاش برجر',
        category: 'مطعم برجر · ريلز فيسبوك',
        title: 'كلاش برجر — 262 ألف مشاهدة لريل برجر يخطف الانتباه',
        summary:
          'تصميم ومونتاج ريل على فيسبوك لمطعم كلاش برجر حقق 262 ألف مشاهدة، ليكون تاني أعلى ريل في البورتفوليو.',
        highlight: '262K مشاهدة',
        storyChallenge: 'المنافسة القوية بين مطاعم البرجر على السوشيال ميديا.',
        storyStrategy: 'لقطات قريبة تفتح النفس + مونتاج سريع الإيقاع.',
        storyImpact: '262 ألف مشاهدة على Facebook Reels.',
        facts: [
          { label: 'الصفحة', value: 'كلاش برجر' },
          { label: 'الدور', value: 'صناعة ومونتاج الريل' },
          { label: 'المنصة', value: 'Facebook Reels' },
          { label: 'المشاهدات', value: '262K' },
        ],
        insight:
          'اللقطات القريبة وتفاصيل البرجر مع تقطيع سريع بتخلي المشاهد يقف عند الفيديو فوراً.',
        challenge:
          'صفحات البرجر بتتنافس يومياً في نفس الـ Feed، والمطلوب فيديو يشد العين من اللحظة الأولى.',
        strategy:
          'البدء بأقوى لقطات البرجر ومونتاج رأسي سريع مناسب لتجربة المشاهدة على الموبايل.',
        results: [
          { num: '262K', label: 'مشاهدات ريل الفيسبوك' },
          { num: '#2', label: 'الترتيب في البورتفوليو' },
          { num: '9:16', label: 'مقاس ريل رأسي' },
        ],
        deliverables: [
          'مونتاج ريل برجر عمودي',
          'إيقاع بصري سريع ومشهي',
          'اختيار صورة الغلاف',
          'النشر على Facebook Reels',
        ],
      },
    },
    {
      id: 3,
      image: asset('images/brands/dragon.jpg'),
      year: '2026',
      en: {
        client: 'Dragon Burger',
        category: 'Burger Restaurant · Facebook Feed Post',
        title: 'Dragon Burger — 2.5K Likes on a Standout Facebook Feed Post',
        summary:
          'Delivered a high-engagement Facebook feed post for Dragon Burger that generated 2.5K likes from local food lovers.',
        highlight: '2.5K Post Likes',
        storyChallenge: 'Driving strong organic reactions on a static Facebook post.',
        storyStrategy: 'Joking with followers + telling a funny story to spark comments and shares.',
        storyImpact: '2.5K likes on the published Facebook post.',
        facts: [
          { label: 'Client', value: 'Dragon Burger' },
          { label: 'Role', value: 'Feed Content & Publishing' },
          { label: 'Platform', value: 'Facebook Post' },
          { label: 'Engagement', value: '2.5K Likes' },
        ],
        insight:
          'A sharp, appetite-first hero photo still commands massive likes when paired with the right restaurant page positioning.',
        challenge:
          'Static feed posts often receive lower engagement than video unless the visual immediately triggers cravings.',
        strategy:
          'Used humor and joked directly with followers while telling a funny story around the post—sparking comments, shares, and 2.5K likes.',
        results: [
          { num: '2.5K', label: 'Facebook Post Likes' },
          { num: 'FB', label: 'Native Feed Placement' },
        ],
        deliverables: [
          'Hero Feed Post Visual',
          'Facebook Post Publishing',
          'Audience Engagement Focus',
        ],
      },
      ar: {
        client: 'دراجون برجر',
        category: 'مطعم برجر · بوست فيسبوك',
        title: 'دراجون برجر — 2.5 ألف لايك على بوست فيسبوك متفاعل',
        summary:
          'نشر بوست قوي على صفحة دراجون برجر على فيسبوك حقق 2.5 ألف لايك وتفاعل واضح من محبي البرجر.',
        highlight: '2.5K لايك',
        storyChallenge: 'تحقيق تفاعل قوي على بوست صورة ثابتة في الـ Feed.',
        storyStrategy: 'صورة بطل جذابة تخطف العين وسط المنشورات.',
        storyImpact: '2.5 ألف لايك على بوست فيسبوك.',
        facts: [
          { label: 'الصفحة', value: 'دراجون برجر' },
          { label: 'الدور', value: 'إعداد ونشر المحتوى' },
          { label: 'المنصة', value: 'Facebook Post' },
          { label: 'التفاعل', value: '2.5K لايك' },
        ],
        insight:
          'الصورة القوية اللي بتبرز الأكل بوضوح لسه بتحقق تفاعل ضخم جداً على فيسبوك.',
        challenge:
          'البوستات الثابتة بتحتاج عنصر جذب بصري قوي عشان تنافس الفيديوهات في الـ Feed.',
        strategy:
          'التركيز على لقطة برجر واضحة ومشهية تشجع المتابعين على التفاعل السريع.',
        results: [
          { num: '2.5K', label: 'لايك على البوست' },
          { num: '#1', label: 'أعلى بوست في المعرض' },
          { num: 'FB', label: 'نشر على فيسبوك' },
        ],
        deliverables: [
          'تجهيز صورة البوست الرئيسية',
          'النشر على صفحة فيسبوك',
          'تحفيز التفاعل على المنشور',
        ],
      },
    },
    {
      id: 4,
      image: asset('images/brands/wensh.jpg'),
      year: '2026',
      en: {
        client: 'El-Wensh',
        category: 'Grill & Restaurant · Facebook Reel + Post',
        title: 'El-Wensh — 100K Reel Views & 449 Post Likes Across Formats',
        summary:
          'Combined a 100K-view Facebook Reel with a 449-like mixed-grill feed post for El-Wensh, building consistent presence across video and photo.',
        highlight: '100K Views · 449 Likes',
        storyChallenge: 'Maintaining engagement across both Reels and static feed posts.',
        storyStrategy: 'Dual-format Facebook content pairing a 100K Reel with a grill feed post.',
        storyImpact: '100K Reel views and 449 post likes on Facebook.',
        facts: [
          { label: 'Client', value: 'El-Wensh' },
          { label: 'Role', value: 'Reels & Feed Management' },
          { label: 'Platform', value: 'Facebook Reel & Post' },
          { label: 'Results', value: '100K Views · 449 Likes' },
        ],
        insight:
          'Pairing high-reach Reels with strong feed posts reinforces brand recall when visitors check the page.',
        challenge:
          'Pages that rely on only one format miss out on either discovery reach (Reels) or feed browsing credibility (Posts).',
        strategy:
          'Balanced El-Wensh’s page with a 100K-view Reel for discovery and a savory feed post earning 449 likes.',
        results: [
          { num: '100K', label: 'Facebook Reel Views' },
          { num: '449', label: 'Feed Post Likes' },
        ],
        deliverables: [
          '100K-View Facebook Reel',
          'Mixed-Grill Feed Post',
          'Cross-Format Page Consistency',
        ],
      },
      ar: {
        client: 'الونش',
        category: 'مطعم ومشاوي · ريل وبوست فيسبوك',
        title: 'الونش — 100 ألف مشاهدة على الريل و449 لايك على البوست',
        summary:
          'الجمع بين ريل فيسبوك وصل لـ 100 ألف مشاهدة وبوست مشاوي حقق 449 لايك لصفحة الونش.',
        highlight: '100K مشاهدة · 449 لايك',
        storyChallenge: 'تحقيق توازن بين انتشار الريلز وتفاعل بوستات الصفحة.',
        storyStrategy: 'تغطية مزدوجة بالريلز والبوستات على فيسبوك.',
        storyImpact: '100 ألف مشاهدة للريل و449 لايك للبوست.',
        facts: [
          { label: 'الصفحة', value: 'الونش' },
          { label: 'الدور', value: 'إدارة الريلز والبوستات' },
          { label: 'المنصة', value: 'Facebook Reel & Post' },
          { label: 'النتائج', value: '100K مشاهدة · 449 لايك' },
        ],
        insight:
          'الربط بين ريلز الانتشار وبوستات الصفحة بيثبّت صورة المطعم لما العميل يدخل يقلب في الصفحة.',
        challenge:
          'الاعتماد على نوع واحد بس من المحتوى بيضيع فرص الوصول أو يقلل تنوع الصفحة.',
        strategy:
          'الجمع بين ريل قوي حقق 100 ألف مشاهدة وبوست مشاوي حقق 449 لايك على فيسبوك.',
        results: [
          { num: '100K', label: 'مشاهدات الريل' },
          { num: '449', label: 'لايك على البوست' },
          { num: '2', label: 'أشكال محتوى متكاملة' },
        ],
        deliverables: [
          'ريل فيسبوك بـ 100 ألف مشاهدة',
          'بوست مشاوي على الصفحة',
          'تناسق بصري عبر الريلز والبوستات',
        ],
      },
    },
  ],

  /* ============================================================================
   * 06 REELS & POSTS SHOWCASE — قسم عرض الفيديوهات والبوستات
   * أضيفي أي فيديو (MP4 في public/videos/ أو رابط خارجي) وأي بوست هنا
   * ============================================================================ */
  showcase: {
    en: {
      num: '06',
      qLabel: 'Content gallery',
      titlePrefix: 'Reels ',
      titleEm: '&',
      titleSuffix: ' feed posts',
      subtitle:
        'Real Facebook Reels and feed posts managed for local restaurant pages. Watch a quick clip preview inside the player, then tap the link to watch the full Reel or post on Facebook.',
      tabAll: 'All Content (13)',
      tabReels: 'Facebook Reels (9)',
      tabPosts: 'Facebook Posts (4)',
    },
    ar: {
      num: '06',
      qLabel: 'معرض الأعمال الحقيقي',
      titlePrefix: 'فيديوهات ',
      titleEm: 'وبوستات',
      titleSuffix: ' السوشيال ميديا',
      subtitle:
        'نماذج حقيقية لريلز وبوستات على فيسبوك لصفحات مطاعم محلية. اضغط على أي ريل لمشاهدة جزء منه في المشغل، ولو حابب تكمله اضغط على اللينك للانتقال مباشرة للمنصة.',
      tabAll: 'الكل (10)',
      tabReels: 'ريلز فيسبوك (7)',
      tabPosts: 'بوستات فيسبوك (3)',
    },
    reels: [
      {
        id: 'reel-wahet',
        platform: 'Facebook',
        views: '395K Views',
        thumb: asset('images/thumbs/wahet-atta-allah.jpg'),
        videoUrl: asset('videos/Wahet atta allah.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1Fq8NnuXvm',
        en: {
          client: 'Wahet Atta Allah',
          title: 'Wahet Atta Allah — Reel',
          hook: '“Watch the preview clip, then jump straight to Facebook for the full Reel.”',
          caption:
            'Top-performing Facebook Reel for Wahet Atta Allah, reaching 395K organic views from local food lovers.',
          metrics: [
            { label: 'Views', val: '395K' },
            { label: 'Platform', val: 'Facebook' },
            { label: 'Format', val: 'Reel' },
          ],
        },
        ar: {
          client: 'واحة عطا الله',
          title: 'واحة عطا الله — أعلى ريل مشاهدات',
          hook: '«شاهد معاينة الريل هنا، واضغط على اللينك لمشاهدة الفيديو كامل على فيسبوك.»',
          caption:
            'أعلى ريل مشاهدات على فيسبوك لصفحة مطعم واحة عطا الله بإجمالي 395 ألف مشاهدة.',
          metrics: [
            { label: 'المشاهدات', val: '395K' },
            { label: 'المنصة', val: 'Facebook' },
            { label: 'النوع', val: 'Reel' },
          ],
        },
      },
      {
        id: 'reel-clash',
        platform: 'Facebook',
        views: '262K Views',
        thumb: asset('images/thumbs/clash-burger.jpg'),
        videoUrl: asset('videos/Clash Burger.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1APCbVdC2g',
        en: {
          client: 'Clash Burger',
          title: 'Clash Burger — Reel',
          hook: '“Preview the first seconds here and watch the full burger drop on Facebook.”',
          caption:
            'Second-highest performing Facebook Reel in the gallery with 262K views for Clash Burger.',
          metrics: [
            { label: 'Views', val: '262K' },
            { label: 'Platform', val: 'Facebook' },
            { label: 'Format', val: 'Reel' },
          ],
        },
        ar: {
          client: 'كلاش برجر',
          title: 'كلاش برجر — ريل برجر فيسبوك',
          hook: '«شاهد جزء من الريل هنا وكمّل الفيديو كامل على صفحة كلاش برجر في فيسبوك.»',
          caption:
            'تاني أعلى ريل في المعرض لصفحة مطعم كلاش برجر بإجمالي 262 ألف مشاهدة على فيسبوك.',
          metrics: [
            { label: 'المشاهدات', val: '262K' },
            { label: 'المنصة', val: 'Facebook' },
            { label: 'النوع', val: 'Reel' },
          ],
        },
      },
      {
        id: 'reel-elwensh',
        platform: 'Facebook',
        views: '100K Views',
        thumb: asset('images/thumbs/el-wensh.jpg'),
        videoUrl: asset('videos/El-Wensh.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1AB9GKDvAW',
        en: {
          client: 'El-Wensh',
          title: 'El-Wensh — Reel',
          hook: '“Catch the opening preview, then open the full Reel directly on Facebook.”',
          caption:
            'The hook was designed so the presenter comes across as warm and friendly to immediately catch the customer’s attention, hitting 100K views on Facebook.',
          metrics: [
            { label: 'Views', val: '100K' },
            { label: 'Platform', val: 'Facebook' },
            { label: 'Format', val: 'Reel' },
          ],
        },
        ar: {
          client: 'الونش',
          title: 'الونش — ريل',
          hook: '«شاهد بداية الريل هنا واضغط لمتابعة باقي الفيديو على فيسبوك.»',
          caption:
            'الهوك اتعمل بحيث اللي بيقدم الفيديو يظهر بأسلوب فريندلي ولطيف يجذب انتباه الزبون، وحقق 100 ألف مشاهدة.',
          metrics: [
            { label: 'المشاهدات', val: '100K' },
            { label: 'المنصة', val: 'Facebook' },
            { label: 'النوع', val: 'Reel' },
          ],
        },
      },
      {
        id: 'reel-mkrkb',
        platform: 'Facebook',
        views: '108K Views',
        thumb: asset('images/thumbs/mkrkb thumb .jpeg'),
        videoUrl: asset('videos/mkrkb reel.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1A3aeMiugy',
        en: {
          client: 'Mkrkb',
          title: 'Mkrkb — Reel',
          hook: '“Watch the preview clip, then jump straight to Facebook for the full Reel.”',
          caption:
            'High-performing Facebook Reel for Mkrkb, reaching 108K views and 1K likes.',
          metrics: [
            { label: 'Views', val: '108K' },
            { label: 'Likes', val: '1K' },
            { label: 'Platform', val: 'Facebook' },
          ],
        },
        ar: {
          client: 'مكركب',
          title: 'مكركب — ريل',
          hook: '«شاهد المعاينة وكمّل الريل على فيسبوك.»',
          caption:
            'ريل فيسبوك لصفحة مكركب حقق 108 ألف مشاهدة وألف لايك.',
          metrics: [
            { label: 'المشاهدات', val: '108K' },
            { label: 'اللايكات', val: '1K' },
            { label: 'المنصة', val: 'Facebook' },
          ],
        },
      },
      {
        id: 'reel-pizza-over',
        platform: 'Facebook',
        views: '78K Views',
        thumb: asset('images/thumbs/pizza-over.jpg'),
        videoUrl: asset('videos/Pizza Over.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1AKzYngLYi',
        en: {
          client: 'Pizza Over',
          title: 'Pizza Over — Reel',
          hook: '“Preview the clip here — tap the link to watch the full Reel on Facebook.”',
          caption:
            'Facebook Reel crafted for Pizza Over, reaching 78K views.',
          metrics: [
            { label: 'Views', val: '78K' },
            { label: 'Platform', val: 'Facebook' },
            { label: 'Format', val: 'Reel' },
          ],
        },
        ar: {
          client: 'بيتزا أوفر',
          title: 'بيتزا أوفر — ريل بيتزا',
          hook: '«معاينة سريعة للريل، واضغط على اللينك لمشاهدة الريل كامل على فيسبوك.»',
          caption:
            'ريل فيسبوك لصفحة مطعم بيتزا أوفر وحقق 78 ألف مشاهدة.',
          metrics: [
            { label: 'المشاهدات', val: '78K' },
            { label: 'المنصة', val: 'Facebook' },
            { label: 'النوع', val: 'Reel' },
          ],
        },
      },
      {
        id: 'reel-eskimo',
        platform: 'Facebook',
        views: '70.3K Views',
        thumb: asset('images/thumbs/eskimo.jpg'),
        videoUrl: asset('videos/Eskimo.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1FEHPjabCW',
        en: {
          client: 'Eskimo',
          title: 'Eskimo — Reel',
          hook: '“Watch the preview snippet and continue on Facebook for the full Reel.”',
          caption:
            'Facebook Reel produced for Eskimo, earning 70.3K views.',
          metrics: [
            { label: 'Views', val: '70.3K' },
            { label: 'Platform', val: 'Facebook' },
            { label: 'Format', val: 'Reel' },
          ],
        },
        ar: {
          client: 'إسكيمو',
          title: 'إسكيمو — ريل حلويات ومنتجات',
          hook: '«شاهد المعاينة القصيرة وكمّل الريل كامل على فيسبوك.»',
          caption:
            'ريل فيسبوك لصفحة إسكيمو وحقق 70.3 ألف مشاهدة.',
          metrics: [
            { label: 'المشاهدات', val: '70.3K' },
            { label: 'المنصة', val: 'Facebook' },
            { label: 'النوع', val: 'Reel' },
          ],
        },
      },
      {
        id: 'reel-broastaky',
        platform: 'Facebook',
        views: '23.2K Views',
        thumb: asset('images/thumbs/broastaky.jpg'),
        videoUrl: asset('videos/Broastaky.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1EFzkxLMW6',
        en: {
          client: 'Broastaky',
          title: 'Broastaky — Reel',
          hook: '“Watch the opening seconds and tap the link to watch the full Reel on Facebook.”',
          caption:
            'Created for Sham El-Nessim — an occasion you can’t miss. Staying present on every seasonal occasion helps customers feel close to the brand.',
          metrics: [
            { label: 'Views', val: '23.2K' },
            { label: 'Platform', val: 'Facebook' },
            { label: 'Format', val: 'Reel' },
          ],
        },
        ar: {
          client: 'بروستاكي',
          title: 'بروستاكي — ريل فرايد تشيكن',
          hook: '«شاهد جزء المعاينة واضغط على اللينك لمشاهدة الريل كامل على فيسبوك.»',
          caption:
            'ريل فيسبوك لصفحة مطعم بروستاكي وحقق 23.2 ألف مشاهدة.',
          metrics: [
            { label: 'المشاهدات', val: '23.2K' },
            { label: 'المنصة', val: 'Facebook' },
            { label: 'النوع', val: 'Reel' },
          ],
        },
      },
      {
        id: 'reel-abo-elkhier',
        platform: 'Facebook',
        views: '19K Views',
        thumb: asset('images/thumbs/abo-elkhier.jpg'),
        videoUrl: asset('videos/Abo elkhier.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1EHhrKYFua',
        en: {
          client: 'Abo Elkhier',
          title: 'Abo Elkhier — Reel',
          hook: '“Preview the clip here and open Facebook to view the complete Reel.”',
          caption:
            'Facebook Reel for Abo Elkhier page, reaching 19K views.',
          metrics: [
            { label: 'Views', val: '19K' },
            { label: 'Platform', val: 'Facebook' },
            { label: 'Format', val: 'Reel' },
          ],
        },
        ar: {
          client: 'أبو الخير',
          title: 'أبو الخير — ريل ترويجي للمطعم',
          hook: '«معاينة سريعة للريل، وافتح فيسبوك لمشاهدة الفيديو كامل.»',
          caption:
            'ريل فيسبوك لصفحة أبو الخير وحقق 19 ألف مشاهدة.',
          metrics: [
            { label: 'المشاهدات', val: '19K' },
            { label: 'المنصة', val: 'Facebook' },
            { label: 'النوع', val: 'Reel' },
          ],
        },
      },
      {
        id: 'reel-doc-amira',
        platform: 'Facebook',
        views: '1.1K Views',
        thumb: asset('images/thumbs/doctor.jpeg'),
        videoUrl: asset('videos/doc amira hassan reel.mp4'),
        previewSeconds: 10,
        externalUrl: 'https://www.facebook.com/share/r/1A4xj6L3Rq',
        en: {
          client: 'Doc Amira Hassan Clinic',
          title: 'Doc Amira Hassan Clinic — Reel',
          hook: '“Watch the preview clip, then jump straight to Facebook for the full Reel.”',
          caption:
            'Facebook Reel produced for Doc Amira Hassan Clinic, reaching 1.1K views.',
          metrics: [
            { label: 'Views', val: '1.1K' },
            { label: 'Platform', val: 'Facebook' },
            { label: 'Format', val: 'Reel' },
          ],
        },
        ar: {
          client: 'عيادة د. أميرة حسن',
          title: 'عيادة د. أميرة حسن — ريل',
          hook: '«شاهد المعاينة وكمّل الريل على فيسبوك.»',
          caption:
            'ريل فيسبوك لعيادة د. أميرة حسن وحقق 1.1 ألف مشاهدة.',
          metrics: [
            { label: 'المشاهدات', val: '1.1K' },
            { label: 'المنصة', val: 'Facebook' },
            { label: 'النوع', val: 'Reel' },
          ],
        },
      },
    ],

    posts: [
      {
        id: 'post-dragon-burger',
        format: 'Facebook Post',
        image: asset('images/Dragon Burger.jpeg'),
        handle: 'Dragon Burger',
        externalUrl: 'https://www.facebook.com/share/p/1AEK3cqfW8',
        en: {
          title: 'Dragon Burger — Feed Post',
          caption:
            'High-engagement Facebook feed post for Dragon Burger, earning 2.5K likes and 478 comments. Click below to view the original post on Facebook.',
          reach: '478 Comments',
          saves: '2.5K Likes',
        },
        ar: {
          title: 'دراجون برجر — بوست فيسبوك متفاعل',
          caption:
            'بوست منشور على صفحة مطعم دراجون برجر على فيسبوك وحقق 2.5 ألف لايك. اضغط بالأسفل لفتح البوست الأصلي على فيسبوك.',
          reach: 'بوست فيسبوك',
          saves: '2.5K لايك',
        },
      },
      {
        id: 'post-pizza-over',
        format: 'Facebook Post',
        image: asset('images/brands/pizza over.jpeg'),
        handle: 'Pizza Over',
        externalUrl: 'https://www.facebook.com/share/p/1JrJDagVAR',
        en: {
          title: 'Pizza Over — Feed Post',
          caption:
            'Facebook feed post for Pizza Over that earned 1K likes and 156 comments. Click below to view it on Facebook.',
          reach: '156 Comments',
          saves: '1K Likes',
        },
        ar: {
          title: 'بيتزا أوفر — بوست فيسبوك',
          caption:
            'بوست فيسبوك لصفحة بيتزا أوفر حقق ريتش عالي، 1K لايك و156 كومنت.',
          reach: 'ريتش عالي · 156 كومنت',
          saves: '1K لايك',
        },
      },
      {
        id: 'post-el-wensh',
        format: 'Facebook Post',
        image: asset('images/El-Wensh.jpeg'),
        handle: 'El-Wensh',
        externalUrl: 'https://www.facebook.com/share/p/1AQgRPbUch',
        en: {
          title: 'El-Wensh — Feed Post',
          caption:
            'Facebook feed post for El-Wensh restaurant page, receiving 449 likes and 2.1K comments. Click below to view the original post on Facebook.',
          reach: '2.1K Comments',
          saves: '449 Likes',
        },
        ar: {
          title: 'الونش — بوست مشاوي على فيسبوك',
          caption:
            'بوست على صفحة مطعم الونش على فيسبوك وحقق 449 لايك. اضغط بالأسفل لفتح البوست الأصلي على فيسبوك.',
          reach: 'بوست فيسبوك',
          saves: '449 لايك',
        },
      },
      {
        id: 'post-wahet-atta-allah',
        format: 'Facebook Post',
        image: asset('images/Wahet Atta allah.jpeg'),
        handle: 'Wahet Atta Allah',
        externalUrl: 'https://www.facebook.com/share/p/18vWbQaMu4',
        en: {
          title: 'Wahet Atta Allah — Feed Post',
          caption:
            'Facebook feed post for Wahet Atta Allah, earning 75 likes and 681 comments alongside the page’s 395K-view Reel. Click below to open it on Facebook.',
          reach: '681 Comments',
          saves: '75 Likes',
        },
        ar: {
          title: 'واحة عطا الله — بوست الصفحة على فيسبوك',
          caption:
            'بوست على صفحة مطعم واحة عطا الله على فيسبوك وحقق 75 لايك بجانب الريل اللي وصل 395 ألف مشاهدة.',
          reach: 'بوست فيسبوك',
          saves: '75 لايك',
        },
      },
    ],
  },

  results: {
    en: {
      num: '07',
      qLabel: 'Results',
      titlePrefix: 'The ',
      titleEm: 'numbers',
      titleSuffix: '',
      items: [
        { num: '1.05M+', label: 'Combined views across 9 Facebook Reels' },
        { num: '4K+', label: 'Total likes across the 4 featured Facebook posts' },
        { num: '395K', label: 'Top single Reel performance (Wahet Atta Allah)' },
        { num: '15+', label: 'Pages & brands featured in this portfolio' },
      ],
    },
    ar: {
      num: '07',
      qLabel: 'النتائج بالأرقام',
      titlePrefix: 'أرقام ',
      titleEm: 'حقيقية',
      titleSuffix: ' من الشغل',
      items: [
        { num: '947.5K', label: 'إجمالي المشاهدات على الـ 7 ريلز في فيسبوك' },
        { num: '3K+', label: 'إجمالي اللايكات على البوستات الـ 3 المعروضة' },
        { num: '395K', label: 'أعلى مشاهدة لريل واحد (واحة عطا الله)' },
        { num: '8', label: 'صفحات مطاعم محلية منشورة في البورتفوليو' },
      ],
    },
  },

  experience: {
    en: {
      num: '08',
      qLabel: 'Experience',
      titlePrefix: "Where I've ",
      titleEm: 'worked',
      titleSuffix: '',
      roles: [
        {
          date: 'Featured Work',
          company: 'Local Restaurant Pages · Facebook',
          role: 'Social Media Manager',
          desc: 'Managed social media content for local restaurant pages on Facebook: Wahet Atta Allah, Clash Burger, El-Wensh, Pizza Over, Eskimo, Broastaky, Abo Elkhier, and Dragon Burger.',
          clients: [
            { tag: 'Top Reels', val: 'Wahet Atta Allah (395K) · Clash Burger (262K) · El-Wensh (100K)' },
            { tag: 'More Pages', val: 'Pizza Over (78K) · Eskimo (70.3K) · Broastaky (23.2K) · Abo Elkhier (19K)' },
          ],
        },
      ],
    },
    ar: {
      num: '08',
      qLabel: 'الخبرات والأعمال',
      titlePrefix: 'مجالات ',
      titleEm: 'العمل',
      titleSuffix: ' والتنفيذ',
      roles: [
        {
          date: 'أعمال حالية',
          company: 'صفحات مطاعم محلية · فيسبوك',
          role: 'إدارة سوشيال ميديا وصناعة Reels',
          desc: 'إدارة وتنفيذ ريلز وبوستات على فيسبوك لـ 8 صفحات مطاعم محلية، بإجمالي 947.5 ألف مشاهدة على الريلز وأكثر من 3 آلاف لايك على البوستات.',
          clients: [
            { tag: 'أعلى ريلز', val: 'واحة عطا الله (395K) · كلاش برجر (262K) · الونش (100K)' },
            { tag: 'باقي الصفحات', val: 'بيتزا أوفر (78K) · إسكيمو (70.3K) · بروستاكي (23.2K) · أبو الخير (19K)' },
          ],
        },
        {
          date: 'محتوى البوستات',
          company: 'تصوير ونشر بوستات الـ Feed',
          role: 'إعداد ونشر بوستات المطاعم',
          desc: 'تجهيز بوستات تفاعلية لصفحات المطاعم على فيسبوك، أبرزها دراجون برجر (2.5K لايك)، الونش (449 لايك)، وواحة عطا الله (75 لايك).',
          clients: [
            { tag: 'البوستات', val: 'دراجون برجر (2.5K) · الونش (449) · واحة عطا الله (75)' },
          ],
        },
      ],
    },
  },

  clients: {
    en: {
      num: '09 · Clients & Pages',
      titlePrefix: "Pages I've ",
      titleEm: 'worked with',
      sub: 'Local restaurant and food pages featured in the Reels & Posts showcase.',
      list: [
        { name: 'WAHET ATTA ALLAH', type: '395K Reel · 75 Likes' },
        { name: 'CLASH BURGER', type: '262K Reel Views' },
        { name: 'DRAGON BURGER', type: '2.5K Post Likes' },
        { name: 'EL-WENSH', type: '100K Reel · 449 Likes' },
        { name: 'PIZZA OVER', type: '78K Reel Views' },
        { name: 'ESKIMO', type: '70.3K Reel Views' },
        { name: 'BROASTAKY', type: '23.2K Reel Views' },
        { name: 'ABO ELKHIER', type: '19K Reel Views' },
      ],
    },
    ar: {
      num: '09 · الصفحات والعملاء',
      titlePrefix: 'صفحات ',
      titleEm: 'عملت معها',
      sub: 'صفحات المطاعم والأغذية المعروضة أعمالها في قسم الريلز والبوستات.',
      list: [
        { name: 'واحة عطا الله', type: '395K مشاهدة · 75 لايك' },
        { name: 'كلاش برجر', type: '262K مشاهدة' },
        { name: 'دراجون برجر', type: '2.5K لايك' },
        { name: 'الونش', type: '100K مشاهدة · 449 لايك' },
        { name: 'بيتزا أوفر', type: '78K مشاهدة' },
        { name: 'إسكيمو', type: '70.3K مشاهدة' },
        { name: 'بروستاكي', type: '23.2K مشاهدة' },
        { name: 'أبو الخير', type: '19K مشاهدة' },
      ],
    },
  },

  tools: {
    en: {
      num: '10 · Toolkit',
      titlePrefix: 'What I ',
      titleEm: 'create',
      titleSuffix: ' with',
      sub: 'Content planning, mobile & Reels editing, visual design, DM automation, and paid social analytics.',
      list: [
        { name: 'PowerPoint', tag: 'Presentations & Decks' },
        { name: 'Canva', tag: 'Posts & Visuals' },
        { name: 'Word', tag: 'Content & Copywriting' },
        { name: 'CapCut', tag: 'Reels & Video Editing' },
        { name: 'Meta', tag: 'Pages & Ads Management' },
      ],
    },
    ar: {
      num: '10 · أدوات العمل',
      titlePrefix: 'الأدوات ',
      titleEm: 'التي أبدع',
      titleSuffix: ' بها',
      sub: 'التخطيط، مونتاج الـ Reels، التصميم، أتمتة الرسائل، وتحليل الإعلانات.',
      list: [
        { name: 'PowerPoint', tag: 'العروض التقديمية' },
        { name: 'Canva', tag: 'تصميم البوستات' },
        { name: 'Word', tag: 'كتابة المحتوى' },
        { name: 'CapCut', tag: 'مونتاج Reels' },
        { name: 'Meta', tag: 'إدارة الصفحات والإعلانات' },
      ],
    },
  },

  statement: {
    en: {
      num: '11 · Personal statement',
      before: 'I don’t believe social media starts with ',
      b1: 'algorithms.',
      mid: 'It starts with making people ',
      b2: 'feel invited.',
      sig: 'Logy Gad',
    },
    ar: {
      num: '11 · فلسفتي الخاصة',
      before: 'السوشيال ميديا الناجحة لا تبدأ بـ ',
      b1: 'الخوارزميات.',
      mid: 'بل تبدأ بأن يشعر العميل أن ',
      b2: 'المكان يشبهه.',
      sig: 'لوجي جاد',
    },
  },

  contact: {
    en: {
      num: '12 · Contact',
      titleBefore: "Let's make your ",
      titleEm: 'brand',
      titleAfter: ' everyone’s favorite feed.',
      cta: 'Get in touch',
      copiedMsg: 'Email copied to clipboard: ',
      labels: {
        email: 'Email',
        phone: 'WhatsApp / Phone',
        li: 'LinkedIn',
      },
    },
    ar: {
      num: '12 · تواصل معي',
      titleBefore: 'خلّينا نخلي ',
      titleEm: 'صفحتك',
      titleAfter: ' المفضلة عند كل الناس.',
      cta: 'تواصلي معي الآن',
      copiedMsg: 'تم نسخ البريد الإلكتروني: ',
      labels: {
        email: 'البريد الإلكتروني',
        phone: 'واتساب / هاتف',
        li: 'لينكدإن',
      },
    },
  },
};
