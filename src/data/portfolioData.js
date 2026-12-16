/**
 * ============================================================================
 * SOCIAL MEDIA MANAGER PORTFOLIO — CENTRAL DATA FILE (EN / AR)
 * ============================================================================
 * لتعديل أي بيانات أو إضافة فيديوهات وبوستات جديدة:
 * 1) الصور: ضعي الصور داخل مجلد public/images/
 * 2) الفيديوهات (Reels / TikToks): ضعي ملفات الـ MP4 داخل مجلد public/videos/
 *    واكتبي اسم الملف في حقل videoUrl (مثال: '/videos/restaurant-reel.mp4')
 *    أو ضعي رابط الريل مباشرة في externalUrl.
 * ============================================================================
 */

export const portfolioData = {
  brandMark: {
    en: 'LOGY',
    ar: 'لوجي',
  },

  profile: {
    avatar: '/images/portrait.jpg',
    email: 'logy.gad@studio-lead.com',
    phone: '+20 100 555 0194',
    instagramHandle: '@logy.socials',
    instagramUrl: 'https://instagram.com',
    tiktokHandle: '@logy.creates',
    tiktokUrl: 'https://tiktok.com',
    linkedinHandle: 'in/logy-gad',
    linkedinUrl: 'https://linkedin.com',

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
        ig: 'Instagram',
        tt: 'TikTok',
        li: 'LinkedIn',
        em: 'Email',
        cv: 'Resume / CV',
      },
      about: {
        num: '02',
        qLabel: 'Who am I?',
        titlePrefix: 'Who ',
        titleEm: 'is',
        titleSuffix: ' behind the feed',
        badgeLeft: '14M+ Organic Views',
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
            text: 'Over the past 4+ years, I’ve managed 15+ F&B and retail accounts across Cairo and the GCC—taking quiet local pages and transforming them into recognizable neighborhood favorites with daily footfall and DM orders.',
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
        ig: 'إنستغرام',
        tt: 'تيك توك',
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
        badgeLeft: '+14M مشاهدة عضوية',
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
            text: 'خلال أكثر من 4 سنوات، أدرت أكثر من 15 حساباً لمطاعم ومتاجر محلية وإقليمية، وساعدت صفحات جديدة على التحول إلى أماكن مفضلة يزورها الناس يومياً بفضل المحتوى القريب والذكي.',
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
          tag: 'A / Strategy',
          title: 'Content & Feed Strategy',
          summary:
            'Monthly content calendars, visual grid direction, and brand tone crafted specifically for restaurants, cafés, and retail shops.',
          bullets: [
            'Monthly Content Calendars',
            'Instagram Grid Aesthetics',
            'Brand Voice & Copywriting',
            'Seasonal & Offer Campaigns',
            'Competitor & Trend Audits',
          ],
          quote: 'Every post has a job: make them <b>save, share, or crave.</b>',
          how: 'I build tailored monthly calendars for each shop or restaurant—never copy-paste templates. We plan hero menu drops, weekend vibes, customer stories, and flash promos ahead of time so your page never goes quiet.',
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
            ['15+', 'Pages Managed', 'Restaurants, cafés, gift shops & local stores', 1],
            ['+310%', 'Avg. Engagement Lift', 'Within the first 60 days of restructure', 2],
          ],
          tools: 'Notion · Canva Pro · Figma · Meta Insights',
        },
        {
          id: 2,
          tag: 'B / Video',
          title: 'Reels & TikTok Production',
          summary:
            'From viral hooks and storyboards to on-location iPhone/camera shoots, trendy transitions, and snappy CapCut edits.',
          bullets: [
            'Viral Hook Scripting',
            'On-Location Food & Shop Shoots',
            'CapCut & Sound Sync Editing',
            'POV & Storytelling Reels',
            'Behind-the-Scenes Mini Vlogs',
          ],
          quote: 'People don’t skip stories that <b>feel real and appetizing.</b>',
          how: 'I plan the shot list, direct the shoot inside your restaurant or store, capture close-up textures and genuine reactions, and edit rhythmic Reels synced to trending audio so viewers watch till the end.',
          flow: [
            ['Hook', 'Write 3-second visual + text openers'],
            ['Shot List', 'Angles, lighting & hero products'],
            ['Shoot Day', 'Fast 2-hour on-site batch filming'],
            ['Edit', 'Snappy cuts, captions & color tone'],
            ['Publish', 'Optimal timing + cover thumbnail'],
          ],
          deliverables: [
            ['Reel Scripts & Hook Variants', 'Production Doc'],
            ['12–16 Edited Vertical Videos/mo', '9:16 MP4'],
            ['Branded Reel Covers', 'IG Grid Kit'],
            ['Trending Audio Watchlist', 'Weekly Drop'],
          ],
          proof: [
            ['14M+', 'Organic Reel Views', 'Across restaurant & retail accounts', 1],
            ['3.2M', 'Single Café Campaign Reach', 'Without paid boosts on hero organic series', 2],
          ],
          tools: 'CapCut Pro · InShot · TikTok Creative Center · Lightroom',
        },
        {
          id: 3,
          tag: 'C / Community',
          title: 'Community & Creators',
          summary:
            'Warm DM & comment management, micro-influencer tastings/unboxings, and UGC pipelines that turn followers into regulars.',
          bullets: [
            'Friendly DM & Comment Care',
            'Foodie & Lifestyle Influencer Invites',
            'UGC Creator Coordination',
            'Giveaways & Tag-a-Friend Loops',
            'Customer Repost Curation',
          ],
          quote: 'Your comment section is your <b>digital storefront.</b>',
          how: 'I reply to DMs and comments in your brand’s warm personality, organize micro-influencer tasting days or PR gift boxes, and turn happy customer tags into daily social proof on Stories.',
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
            ['85+', 'Micro-Creators Activated', 'Across Cairo foodies & lifestyle bloggers', 3],
            ['2x', 'DM Orders & Bookings', 'Driven by story links and creator tags', 3],
          ],
          tools: 'ManyChat · Instagram Stories · Notion · WhatsApp Business',
        },
        {
          id: 4,
          tag: 'D / Growth',
          title: 'Paid Social & Campaigns',
          summary:
            'Seasonal launches, grand openings, and Meta Ads boosting winning Reels to bring local foot traffic and online orders.',
          bullets: [
            'Grand Opening & Launch Campaigns',
            'Meta & TikTok Ads Management',
            'Local Radius Foot-Traffic Ads',
            'Menu & Seasonal Promo Drops',
            'Monthly ROI & Growth Reports',
          ],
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
            ['4.2x', 'Peak Campaign ROAS', 'On boutique & beauty store launches', 4],
            ['+165%', 'Seasonal Orders Growth', 'Ramadan & holiday social promos', 4],
          ],
          tools: 'Meta Business Suite · TikTok Ads · Google Analytics · Canva',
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
            ['15+', 'صفحة مُدارة', 'مطاعم، كافيهات، محلات هدايا ومتاجر', 1],
            ['+310%', 'نمو التفاعل', 'خلال أول 60 يوماً من إعادة الهيكلة', 2],
          ],
          tools: 'Notion · Canva Pro · Figma · Meta Insights',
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
            ['14M+', 'مشاهدة عضوية', 'عبر حسابات المطاعم والمحلات', 1],
            ['3.2M', 'وصول حملة كافيه واحدة', 'بفضل سلسلة Reels مبتكرة', 2],
          ],
          tools: 'CapCut Pro · InShot · TikTok Creative Center · Lightroom',
        },
        {
          id: 3,
          tag: 'C / المجتمع',
          title: 'إدارة الجمهور والإنفلونسرز',
          summary:
            'الرد السريع واللطيف على الرسائل، تنظيم زيارات تذوق مع الفود بلوجرز، وتجميع محتوى العملاء الحقيقي (UGC).',
          bullets: [
            'إدارة الرسائل والتعليقات بود واحترافية',
            'تنسيق زيارات الفود بلوجرز والمؤثرين',
            'إدارة محتوى العملاء (UGC)',
            'مسابقات وحملات Tag-a-Friend',
            'تنشيط الستوري اليومي',
          ],
          quote: 'قسم التعليقات والرسائل هو <b>واجهة محلك الرقمية.</b>',
          how: 'برد على العملاء بأسلوب ودود وسريع يحوّل الاستفسار لحجز أو أوردر، وبنسّق دعوات المؤثرين المحليين وبعيد نشر تجارب الزبائن الحقيقية لبناء ثقة فورية.',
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
            ['85+', 'صانع محتوى ومؤثر', 'تم التنسيق معهم في حملات محلية', 3],
            ['2x', 'تضاعف طلبات الـ DM', 'من خلال روابط الستوري وتاجات الزوار', 3],
          ],
          tools: 'ManyChat · Instagram Stories · Notion · WhatsApp Business',
        },
        {
          id: 4,
          tag: 'D / النمو والإعلانات',
          title: 'الإعلانات الممولة والحملات',
          summary:
            'حملات الافتتاح والمواسم، وتمويل أنجح الفيديوهات عبر Meta وTikTok لجذب زوار للمكان وطلبات أونلاين.',
          bullets: [
            'حملات الافتتاح والمواسم الكبرى',
            'إدارة إعلانات Meta وTikTok',
            'استهداف النطاق الجغرافي حول المحل',
            'عروض المنيو والخصومات الموسمية',
            'تقارير أداء شهرية واضحة',
          ],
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
            ['4.2x', 'عائد إعلاني ROAS', 'في حملات إطلاق المتاجر المحلية', 4],
            ['+165%', 'نمو طلبات المواسم', 'في حملات رمضان والويك إند', 4],
          ],
          tools: 'Meta Business Suite · TikTok Ads · Google Analytics · Canva',
        },
      ],
    },
  },

  caseStudies: [
    {
      id: 1,
      image: '/images/case-restaurant.jpg',
      year: '2026',
      en: {
        client: 'Miel Brunch & Bistro',
        category: 'Restaurant & Café · Instagram & TikTok',
        title: 'From Quiet Neighborhood Café to Fully Booked Weekend Brunch Spot',
        summary:
          'Revamped their entire Instagram & TikTok presence with mouthwatering POV brunch Reels, hibiscus drink transitions, and local radius Meta ads.',
        highlight: '3.8x Weekend Tables',
        storyChallenge: 'Great food, zero online buzz and empty weekday mornings.',
        storyStrategy: 'POV chef reels + micro-foodie tastings + 5km geo-targeted ads.',
        storyImpact: '2.4M local views and 3.8x increase in weekend table bookings.',
        facts: [
          { label: 'Client', value: 'Miel Brunch & Bistro' },
          { label: 'Role', value: 'Social Media Lead' },
          { label: 'Platforms', value: 'IG Reels · TikTok · Meta Ads' },
          { label: 'Timeline', value: '4 Months Ongoing' },
        ],
        insight:
          'People don’t book a brunch spot because of a menu PDF—they book because they want to sit at that sunlit table with their best friends.',
        challenge:
          'Miel had gorgeous dishes and pastel interiors, but their feed looked static with dark, unedited photos and zero video storytelling.',
        strategy:
          'Created a bi-weekly shoot system capturing cheese pulls, iced matcha pours, and sunlit table moments. Paired organic Reels with local 5km Meta ads targeting young women and friend groups.',
        results: [
          { num: '2.4M+', label: 'Organic & Local Views' },
          { num: '3.8x', label: 'Weekend Reservations' },
          { num: '+19K', label: 'New Local Followers' },
        ],
        deliverables: [
          '16 Monthly Vertical Reels (Shot & Edited)',
          'Full Instagram Grid & Highlight Revamp',
          '18 Micro-Foodie Tasting Invitations',
          'Local Geo-Fenced Meta Reservation Ads',
        ],
      },
      ar: {
        client: 'Miel Brunch & Bistro',
        category: 'مطعم وكافيه · إنستغرام وتيك توك',
        title: 'تحويل كافيه هادئ إلى وجهة برانش محجوزة بالكامل في الويك إند',
        summary:
          'إعادة بناء كاملة لحسابات إنستغرام وتيك توك عبر فيديوهات Reels شهية بتصوير POV، وتجارب الفود بلوجرز، وإعلانات ممولة للمنطقة المحيطة.',
        highlight: '3.8x حجوزات الويك إند',
        storyChallenge: 'أكل ممتاز لكن بدون حضور رقمي وحجوزات ضعيفة وسط الأسبوع.',
        storyStrategy: 'فيديوهات تحضير شهية + دعوات فود بلوجرز + إعلانات في نطاق 5 كم.',
        storyImpact: '2.4 مليون مشاهدة محلية وزيادة الحجوزات 3.8 أضعاف.',
        facts: [
          { label: 'العميل', value: 'Miel Brunch & Bistro' },
          { label: 'الدور', value: 'مديرة السوشيال ميديا' },
          { label: 'المنصات', value: 'IG Reels · TikTok · Meta Ads' },
          { label: 'المدة', value: '4 أشهر (مستمر)' },
        ],
        insight:
          'الناس مش بتحجز في مطعم عشان شافت المنيو، الناس بتحجز عشان حست إنها عايزة تقعد على الترابيزة دي مع أصحابها.',
        challenge:
          'المطعم كان عنده أطباق رائعة وديكور مبهج، لكن الصفحة كانت جامدة وبها صور تقليدية من غير أي فيديوهات أو روح شبابية.',
        strategy:
          'أسست جدول تصوير كل أسبوعين يركز على لحظات صب المشروبات وتقديم الأطباق في ضوء الشمس، وربطت أنجح الـ Reels بإعلانات محلية في نطاق 5 كيلومترات حول الفرع.',
        results: [
          { num: '2.4M+', label: 'مشاهدة محلية وعضوية' },
          { num: '3.8x', label: 'زيادة حجوزات الويك إند' },
          { num: '+19K', label: 'متابع جديد مهتم بالمكان' },
        ],
        deliverables: [
          'تصوير ومونتاج 16 Reel شهرياً',
          'إعادة تنسيق الـ Grid والـ Highlights',
          'تنظيم 18 زيارة تذوق مع فود بلوجرز',
          'حملات Meta ممولة للحجز المباشر',
        ],
      },
    },
    {
      id: 2,
      image: '/images/case-fmcg.jpg',
      year: '2025',
      en: {
        client: 'Kafu Specialty Coffee & Bites',
        category: 'Coffee Shop & Retail · TikTok Engine',
        title: 'Building a Cult Coffee Community & 3x Grab-and-Go Cup Sales',
        summary:
          'Launched an energetic TikTok & Reels series around iced coffee recipes, barista banter, and colorful seasonal cup drops.',
        highlight: '3.2M Reach',
        storyChallenge: 'Hard to stand out among dozens of specialty coffee shops.',
        storyStrategy: 'Relatable barista skits + aesthetic drink ASMR + cup sleeve UGC.',
        storyImpact: '3.2M organic reach and 3x daily iced-drink takeaway velocity.',
        facts: [
          { label: 'Client', value: 'Kafu Coffee & Bites' },
          { label: 'Role', value: 'Social & Content Lead' },
          { label: 'Platforms', value: 'TikTok · Instagram' },
          { label: 'Timeline', value: '6 Months' },
        ],
        insight:
          'Gen-Z coffee lovers don’t follow coffee beans—they follow the daily ritual, the cup aesthetic, and the friendly baristas.',
        challenge:
          'Kafu had great beans and vibrant packaging, but low engagement and almost no repeat customer tagging on social.',
        strategy:
          'Turned their baristas into relatable on-camera personalities, launched a “Guess the Secret Drink” weekly TikTok format, and created Instagram-worthy cup stickers that drove daily Story reposts.',
        results: [
          { num: '3.2M', label: 'Organic Campaign Reach' },
          { num: '3.0x', label: 'Takeaway Cup Velocity' },
          { num: '+240%', label: 'Story Tags & UGC' },
        ],
        deliverables: [
          'Weekly TikTok & Reels Trend Calendar',
          'Drink ASMR & Barista Storytelling Series',
          'User-Generated Story Repost Loop',
          'Seasonal Summer Menu Launch Campaign',
        ],
      },
      ar: {
        client: 'محمصة وكافيه كفو',
        category: 'كافيه ومتجر قهوة · تيك توك وإنستغرام',
        title: 'بناء مجتمع شبابي للقهوة ورفع مبيعات المشروبات 3 أضعاف',
        summary:
          'إطلاق سلسلة فيديوهات مرحة على تيك توك وإنستغرام تجمع بين أصوات تحضير القهوة ASMR، يوميات الباريستا، وإصدارات الأكواب الموسمية.',
        highlight: '3.2M وصول',
        storyChallenge: 'منافسة شرسة بين عشرات الكافيهات في نفس المنطقة.',
        storyStrategy: 'فيديوهات باريستا خفيفة الدم + ASMR + تشجيع صور الزبائن.',
        storyImpact: '3.2 مليون وصول عضوي وتضاعف مبيعات الـ Takeaway 3 مرات.',
        facts: [
          { label: 'العميل', value: 'محمصة وكافيه كفو' },
          { label: 'الدور', value: 'قائدة المحتوى والسوشيال' },
          { label: 'المنصات', value: 'TikTok · Instagram' },
          { label: 'المدة', value: '6 أشهر' },
        ],
        insight:
          'الشباب مبيدوروش على نوع البن قد ما بيدوروا على المود الحلو، شكل الكوباية في الصورة، وخفة دم فريق المكان.',
        challenge:
          'المنتج كان ممتاز والعبوات مبهجة، لكن التفاعل ضعيف والعملاء مبيصوروش الأكواب على الستوري.',
        strategy:
          'حوّلنا الباريستا لوجوه مألوفة في فيديوهات تيك توك خفيفة، وأطلقنا تحدي أسبوعي لمشروبات سريّة مع ستيكرات لطيفة على الأكواب شجعت العملاء على التصوير والمشاركة يومياً.',
        results: [
          { num: '3.2M', label: 'وصول عضوي للمحتوى' },
          { num: '3.0x', label: 'مبيعات المشروبات اليومية' },
          { num: '+240%', label: 'نمو الستوريهات من العملاء' },
        ],
        deliverables: [
          'خطة ترندات أسبوعية لـ TikTok وReels',
          'سلسلة فيديوهات ASMR وتجربة المشروبات',
          'حملة تشجيع محتوى العملاء UGC',
          'إطلاق منيو الصيف المثلج',
        ],
      },
    },
    {
      id: 3,
      image: '/images/case-fashion.jpg',
      year: '2025',
      en: {
        client: 'Bloom Gift & Concept Store',
        category: 'Local Boutique & Shop · Social Commerce',
        title: 'Scaling a Local Gift & Lifestyle Shop From DM Chaos to 2.5x Orders',
        summary:
          'Created aesthetic unboxing Reels, curated gift-guide carousels, and automated DM keyword replies that doubled monthly shop revenue.',
        highlight: '2.5x Shop Orders',
        storyChallenge: 'Followers asked prices in comments and dropped off before buying.',
        storyStrategy: 'Gift-guide carousels + unboxing ASMR + automated DM checkout.',
        storyImpact: '2.5x monthly orders and 45K+ saves on gift guide posts.',
        facts: [
          { label: 'Client', value: 'Bloom Concept Store' },
          { label: 'Role', value: 'Social Media Manager' },
          { label: 'Platforms', value: 'Instagram · ManyChat · Meta' },
          { label: 'Timeline', value: '5 Months' },
        ],
        insight:
          'Shoppers save gift ideas weeks before an occasion—if your carousel teaches them how to gift, they come straight back to buy.',
        challenge:
          'Bloom sold candles, accessories, and curated gift boxes, but missed dozens of DM inquiries daily and lacked consistent product storytelling.',
        strategy:
          'Designed savable “Gifts Under 500 EGP” & “Bestie Box” carousels, filmed cozy packing/unboxing Reels, and connected ManyChat so commenting “BOX” instantly sent product links.',
        results: [
          { num: '2.5x', label: 'Monthly Online & Store Orders' },
          { num: '45K+', label: 'Carousel Post Saves' },
          { num: '-65%', label: 'DM Response Time' },
        ],
        deliverables: [
          'Savable Carousel Templates & Copy',
          'Unboxing & Packing ASMR Reels Series',
          'ManyChat Comment-to-DM Automation',
          'Mother’s Day & Eid Gifting Campaigns',
        ],
      },
      ar: {
        client: 'Bloom Gift & Concept Store',
        category: 'متجر هدايا ولايف ستايل · مبيعات السوشيال',
        title: 'مضاعفة طلبات متجر هدايا واكسسوارات 2.5 مرة عبر الكاروسيل والـ Reels',
        summary:
          'تصميم بوستات كاروسيل مرجعية لاختيار الهدايا، وفيديوهات تغليف مبهجة (Unboxing)، وربط التعليقات بردود DM فورية.',
        highlight: '2.5x طلبات المتجر',
        storyChallenge: 'العملاء بيسألوا عن الأسعار في الكومنتات ويتأخر الرد فتضيع البيعة.',
        storyStrategy: 'كاروسيل ترشيحات هدايا + فيديوهات تغليف + رد تلقائي في الـ DM.',
        storyImpact: 'تضاعف المبيعات 2.5 مرة وأكثر من 45 ألف Save للبوستات.',
        facts: [
          { label: 'العميل', value: 'Bloom Concept Store' },
          { label: 'الدور', value: 'مديرة السوشيال ميديا' },
          { label: 'المنصات', value: 'Instagram · ManyChat · Meta' },
          { label: 'المدة', value: '5 أشهر' },
        ],
        insight:
          'البنات بيحفظوا أفكار الهدايا قبل المناسبة بأسابيع — لما الكاروسيل يرتب لهم الاختيارات حسب الميزانية، بيرجعوا يطلبوا منك فوراً.',
        challenge:
          'المتجر عنده شموع وهدايا واكسسوارات تحفة، لكن الرد على الرسائل كان بيتأخر والصفحة محتاجة أفكار تخلي البوستات تتحفظ وتتشير.',
        strategy:
          'صممنا سلسلة كاروسيل «هدايا تحت 500 جنيه» و«بوكس صاحبتك»، وصورنا فيديوهات تغليف الطلبات بأسلوب هادئ ومبهج مع تفعيل أتمتة للرد بالأسعار واللينك فوراً عند كتابة كلمة BOX.',
        results: [
          { num: '2.5x', label: 'نمو الطلبات الشهرية' },
          { num: '45K+', label: 'حفظ لبوستات الكاروسيل' },
          { num: '-65%', label: 'تقليل وقت الرد على الرسائل' },
        ],
        deliverables: [
          'بوستات كاروسيل تفاعلية وقابلة للحفظ',
          'سلسلة Reels لتغليف وتجهيز الهدايا',
          'نظام رد تلقائي ManyChat من التعليقات',
          'حملات مواسم الهدايا والأعياد',
        ],
      },
    },
    {
      id: 4,
      image: '/images/case-beauty.jpg',
      year: '2026',
      en: {
        client: 'Glow Lab Beauty Shop',
        category: 'Skincare & Cosmetics Page · Full Funnel',
        title: '4.2x ROAS & Viral Routine Reels for a Local Skincare Store',
        summary:
          'Transformed complex skincare ingredients into bite-sized “Get Ready With Me” & routine carousels paired with conversion-focused Meta campaigns.',
        highlight: '4.2x Ad ROAS',
        storyChallenge: 'Audience felt confused by clinical skincare jargon and hesitated to buy.',
        storyStrategy: 'Relatable GRWM Reels + simple routine carousels + UGC reviews.',
        storyImpact: '4.2x ROAS and +165% growth in first-time D2C store buyers.',
        facts: [
          { label: 'Client', value: 'Glow Lab Beauty Shop' },
          { label: 'Role', value: 'Social & Campaign Lead' },
          { label: 'Platforms', value: 'Instagram · TikTok · Meta Ads' },
          { label: 'Timeline', value: '6 Months' },
        ],
        insight:
          'Girls don’t buy ingredients—they buy how their skin will glow before a morning coffee or a night out.',
        challenge:
          'The brand’s page read like a pharmacy leaflet, resulting in low saves and high cost-per-purchase on ads.',
        strategy:
          'Shifted the entire content voice to warm sisterly advice: “Morning Glow in 3 Steps”, real skin texture close-ups, and creator mini-reviews boosted directly as Meta conversion ads.',
        results: [
          { num: '4.2x', label: 'Return on Ad Spend' },
          { num: '+165%', label: 'Online Store Revenue' },
          { num: '1.8M', label: 'Video Views in Q1' },
        ],
        deliverables: [
          'GRWM & Skincare Routine Video Series',
          'Educational Routine Carousel Library',
          '30+ Beauty Creator Seeding Rollout',
          'Meta Conversion & Retargeting Ads',
        ],
      },
      ar: {
        client: 'Glow Lab Beauty Shop',
        category: 'متجر عناية بالبشرة وتجميل · حملات متكاملة',
        title: 'تحقيق عائد إعلاني 4.2x عبر فيديوهات روتين البشرة وبوستات التوعية',
        summary:
          'تبسيط مكونات العناية بالبشرة في فيديوهات GRWM خفيفة وكاروسيل سهل الفهم مع حملات إعلانية موجهة للمبيعات.',
        highlight: '4.2x عائد إعلاني',
        storyChallenge: 'العميلات بيتلخبطوا من المصطلحات العلمية ويترددوا في الشراء.',
        storyStrategy: 'فيديوهات روتين يومي GRWM + كاروسيل مبسط + مراجعات عميلات.',
        storyImpact: 'عائد إعلاني 4.2x وزيادة مبيعات المتجر الإلكتروني بنسبة 165%.',
        facts: [
          { label: 'العميل', value: 'Glow Lab Beauty Shop' },
          { label: 'الدور', value: 'قائدة السوشيال والحملات' },
          { label: 'المنصات', value: 'Instagram · TikTok · Meta Ads' },
          { label: 'المدة', value: '6 أشهر' },
        ],
        insight:
          'البنت مبتشتريش اسم المادة الكيميائية — بتشتري الإحساس ببشرة نضرة ومشرقة قبل خروجة الصبح.',
        challenge:
          'محتوى الصفحة كان جاف وطبي زيادة عن اللزوم، مما تسبب في قلة التفاعل وارتفاع تكلفة الطلب في الإعلانات.',
        strategy:
          'حولنا نبرة الصفحة لنصائح قريبة ولطيفة: «روتين إشراقة الصبح في 3 خطوات»، تصوير قوام المنتجات عن قرب، وتجارب حقيقية لفتيات تم استخدامها كإعلانات تحويل مباشرة.',
        results: [
          { num: '4.2x', label: 'عائد الإنفاق الإعلاني ROAS' },
          { num: '+165%', label: 'نمو مبيعات المتجر' },
          { num: '1.8M', label: 'مشاهدة خلال الربع الأول' },
        ],
        deliverables: [
          'سلسلة فيديوهات GRWM وروتين البشرة',
          'مكتبة بوستات كاروسيل تعليمية جذابة',
          'إدارة حملة إرسال منتجات لـ 30 بلوجر',
          'حملات إعلانات المبيعات وإعادة الاستهداف',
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
        'A live look at vertical videos, menu drops, and savable carousels produced for restaurants, cafés, and shops. Click any item to watch or read the full caption.',
      tabAll: 'All Content',
      tabReels: 'Reels & Videos (9:16)',
      tabPosts: 'Posts & Carousels (4:5)',
      tryUploadBtn: 'Preview Your Own Video / Post',
    },
    ar: {
      num: '06',
      qLabel: 'معرض الأعمال المباشر',
      titlePrefix: 'فيديوهات ',
      titleEm: 'وبوستات',
      titleSuffix: ' السوشيال ميديا',
      subtitle:
        'نماذج من الـ Reels والتيك توك وبوستات الكاروسيل للمطاعم والمحلات. اضغطي على أي فيديو لتشغيله أو أي بوست لقراءة الـ Caption والنتائج.',
      tabAll: 'الكل',
      tabReels: 'فيديوهات Reels / TikTok',
      tabPosts: 'بوستات وكاروسيل',
      tryUploadBtn: 'جرّبي رفع فيديو أو بوست من جهازك للمعاينة',
    },
    reels: [
      {
        id: 'reel-1',
        platform: 'IG Reel',
        views: '1.1M Views',
        thumb: '/images/case-restaurant.jpg',
        // ضعي مسار الفيديو المحلي مثل '/videos/brunch-reel.mp4' عند توفره
        videoUrl: '',
        externalUrl: 'https://instagram.com',
        en: {
          client: 'Miel Brunch & Bistro',
          title: 'POV: Sunday Morning Hibiscus & Brioche Toast',
          hook: '“Wait until you see the sunlit corner table we saved for you ✨🥐”',
          caption:
            'Weekend brunch hits different when the brioche is warm and the hibiscus is ice-cold. Tag your brunch bestie & book your sunlit table via the link in bio!',
          metrics: [
            { label: 'Views', val: '1.1M' },
            { label: 'Saves', val: '18.4K' },
            { label: 'Shares', val: '9.2K' },
          ],
        },
        ar: {
          client: 'Miel Brunch & Bistro',
          title: 'تجرِبة فطار الصبح: بريوش دافئ مع مشروب الكركديه المثلج',
          hook: '«استنى تشوف أحلى ترابيزة في الشمس حجزناها لك النهاردة ✨🥐»',
          caption:
            'برانش الويك إند له طعم تاني مع البريوش الفريش والكركديه المثلج. اعملي تاج لصاحبتك واحجزوا ترابيزتكم من اللينك في البايو!',
          metrics: [
            { label: 'المشاهدات', val: '1.1M' },
            { label: 'الحفظ Save', val: '18.4K' },
            { label: 'المشاركات', val: '9.2K' },
          ],
        },
      },
      {
        id: 'reel-2',
        platform: 'TikTok',
        views: '890K Views',
        thumb: '/images/case-fmcg.jpg',
        videoUrl: '',
        externalUrl: 'https://tiktok.com',
        en: {
          client: 'Kafu Coffee & Bites',
          title: 'ASMR Iced Matcha & Espresso Pour in 15 Seconds',
          hook: '“Turn your volume up for the crispest iced pour in Cairo 🧊☕”',
          caption:
            'Zero syrups, 100% ceremonial matcha + double espresso shot. Which layer is your favorite? Drop a 🍵 or ☕ below!',
          metrics: [
            { label: 'Views', val: '890K' },
            { label: 'Saves', val: '12.1K' },
            { label: 'Comments', val: '1,420' },
          ],
        },
        ar: {
          client: 'محمصة وكافيه كفو',
          title: 'صوت تحضير آيس ماتشا وإسبريسو في 15 ثانية (ASMR)',
          hook: '«علّي الصوت واسمع أحلى صوت آيس كوفي في القاهرة 🧊☕»',
          caption:
            'ماتشا أصلية مع دبل شوت إسبريسو بدون إضافات صناعية. بتحبي أي طبقة أكتر؟ اكتبي 🍵 أو ☕ في الكومنتات!',
          metrics: [
            { label: 'المشاهدات', val: '890K' },
            { label: 'الحفظ Save', val: '12.1K' },
            { label: 'التعليقات', val: '1,420' },
          ],
        },
      },
      {
        id: 'reel-3',
        platform: 'IG Reel',
        views: '640K Views',
        thumb: '/images/case-fashion.jpg',
        videoUrl: '',
        externalUrl: 'https://instagram.com',
        en: {
          client: 'Bloom Concept Store',
          title: 'Pack a Cute Bestie Birthday Box With Me 🎀',
          hook: '“Comment BOX and I’ll send you the exact bundle link in 2 seconds 💌”',
          caption:
            'Soy vanilla candle + pearl drops + cozy knit wrap, tied with our signature blush silk ribbon. Ready to gift straight out of the box!',
          metrics: [
            { label: 'Views', val: '640K' },
            { label: 'DM Triggers', val: '3,850' },
            { label: 'Saves', val: '14.9K' },
          ],
        },
        ar: {
          client: 'Bloom Concept Store',
          title: 'يلا نجهز سوا ألطف بوكس هدية عيد ميلاد لصاحبتك 🎀',
          hook: '«اكتبي BOX في كومنت وهنبعتلك السعر واللينك في ثانية 💌»',
          caption:
            'شمعة فانيليا طبيعية + حلق لؤلؤ + شال ناعم مربوط بشريطة ستان وردي. جاهز للتقديم على طول!',
          metrics: [
            { label: 'المشاهدات', val: '640K' },
            { label: 'رسائل الشراء', val: '3,850' },
            { label: 'الحفظ Save', val: '14.9K' },
          ],
        },
      },
      {
        id: 'reel-4',
        platform: 'IG Reel',
        views: '520K Views',
        thumb: '/images/case-beauty.jpg',
        videoUrl: '',
        externalUrl: 'https://instagram.com',
        en: {
          client: 'Glow Lab Beauty Shop',
          title: '3-Step Glass Skin Morning Routine (Zero Filter)',
          hook: '“Stop layering 7 serums—your skin only needs these 3 drops ✨”',
          caption:
            'Cleanse, hydrate with peptide drops, seal with SPF. Watch the natural dewy glow in real daylight—no ring light tricks.',
          metrics: [
            { label: 'Views', val: '520K' },
            { label: 'Saves', val: '21.3K' },
            { label: 'Link Clicks', val: '4,100' },
          ],
        },
        ar: {
          client: 'Glow Lab Beauty Shop',
          title: 'روتين البشرة الزجاجية في 3 خطوات بس الصبح (بدون فلتر)',
          hook: '«بطلي تستخدمي 7 سيروم فوق بعض—بشرتك محتاجة الـ 3 خطوات دول بس ✨»',
          caption:
            'غسول لطيف، سيروم الببتيد للترطيب، وصن بلوك خفيف. النتيجة في ضوء الشمس الطبيعي بدون أي فلاتر.',
          metrics: [
            { label: 'المشاهدات', val: '520K' },
            { label: 'الحفظ Save', val: '21.3K' },
            { label: 'نقرات الشراء', val: '4,100' },
          ],
        },
      },
    ],

    posts: [
      {
        id: 'post-1',
        format: 'Carousel · 6 Slides',
        image: '/images/case-restaurant.jpg',
        handle: '@miel.bistro',
        en: {
          title: '5 Hidden Brunch Dishes You Haven’t Tried Yet',
          caption:
            'Slide 03 is our chef’s personal weekend obsession 🥞✨ Save this carousel before Friday morning so you don’t spend 20 minutes staring at the menu!',
          reach: '145K Reach',
          saves: '8.4K Saves',
        },
        ar: {
          title: '5 أطباق سرية في منيو البرانش لازم تجربيهم الويك إند ده',
          caption:
            'السلايد التالت هو المفضل عند الشيف 🥞✨ احفظي البوست قبل يوم الجمعة عشان تختاري طلبك بسرعة أول ما توصلي!',
          reach: '145K وصول',
          saves: '8.4K حفظ',
        },
      },
      {
        id: 'post-2',
        format: 'Carousel · 5 Slides',
        image: '/images/case-fashion.jpg',
        handle: '@bloom.conceptstore',
        en: {
          title: 'The Aesthetic Gift Guide: Cute Finds Under 500 EGP',
          caption:
            'Thoughtful gifting doesn’t have to break the bank 🎀 Swipe through our pastel picks for birthdays, graduations, and “just because” surprises.',
          reach: '210K Reach',
          saves: '19.2K Saves',
        },
        ar: {
          title: 'دليل الهدايا اللطيفة: أفكار شيك تحت 500 جنيه',
          caption:
            'الهدية الحلوة مش لازم تكون غالية 🎀 اسحبي الصور وشوفي اختياراتنا بألوان الباستيل لأعياد الميلاد والتخرج والمفاجآت.',
          reach: '210K وصول',
          saves: '19.2K حفظ',
        },
      },
      {
        id: 'post-3',
        format: 'Product Drop Post',
        image: '/images/case-fmcg.jpg',
        handle: '@kafu.roastery',
        en: {
          title: 'New Summer Cans Just Landed — Cold Brew Meets Peach',
          caption:
            'Crisp, sparkly, and 100% grab-and-go ready 🍑☕ Available starting today at all 3 branches & Talabat. Which flavor are you grabbing first?',
          reach: '98K Reach',
          saves: '4.7K Saves',
        },
        ar: {
          title: 'وصل حديثاً: كانز الصيف الجديد — كولد برو بالخوخ المنعش',
          caption:
            'طعم خفيف ومنعش وجاهز معاكي في أي خروجة 🍑☕ متوفر من النهاردة في الفروع وعلى طلبات. هتجربي أي نكهة الأول؟',
          reach: '98K وصول',
          saves: '4.7K حفظ',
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
        { num: '14M+', label: 'Organic & viral views across restaurants & shops' },
        { num: '+310%', label: 'Average engagement growth in 60 days' },
        { num: '240+', label: 'Reels, TikToks & campaign shoots produced' },
        { num: '15+', label: 'F&B, café & local retail brands scaled' },
      ],
    },
    ar: {
      num: '07',
      qLabel: 'النتائج بالأرقام',
      titlePrefix: 'أرقام ',
      titleEm: 'تتحدث',
      titleSuffix: ' عن الشغل',
      items: [
        { num: '14M+', label: 'مشاهدة عضوية عبر صفحات المطاعم والمحلات' },
        { num: '+310%', label: 'متوسط نمو التفاعل خلال أول 60 يوماً' },
        { num: '240+', label: 'فيديو Reel وTikTok وجلسات تصوير مُنفذة' },
        { num: '15+', label: 'مطعم وكافيه ومتجر محلي تم تطويرهم' },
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
          date: '2024 — Present',
          company: 'Peach & Co. Social Studio',
          role: 'Senior Social Media Manager',
          desc: 'Lead social strategy, Reels production, and Meta campaigns for 8 hospitality and retail accounts—turning small neighborhood spots into viral local favorites.',
          clients: [
            { tag: 'F&B', val: 'Miel Brunch & Bistro · Kafu Coffee · Crumb Bakery' },
            { tag: 'Shops', val: 'Bloom Concept Store · Glow Lab Beauty' },
          ],
        },
        {
          date: '2022 — 2024',
          company: 'Vibe Digital Agency',
          role: 'Social Media & Content Specialist',
          desc: 'Owned monthly calendars, on-site mobile shoots, influencer tastings, and community management for restaurants, dessert bars, and lifestyle pages.',
          clients: [
            { tag: 'Focus', val: '120+ Reels produced · 85+ micro-creator collaborations' },
            { tag: 'Impact', val: 'Average 2.6x increase in organic reach & DM inquiries' },
          ],
        },
        {
          date: '2021 — 2022',
          company: 'Freelance & Boutique Pages',
          role: 'Junior Content Creator',
          desc: 'Built Instagram aesthetics, Canva templates, and daily Story flows for emerging local shops, florists, and home-bakery pages.',
          clients: [
            { tag: 'Start', val: 'Turned 4 home-based businesses into storefront brands' },
          ],
        },
      ],
    },
    ar: {
      num: '08',
      qLabel: 'الخبرات العملية',
      titlePrefix: 'رحلتي ',
      titleEm: 'المهنية',
      titleSuffix: '',
      roles: [
        {
          date: '2024 — الآن',
          company: 'Peach & Co. Social Studio',
          role: 'مديرة سوشيال ميديا أولى',
          desc: 'قيادة استراتيجية المحتوى، تصوير الـ Reels، وإعلانات Meta لـ 8 حسابات مطاعم ومحلات—مع تحويل أماكن محلية إلى وجهات مشهورة.',
          clients: [
            { tag: 'مطاعم وكافيهات', val: 'Miel Brunch · محمصة كفو · Crumb Bakery' },
            { tag: 'متاجر', val: 'Bloom Concept Store · Glow Lab Beauty' },
          ],
        },
        {
          date: '2022 — 2024',
          company: 'Vibe Digital Agency',
          role: 'أخصائية سوشيال ميديا وصناعة محتوى',
          desc: 'إدارة الخطط الشهرية، التصوير الميداني داخل الفروع، زيارات البلوجرز، وإدارة التعليقات لمطاعم الحلويات والبرجر وصفحات اللايف ستايل.',
          clients: [
            { tag: 'الإنجاز', val: 'إنتاج +120 Reel · التنسيق مع +85 صانع محتوى' },
            { tag: 'الأثر', val: 'مضاعفة الوصول العضوي ورسائل الطلبات 2.6 مرة' },
          ],
        },
        {
          date: '2021 — 2022',
          company: 'عمل حر وصفحات متاجر ناشئة',
          role: 'صانعة محتوى ومصممة سوشيال',
          desc: 'بناء الهوية البصرية على إنستغرام وقوالب Canva وإدارة الستوري اليومية لمشاريع منزلية، محلات ورد، ومخابز محلية.',
          clients: [
            { tag: 'البداية', val: 'مساعدة 4 مشاريع أونلاين على افتتاح فروعها الأولى' },
          ],
        },
      ],
    },
  },

  clients: {
    en: {
      num: '09 · Clients & Pages',
      titlePrefix: "Brands I've ",
      titleEm: 'grown',
      sub: 'Restaurants, cafés, bakeries, gift boutiques, and beauty shops.',
      list: [
        { name: 'MIEL BISTRO', type: 'Brunch & Café' },
        { name: 'KAFU COFFEE', type: 'Specialty Roastery' },
        { name: 'BLOOM STORE', type: 'Gifts & Lifestyle' },
        { name: 'GLOW LAB', type: 'Beauty Shop' },
        { name: 'CRUMB BAKERY', type: 'Artisan Sweets' },
        { name: 'SMASH LAB', type: 'Burger Joint' },
        { name: 'PETAL & CO', type: 'Florist Studio' },
        { name: 'MATCHA BAR', type: 'Beverage Bar' },
        { name: 'ZEST KITCHEN', type: 'Healthy Bowls' },
      ],
    },
    ar: {
      num: '09 · عملاء وصفحات',
      titlePrefix: 'براندات ',
      titleEm: 'طوّرتها',
      sub: 'مطاعم، كافيهات، مخابز، متاجر هدايا، وصفحات تجميل.',
      list: [
        { name: 'MIEL BISTRO', type: 'مطعم برانش' },
        { name: 'KAFU COFFEE', type: 'كافيه ومحمصة' },
        { name: 'BLOOM STORE', type: 'متجر هدايا' },
        { name: 'GLOW LAB', type: 'مستحضرات تجميل' },
        { name: 'CRUMB BAKERY', type: 'مخبوزات وحلويات' },
        { name: 'SMASH LAB', type: 'مطعم برجر' },
        { name: 'PETAL & CO', type: 'محل ورد وهدايا' },
        { name: 'MATCHA BAR', type: 'بار مشروبات' },
        { name: 'ZEST KITCHEN', type: 'أكل صحي' },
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
        { name: 'CapCut Pro', tag: 'Reels & TikTok' },
        { name: 'Meta Business Suite', tag: 'Ads & Scheduling' },
        { name: 'Canva Pro', tag: 'Carousels & Stories' },
        { name: 'Notion', tag: 'Content Calendars' },
        { name: 'TikTok Studio', tag: 'Trends & Analytics' },
        { name: 'ManyChat', tag: 'DM Automation' },
        { name: 'Lightroom Mobile', tag: 'Feed Aesthetics' },
        { name: 'Figma', tag: 'Grid & Decks' },
        { name: 'Later / Planoly', tag: 'Grid Preview' },
      ],
    },
    ar: {
      num: '10 · أدوات العمل',
      titlePrefix: 'الأدوات ',
      titleEm: 'التي أبدع',
      titleSuffix: ' بها',
      sub: 'التخطيط، مونتاج الـ Reels، التصميم، أتمتة الرسائل، وتحليل الإعلانات.',
      list: [
        { name: 'CapCut Pro', tag: 'مونتاج Reels' },
        { name: 'Meta Business Suite', tag: 'إعلانات وجدولة' },
        { name: 'Canva Pro', tag: 'تصميم البوستات' },
        { name: 'Notion', tag: 'خطط المحتوى' },
        { name: 'TikTok Studio', tag: 'ترندات وتحليلات' },
        { name: 'ManyChat', tag: 'ردود الـ DM' },
        { name: 'Lightroom Mobile', tag: 'ألوان الصور' },
        { name: 'Figma', tag: 'تنسيق الـ Grid' },
        { name: 'Later / Planoly', tag: 'معاينة الصفحة' },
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
        ig: 'Instagram',
        tt: 'TikTok',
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
        ig: 'إنستغرام',
        tt: 'تيك توك',
        li: 'لينكدإن',
      },
    },
  },
};
