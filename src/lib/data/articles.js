export const articles = [
  // ============== HEALTH ==============
  {
    id: 'h1',
    sectionId: 'health',
    title: 'VO₂ Max Is the Single Best Mortality Predictor',
    subtitle: 'Why your aerobic ceiling matters more than your weight, your blood pressure, or your cholesterol — combined.',
    author: 'Dr. Mira Okonkwo',
    date: '2026-04-12',
    readTime: 9,
    hero: '#ff5c6d',
    body: [
      'In 2018, the Cleveland Clinic published a study of 122,007 patients followed for over a decade. The single strongest predictor of all-cause mortality was not smoking, not diabetes, not LDL cholesterol. It was cardiorespiratory fitness — measured as VO₂ max on a treadmill.',
      'A person in the lowest 25% of fitness for their age had a 5x higher risk of dying in the follow-up window than someone in the top 2.5%. That hazard ratio dwarfs almost every other modifiable risk factor in clinical medicine.',
      'The mechanism is not mysterious. VO₂ max is the rate at which mitochondria can extract oxygen from blood and convert it to ATP. It captures heart stroke volume, capillary density, mitochondrial mass, and metabolic flexibility in a single number. When that number is low, every system in the body is operating with less reserve.',
      'The good news: VO₂ max is the most trainable physiological variable in adults. A sedentary 50-year-old can move from the 20th percentile to the 80th percentile in 18 months with two structured sessions per week. The protocol that works is not complicated — it is just specific.',
      'Eighty percent of the volume should be Zone 2: a conversational pace where you can speak in full sentences but would prefer not to sing. The remaining twenty percent is true high-intensity intervals: four-by-four minute efforts at 90-95% of max heart rate, with three minutes of active recovery between.',
      'The math of compounding matters here too. Each 1 MET improvement in VO₂ max corresponds to roughly a 12% reduction in all-cause mortality. The bottom decile of 60-year-olds dying at twice the rate of the top decile is not an exaggeration. It is the headline finding of fifty years of exercise epidemiology.'
    ]
  },
  {
    id: 'h2',
    sectionId: 'health',
    title: 'The Apolipoprotein B Story',
    subtitle: 'Why one blood marker quietly outperformed LDL cholesterol — and why your doctor probably has not ordered it.',
    author: 'Dr. Henry Adesina',
    date: '2026-03-22',
    readTime: 7,
    hero: '#ff5c6d',
    body: [
      'For sixty years, the conversation about heart disease has been built around LDL cholesterol. It is the marker on every lipid panel, the target of every statin trial, the number patients ask their doctors about.',
      'The trouble is that LDL is a measurement of the cholesterol payload, not the particle delivering it. Two patients with identical LDL of 130 can have radically different particle counts — and it is the particle count that drives atherosclerosis. Apolipoprotein B (ApoB) measures every atherogenic particle directly. There is exactly one ApoB protein per particle, no exceptions.',
      'In Mendelian randomization studies — the closest thing to a randomized trial that genetics will allow — ApoB is causally linked to coronary disease at hazard ratios that LDL alone cannot match. The European Society of Cardiology now lists it as a primary target. American guidelines are catching up.',
      'For people in their 30s and 40s with a family history of heart disease, the ApoB result often reframes the entire risk picture. A "normal" LDL of 110 paired with an ApoB of 130 is a different conversation than the same LDL with an ApoB of 75.',
      'The test is cheap (under $30 in most US labs) and does not require fasting. Asking for it once is one of the highest-leverage things a healthy adult can do for their next forty years of cardiovascular biology.'
    ]
  },
  {
    id: 'h3',
    sectionId: 'health',
    title: 'Grip Strength: The Quietest Biomarker of Aging',
    subtitle: 'The cheapest test in geriatrics also happens to be one of the most predictive.',
    author: 'Dr. Yuki Tanaka',
    date: '2026-02-04',
    readTime: 5,
    hero: '#ff5c6d',
    body: [
      'In a 2015 Lancet study of 139,691 adults across 17 countries, every 5-kilogram decrease in grip strength was associated with a 16% increase in all-cause mortality. The signal was stronger than systolic blood pressure.',
      'Grip is a proxy. It captures whole-body muscle mass, neural drive, mitochondrial health, and — perhaps most importantly — the willingness to use the body. Sarcopenia, the age-related loss of muscle, is the silent epidemic of the second half of life.',
      'The fix is unglamorous: deadlifts, farmer carries, dead hangs. A 70-year-old who can hang from a bar for sixty seconds is in a different physiological reality than one who cannot lift a suitcase into an overhead bin. The training to move from the second to the first takes about six months.',
      'A dynamometer is fifty dollars. Test yourself. If your grip is below the 50th percentile for your age, treat it as the same kind of warning signal as a high blood pressure reading — and respond with the same urgency.'
    ]
  },

  // ============== SUPPLEMENTS ==============
  {
    id: 's1',
    sectionId: 'supplements',
    title: 'The Five Supplements With Real Evidence',
    subtitle: 'A short list, ranked by trial quality, mechanism, and how often they actually move a measurable biomarker.',
    author: 'Dr. Lena Marsh',
    date: '2026-04-19',
    readTime: 11,
    hero: '#6fd64a',
    body: [
      'The supplement industry is worth $170 billion. The evidence base supporting it could fit on a single shelf. The five compounds below are the ones where the trials are large, the mechanism is understood, and the biomarker movement is consistent across populations.',
      'Creatine monohydrate. Sixty years of trials, no signal of harm, modest but real benefits to lean mass and cognition in older adults. Five grams daily, dissolved in anything. Skip the loading phase — it does not matter at steady state.',
      'Vitamin D3 with K2. The evidence for D3 alone is mixed once you correct for sun exposure, but in the deficient population (still 40% of the developed world), supplementation reduces fracture risk and respiratory infection. Pair it with K2-MK7 to direct calcium to bone instead of soft tissue.',
      'Omega-3 (EPA + DHA). The REDUCE-IT trial moved this from "probably useful" to "clinically meaningful" for cardiovascular outcomes. Two grams of combined EPA + DHA daily, from a brand that publishes oxidation and heavy-metal testing.',
      'Magnesium glycinate. Most adults are subclinically deficient. The glycinate form crosses well, is easy on the gut, and the dose-response on sleep architecture is one of the cleaner results in the literature. 300-400 mg before bed.',
      'Protein. Yes, it is a supplement when consumed as whey or pea isolate. Hitting 1.6 g/kg of body weight per day is the biggest single nutrition lever for muscle preservation in adults over 50, and most people fall short by 30 to 50 grams.',
      'What is conspicuously not on this list: NMN, NR, resveratrol, multivitamins, ashwagandha, glutathione, "cellular sense" blends. The trials are small, the biomarkers move inconsistently, and the marketing is far ahead of the science.'
    ]
  },
  {
    id: 's2',
    sectionId: 'supplements',
    title: 'Rapamycin: The Most Interesting Drug Nobody Is Sure About',
    subtitle: 'The mTOR inhibitor extends lifespan in every animal it has been tested in. The human story is still being written.',
    author: 'Dr. Lena Marsh',
    date: '2026-03-08',
    readTime: 10,
    hero: '#6fd64a',
    body: [
      'Rapamycin is the only intervention to extend lifespan in every model organism it has been tested in — yeast, worms, flies, mice. In aged mice, it reverses immune dysfunction, restores cardiac function, and extends median lifespan by 15-25%.',
      'The mechanism is the inhibition of mTOR, a master regulator of cell growth and protein synthesis. When mTOR signaling is high, cells favor proliferation over repair. When it is dampened intermittently, autophagy ramps up and damaged proteins get cleared.',
      'The PEARL trial, which read out in 2024, showed measurable improvements in lean mass and bone density in adults taking 5-10 mg weekly, with a safety profile that surprised even the principal investigators. The signal was strongest in women.',
      'It is not a casual supplement. It requires a prescribing physician, consistent monitoring of lipids and glucose, and a willingness to manage a real pharmaceutical. The dose-response curve in humans is still being mapped, and the optimal protocol may differ between someone seeking metabolic benefit versus someone targeting immunosenescence.',
      'For most readers in their 30s and 40s, the right answer is to track the trials and revisit in three years. For readers over 65 with an experienced longevity physician, the conversation is more interesting today than it has ever been.'
    ]
  },
  {
    id: 's3',
    sectionId: 'supplements',
    title: 'The Multivitamin Reckoning',
    subtitle: 'The most popular supplement in America has, after 50 years of trials, almost no measurable effect on human health.',
    author: 'Dr. Theo Park',
    date: '2026-01-30',
    readTime: 6,
    hero: '#6fd64a',
    body: [
      'The Physicians Health Study II followed 14,641 male physicians for over a decade. Half got a daily multivitamin, half got placebo. The all-cause mortality difference was zero. The cardiovascular event difference was zero. The cognitive decline difference was zero.',
      'The COSMOS trial in 2022 provided a small signal for cognition, but the effect size was modest and the population was already nutritionally adequate. The trial result is best summarized as: a multivitamin will not hurt you, and it will not meaningfully help you, if you are already eating an adequate diet.',
      'The deeper issue is that "multivitamin" is a category, not a formulation. The 27 ingredients in a typical bottle were chosen by marketing departments, not pharmacologists. Doses are calibrated to RDA values from the 1960s, designed to prevent deficiency diseases, not to optimize biology.',
      'A more useful approach: test your blood, identify the specific deficiencies that show up (typically D, B12, magnesium, occasionally iron in menstruating women), and supplement those targets at clinically meaningful doses. Skip the rest. Your kidneys will thank you, and so will your wallet.'
    ]
  },

  // ============== WORKOUTS ==============
  {
    id: 'w1',
    sectionId: 'workouts',
    title: 'The Zone 2 Revolution',
    subtitle: 'The slowest training intensity in your week is doing the most for your mitochondria.',
    author: 'Coach Erika Solberg',
    date: '2026-04-22',
    readTime: 8,
    hero: '#ff8a1f',
    body: [
      'Zone 2 is the pace at which your body burns fat efficiently while keeping lactate accumulation at a minimum. It feels easy. Conversational. Like you are leaving something in the tank — because you are.',
      'For most adults, Zone 2 sits between 60-70% of max heart rate. Practically, it is the pace at which you can hold a full conversation but would not enjoy singing. If you cannot speak in complete sentences, you are working too hard.',
      'The metabolic adaptations from Zone 2 are not subtle. Mitochondrial density increases, lactate clearance improves, and the body becomes dramatically better at oxidizing fat as fuel. These are the foundational adaptations that allow harder training to produce results without breaking you.',
      'The protocol the elite endurance world has converged on is roughly 80/20: eighty percent of weekly volume in Zone 2, twenty percent at threshold or above. Most amateurs invert this — too much medium-hard work, not enough easy and not enough truly hard. They live in the "gray zone" and progress slowly.',
      'For a longevity-focused adult, three to four Zone 2 sessions of 45-60 minutes per week, paired with one VO₂ max interval session, is the program. It is unglamorous. It works.'
    ]
  },
  {
    id: 'w2',
    sectionId: 'workouts',
    title: 'Strength Training After 40 Is Non-Negotiable',
    subtitle: 'You will lose 1% of muscle mass per year after 40 unless you actively defend it. The defense is straightforward.',
    author: 'Coach Marcus Bell',
    date: '2026-03-15',
    readTime: 9,
    hero: '#ff8a1f',
    body: [
      'Sarcopenia is the slow erosion of muscle that begins in the fourth decade and accelerates through the seventh. By 80, an untrained person has lost roughly half of their peak muscle mass. The functional consequences are stair-climbing, falls, and the dignity of independence.',
      'The fix is heavy compound lifting, two to three sessions per week. The mistake most older lifters make is training too light — keeping reps in the 12-15 range out of caution. The hypertrophy and neural adaptations that protect against sarcopenia happen most efficiently in the 5-8 rep range, with weights that genuinely challenge you.',
      'A minimum effective program: squat or hinge variation, horizontal push, vertical pull, single-leg work. Three sets of five to eight reps each, with progressive overload week to week. Forty-five minutes, twice a week. That is the entire program.',
      'The single most underrated movement for adults over 50 is the loaded carry. Pick up two heavy objects and walk. Farmer carries, suitcase carries, overhead carries. They build grip, core stability, and the kind of integrated strength that maps directly to the demands of real life — moving boxes, holding grandchildren, standing up from the floor.'
    ]
  },
  {
    id: 'w3',
    sectionId: 'workouts',
    title: 'Mobility Is the Forgotten Pillar',
    subtitle: 'Strength without range of motion is fragility wearing a costume.',
    author: 'Coach Naya Rivera',
    date: '2026-02-18',
    readTime: 6,
    hero: '#ff8a1f',
    body: [
      'A 60-year-old who can squat to a low chair without using their hands has dramatically lower fall risk than one who cannot. A 70-year-old who can lie on the floor and stand up using only one hand has half the mortality risk of someone who needs both hands and a knee.',
      'These are not feats of strength. They are tests of mobility — the ability to move a joint through its functional range under control. Mobility is the most rapidly degraded physical capacity in modern life, and the easiest one to recover.',
      'Ten minutes a day of deliberate work on hip, ankle, thoracic spine, and shoulder range of motion, performed daily, will change your physical reality within a month. The Functional Range Conditioning system has codified this better than anyone — controlled articular rotations, progressive loading at end ranges, isometric holds at positions of weakness.',
      'The test you can run today: sit cross-legged on the floor without props, then stand up without using your hands. If you cannot, you have your starting program.'
    ]
  },

  // ============== MINDFULNESS ==============
  {
    id: 'm1',
    sectionId: 'mindfulness',
    title: 'The Default Mode Network and Why You Cannot Stop Thinking',
    subtitle: 'A network of brain regions activates whenever you are not focused on a task. Meditation quiets it. Here is what changes when it does.',
    author: 'Dr. Asha Patel',
    date: '2026-04-08',
    readTime: 9,
    hero: '#a07cff',
    body: [
      'The default mode network (DMN) is the brain\'s wandering circuit. It activates when you are not focused on the outside world — daydreaming, replaying conversations, simulating futures. It is also the seat of much of what we call rumination, anxiety, and self-referential thought.',
      'In experienced meditators, fMRI studies show DMN activity reduced by 30-50% during practice, with persistent reductions in baseline activity outside of practice. The same pattern shows up in psilocybin trials. The same pattern shows up after a long retreat.',
      'The interesting question is what this changes. Subjectively: less mental noise, more direct experience, more responsive rather than reactive engagement with the world. Objectively: lower cortisol, lower inflammatory markers, improved heart rate variability.',
      'The minimum effective dose, based on the meta-analyses, is about ten minutes a day for eight weeks before measurable changes appear in self-report and biomarker data. Twenty minutes is the inflection where the gains compound. Most people stop at three weeks because they do not feel anything dramatic. The neural changes are happening underneath the threshold of self-perception until they are not.',
      'Pick a tradition (Vipassana, Zen, Transcendental, secular focused-attention) and stay with it for ninety days. The novice mistake is sampling. The improvement is in the repetition.'
    ]
  },
  {
    id: 'm2',
    sectionId: 'mindfulness',
    title: 'The Breath Is the Steering Wheel of the Nervous System',
    subtitle: 'You cannot consciously slow your heart. You can consciously slow your breath, and the heart follows.',
    author: 'Dr. Caleb Wong',
    date: '2026-03-29',
    readTime: 5,
    hero: '#a07cff',
    body: [
      'The vagus nerve is the longest cranial nerve in the body. It runs from the brainstem through the heart, lungs, and gut, and it is the primary communication line of the parasympathetic nervous system — the "rest and digest" branch.',
      'Breath is the only autonomic function that we can directly override. When you exhale slowly, the vagus nerve signals the heart to slow. Heart rate variability — the beat-to-beat variation that is one of the cleanest biomarkers of nervous system health — increases with extended exhales.',
      'The protocol that has been studied most rigorously is the 4-7-8 cycle: inhale through the nose for 4 seconds, hold for 7, exhale through the mouth for 8. Five cycles, twice a day. It is also useful as an acute intervention during stress — three minutes will pull you out of sympathetic activation faster than almost anything else available.',
      'For people with anxiety, this is often a higher-leverage intervention than meditation, because it produces a felt physiological shift on the timescale of a single session. The downstream practice deepens with months. The first benefit shows up in days.'
    ]
  },
  {
    id: 'm3',
    sectionId: 'mindfulness',
    title: 'Attention as the Ultimate Currency',
    subtitle: 'In an economy designed to fragment your focus, sustained attention is itself a longevity practice.',
    author: 'Dr. Asha Patel',
    date: '2026-02-11',
    readTime: 7,
    hero: '#a07cff',
    body: [
      'The average knowledge worker switches tasks every 47 seconds. Each switch incurs a cognitive cost — research from UC Irvine suggests it takes 23 minutes to fully return to a task after an interruption. Most days, that recovery never happens.',
      'The cumulative effect over decades is what some researchers call "continuous partial attention" — a state in which the brain is never fully present to anything, never fully resting, never fully engaged. The cortisol cost is real. The cognitive cost is real. And the experiential cost — the felt quality of a life in which nothing is fully encountered — is real too.',
      'The discipline of single-tasking is, ironically, more demanding than meditation. You have to design environments, refuse interruptions, and resist the dopamine pull of novelty. The reward is the rediscovery that one thing done with full presence is more satisfying than ten things done halfway.',
      'Practical scaffolding: ninety-minute focus blocks with phone in another room, one screen at a time, intentional context-switching with a transition ritual rather than reflexive switching with no awareness. These are mundane. They are also the architecture of an undivided life.'
    ]
  },

  // ============== RELAXATION ==============
  {
    id: 'r1',
    sectionId: 'relaxation',
    title: 'Sleep Is the Most Important Thing You Are Not Optimizing',
    subtitle: 'The single most leveraged intervention for cognition, mood, and metabolic health is the one most adults shortchange every night.',
    author: 'Dr. Iris Bertelsen',
    date: '2026-04-25',
    readTime: 10,
    hero: '#4cc4f7',
    body: [
      'The 2018 paper by Walker et al. in Nature Reviews Neuroscience laid out the case more clearly than any preceding work: sleep is not a passive state. It is the period during which the glymphatic system clears beta-amyloid, memory consolidation moves information from hippocampus to cortex, and growth hormone restores muscle and bone.',
      'Sleeping less than seven hours a night is associated with a 13% increase in all-cause mortality compared to seven to eight hours. Six or fewer hours doubles the risk of stroke. The metabolic consequences — insulin resistance after a single night of restriction — are clinically significant and reversible only with recovery sleep.',
      'The architecture matters as much as the duration. Deep sleep (slow-wave) clusters in the first half of the night and is the period of glymphatic clearance and growth hormone release. REM clusters in the second half and is the period of emotional processing and creative integration. Cutting either end of the night sacrifices something irreplaceable.',
      'The interventions that work, in descending order of impact: a consistent sleep window (within 30 minutes), a cool bedroom (65-67°F), no alcohol within three hours of bed, no caffeine within ten hours, and morning sunlight within an hour of waking to anchor circadian rhythm.',
      'Avoid the common failure mode of treating sleep as the variable that absorbs the day\'s overflow. Schedule sleep first, then schedule everything else. It will feel like a constraint for two weeks. After that, it will feel like the foundation that makes the rest of the life work.'
    ]
  },
  {
    id: 'r2',
    sectionId: 'relaxation',
    title: 'The Sauna Protocol That Halves Your Cardiovascular Risk',
    subtitle: 'A 20-year Finnish study found that men who sauna 4-7 times a week had 50% lower cardiovascular mortality than those who used it once.',
    author: 'Dr. Iris Bertelsen',
    date: '2026-03-12',
    readTime: 7,
    hero: '#4cc4f7',
    body: [
      'The KIHD study followed 2,315 middle-aged Finnish men for 20 years. The results, when published in 2015, were striking enough that JAMA Internal Medicine ran them as a feature: regular sauna use cut cardiovascular mortality nearly in half, with a dose-response relationship across frequency.',
      'The mechanism appears to be heat acclimation — a passive cardiovascular workout that raises core body temperature, increases stroke volume, and improves vascular function. Forty minutes at 80-100°C produces heart rate elevation comparable to a moderate jog.',
      'Heat shock proteins, which assist in protein folding and clear damaged proteins, are upregulated by sauna in a way that mimics caloric restriction. These same proteins are implicated in neurodegeneration when their function declines, and the sauna effect on Alzheimer\'s incidence in the same Finnish cohort was a 65% reduction in the highest-frequency group.',
      'Practical protocol: 15-20 minutes per session, four to seven sessions per week, 80-90°C, with adequate hydration and a cool-down period after. Cold plunge afterward is optional and provides an additional sympathetic-to-parasympathetic shift, but it is not the active ingredient. The heat is.'
    ]
  },
  {
    id: 'r3',
    sectionId: 'relaxation',
    title: 'The Forgotten Skill of Doing Nothing',
    subtitle: 'A defense of unstructured time in an age that has erased it.',
    author: 'Dr. Felix Moreno',
    date: '2026-02-26',
    readTime: 6,
    hero: '#4cc4f7',
    body: [
      'The Italians call it dolce far niente — the sweetness of doing nothing. The Dutch have niksen, the Japanese have ma, the German Romantics had Müßiggang. Every culture that thought seriously about the good life carved out vocabulary for unstructured rest, because they noticed it does not happen by default.',
      'In the modern attention economy, doing nothing has become, paradoxically, harder than work. Every spare moment offers itself up to a podcast, a feed, a notification, a small productive task. The texture of true idleness — sitting on a bench, watching light move across a wall, allowing the mind to drift without input — has become unfamiliar to most adults.',
      'The neuroscience suggests this matters. The default mode network, when allowed to wander unprompted, is where creative connections form, where emotional processing happens, where the day\'s experiences integrate into autobiographical memory. A life of unbroken stimulation does not allow this work to occur.',
      'The practice is uncomfortable at first. Twenty minutes of genuine idleness will feel anxious to anyone who has not done it in years. Stay with it. The discomfort is the muscle being asked to work after long disuse.'
    ]
  },

  // ============== VACATION ==============
  {
    id: 'v1',
    sectionId: 'vacation',
    title: 'Why Two Weeks Off Beats Four Long Weekends',
    subtitle: 'Cortisol does not normalize until day eight. The math of the proper vacation.',
    author: 'Dr. Sophie Lange',
    date: '2026-04-15',
    readTime: 6,
    hero: '#ff77b1',
    body: [
      'A 2016 study at the University of Helsinki tracked stress biomarkers across vacation periods of varying lengths. The headline finding: cortisol, perceived stress, and sleep quality begin meaningful normalization around day five and reach baseline around day eight.',
      'A long weekend, then, captures the disruption of travel without ever crossing into recovery. Four three-day breaks across a year produce roughly the same physiological reset as zero — the body never gets past the unwinding phase. Two two-week vacations produce the recovery curves of a sabbatical.',
      'The American norm of taking vacations in three- and four-day fragments is not actually a vacation pattern. It is a relocation pattern. The work mind does not switch off in 72 hours, and the body does not switch off until the work mind does.',
      'If you can take only one trip a year, make it long. Two weeks minimum. The first week is the cost of admission. The second week is the vacation.'
    ]
  },
  {
    id: 'v2',
    sectionId: 'vacation',
    title: 'The Slow Travel Manifesto',
    subtitle: 'Three weeks in one village will change you in ways three weeks across nine cities never will.',
    author: 'Hana Volkov',
    date: '2026-03-19',
    readTime: 8,
    hero: '#ff77b1',
    body: [
      'The dominant model of modern travel is consumption: a list of cities, monuments, restaurants, and experiences to be ticked off. A two-week itinerary often touches five countries, with each location compressed to "the highlights." The photographic record is impressive. The experiential record is shallow.',
      'Slow travel inverts this. You pick one place, you stay long enough that you stop being a tourist, and you let the place become familiar. You learn the bakery. You learn the morning route. You learn the rhythm of evenings, which only reveals itself after a week.',
      'The longevity case for slow travel is the parasympathetic case. The constant stimulation and decision-making of multi-city itineraries keeps cortisol elevated. A single base, with daily walks through the same streets, allows the nervous system to settle in a way that "vacation" rarely does.',
      'The aesthetic case is that you come home with a sense of having been somewhere, rather than a sense of having photographed it. The difference is whether the trip changes you, or whether it merely fills your camera roll.'
    ]
  },
  {
    id: 'v3',
    sectionId: 'vacation',
    title: 'The Re-Entry Protocol',
    subtitle: 'How to come back from vacation without erasing the recovery in three days.',
    author: 'Dr. Sophie Lange',
    date: '2026-01-22',
    readTime: 5,
    hero: '#ff77b1',
    body: [
      'The standard re-entry pattern: fly home Sunday, work Monday, by Wednesday the cortisol levels are back to pre-vacation baseline. Two weeks of recovery erased in 72 hours of email triage.',
      'The professionals who maintain the gains have a re-entry protocol. It usually looks like this: arrive home a full day before returning to work. Spend that day at home pace — slow morning, walk, an early dinner. The first day back is meetings-only with no inbox triage. The first week back is a hard 5pm cutoff.',
      'The structural change that helps most is to schedule a recurring "re-entry day" the day after every vacation, blocked off the calendar before the trip is even booked. It is the difference between landing on a runway and crashing into one.'
    ]
  },

  // ============== FINANCIAL ==============
  {
    id: 'f1',
    sectionId: 'financial',
    title: 'Planning for 100 Years',
    subtitle: 'The standard retirement model assumes a 25-year retirement. People born today will likely have 35-50. The math changes.',
    author: 'Eleanor Whitfield, CFP',
    date: '2026-04-09',
    readTime: 9,
    hero: '#1fc69a',
    body: [
      'The retirement planning frameworks most adults grew up with were calibrated for a different demographic reality. Social Security was designed in 1935, when life expectancy at birth was 61. The 4% safe withdrawal rate was modeled in the 1990s using 30-year retirement horizons.',
      'A healthy 50-year-old today, particularly one engaged with the longevity practices in this almanac, has a non-trivial probability of reaching 95. A 60-year-old retiree may need a portfolio that funds 35-40 years rather than 25. The same accumulated capital that comfortably funded a 1970s retirement will not fund a 2050s one.',
      'The implications are concrete. The withdrawal rate that survives a 40-year retirement at 95% confidence is closer to 3% than 4%. The equity allocation that makes sense for a 60-year-old expecting a 35-year horizon is closer to a 45-year-old\'s portfolio than to the traditional bond-heavy retirement allocation.',
      'The healthcare line is also reshaped. The probability of needing some form of long-term care after 80 is roughly 70%. The average duration is approaching three years. Self-funding this from a single retirement portfolio that also has to last to 95 is a difficult math problem if it has not been planned for from the start.'
    ]
  },
  {
    id: 'f2',
    sectionId: 'financial',
    title: 'Time as the Asset You Are Underpricing',
    subtitle: 'The financial decisions that buy back hours of your life are usually the highest-return decisions you will make.',
    author: 'Eleanor Whitfield, CFP',
    date: '2026-03-05',
    readTime: 6,
    hero: '#1fc69a',
    body: [
      'A 35-year-old has roughly 25,000 days remaining at average life expectancy. A 50-year-old has 13,000. These numbers are smaller than they feel, and the asymmetry of time spent on work versus the rest of life shifts decisively past midlife.',
      'The financial frame most people use is to maximize savings rate and asset accumulation, with the implicit goal of buying time later. The trouble is that the days bought at 75 are not interchangeable with the days spent at 35 — the body, the relationships, and the projects available are categorically different.',
      'A higher-leverage frame: ask which financial decisions buy time back today. A cleaning service that returns four hours a week is, at most income levels, a higher hourly return than the equivalent saved into an index fund. A shorter commute, even at lower nominal pay, often dominates a longer one financially when you price the recovered hours properly.',
      'This is not an argument against saving. It is an argument that saving is one tool among several, and the conversion of money into time is itself a financial discipline that deserves the same rigor.'
    ]
  },
  {
    id: 'f3',
    sectionId: 'financial',
    title: 'Healthcare Runway: The Most Underplanned Line Item',
    subtitle: 'The largest expense of your last decade is probably not on your spreadsheet.',
    author: 'Marcus Tan, CFA',
    date: '2026-02-19',
    readTime: 7,
    hero: '#1fc69a',
    body: [
      'Fidelity\'s annual estimate of healthcare costs in retirement for a couple retiring at 65 has crossed $315,000 in 2026 — and that is for a couple in average health, not a couple with a complex condition. The figure does not include long-term care, dental, or any premium services.',
      'The structural problem is that this expense is back-loaded. The first decade of retirement is relatively cheap. The last decade — particularly the years requiring assisted living or memory care — can run $100,000 to $150,000 per year. A retirement portfolio drawn down at a steady rate fails this geometry.',
      'The planning fix is to model healthcare separately from general retirement spending, with its own accumulation target and its own conservative growth assumption. Health Savings Accounts, when funded aggressively from age 35 onward and invested rather than spent annually, become one of the highest-leverage tax-advantaged vehicles in American tax law for exactly this purpose.',
      'For higher-net-worth households, the question becomes long-term care insurance vs. self-funding vs. hybrid life products. There is no universal answer. There is a planning conversation that almost no one has at 50, and almost everyone wishes they had at 75.'
    ]
  },

  // ============== LITERATURE ==============
  {
    id: 'l1',
    sectionId: 'literature',
    title: 'The Longevity Reading List: Five Essential Books',
    subtitle: 'Annotated and ranked. The five books that will change how you think about ageing more than any single article ever could.',
    author: 'Owen Castell',
    date: '2026-04-21',
    readTime: 8,
    hero: '#f6b21d',
    body: [
      '"Outlive" by Peter Attia. The most rigorous popular treatment of longevity medicine yet written. Attia\'s framework of the four horsemen — cardiovascular disease, cancer, neurodegenerative disease, metabolic disease — is the cleanest organizing structure for thinking about modifiable mortality risk that exists in print. Read the chapters on Zone 2, ApoB, and stability training twice.',
      '"Lifespan" by David Sinclair. Sinclair\'s lab does the science behind much of the NAD+ and sirtuin discourse, and the book is the most accessible entry into the molecular biology of ageing. The hype is dialed up — read it with a skeptical eye — but the underlying chemistry is real and beautifully explained.',
      '"Why We Sleep" by Matthew Walker. Some of the specific claims have been challenged since publication, but the central argument — that sleep is not a passive recovery state but an active period of biological work — is correct, and the book is the reason millions of people now take their sleep seriously. Read it once, and your sleep will improve for the rest of your life.',
      '"Being Mortal" by Atul Gawande. Not a longevity book in the optimization sense, but the most important book in print about how the last decade of a life can be designed well rather than badly. The hospice and assisted-living chapters are required reading for anyone planning for their own ageing, or their parents\'.',
      '"The Comfort Crisis" by Michael Easter. The argument is that modern life has eliminated the productive stresses — cold, exertion, hunger, boredom — that the human body evolved to require. The book reframes longevity not as the avoidance of stress but as the wise application of it.'
    ]
  },
  {
    id: 'l2',
    sectionId: 'literature',
    title: 'Why Read Fiction in a Library of Self-Help',
    subtitle: 'The longevity case for novels — and the specific kind of cognitive flexibility that nothing else builds.',
    author: 'Owen Castell',
    date: '2026-03-26',
    readTime: 7,
    hero: '#f6b21d',
    body: [
      'A 2016 Yale study followed 3,635 adults over 50 for 12 years and found that those who read books for 30 minutes a day had a 23% reduction in mortality compared to non-readers. Magazine and newspaper reading produced no equivalent effect. The signal was specifically in books.',
      'The proposed mechanism is "deep reading" — sustained, immersive engagement with long-form narrative — which engages the brain differently than fragmented digital reading. fMRI studies of fiction reading in particular show activation patterns that mirror the experience being described, including in social cognition and theory-of-mind regions.',
      'The recommendation here is not to read more longevity books. It is to read more novels. Literary fiction in particular has been shown to improve theory-of-mind performance — the ability to model what other people are thinking and feeling — and the social health benefits that follow from that capacity are themselves powerful longevity inputs.',
      'A reasonable target: one novel a month, alongside whatever else you read. Choose something a bit harder than your default reading level. The cognitive workout is real, and the side effect is the most enjoyable form of it on offer.'
    ]
  },
  {
    id: 'l3',
    sectionId: 'literature',
    title: 'On Re-Reading',
    subtitle: 'The longest-lived readers do not read more books. They read better books, more carefully, more than once.',
    author: 'Maren Halvorsen',
    date: '2026-01-15',
    readTime: 5,
    hero: '#f6b21d',
    body: [
      'The dominant model of reading in the productivity culture is consumption: how many books per year, queues, summaries, "books I finished in 2025." The implicit promise is that volume produces wisdom.',
      'The classical model of reading was the inverse. A small number of books read carefully, marked, returned to, argued with over a lifetime. Montaigne re-read Plutarch every year. Borges read the same encyclopedias until he had memorized whole volumes. Their reading lives were narrower in title count and deeper in meaning.',
      'A modern application: pick three books per year that you intend to re-read every five years for the rest of your life. They will reveal different things at 40 than at 30, and different things again at 60. The book does not change. You do, and the book becomes a measuring stick for the change.',
      'This is not anti-modern. It is a recognition that the books that actually shape a life are not the new ones you read once. They are the old ones you read again, and again, until they become a kind of mental architecture you live inside.'
    ]
  }
];

export const articlesBySection = (sectionId) => articles.filter((a) => a.sectionId === sectionId);
export const articleById = (id) => articles.find((a) => a.id === id);
export const featuredArticles = () => articles.filter((a) => ['h1', 'r1', 'w1', 'm1'].includes(a.id));
