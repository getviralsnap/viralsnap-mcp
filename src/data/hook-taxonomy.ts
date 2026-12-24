export type HookFamilyId =
  | 'problem_pain_recognition'
  | 'curiosity_open_loop'
  | 'outcome_transformation'
  | 'demonstration_proof'
  | 'contrarian_reframe'
  | 'question_self_id'
  | 'comparison_choice'
  | 'story_situation_entry'
  | 'social_proof_authority'
  | 'pattern_interrupt_surprise';

export interface HookFamilyDefinition {
  code: string;
  id: HookFamilyId;
  title: string;
  coreInvitation: string;
  definition: string;
  observableSignals: string;
  avoidConfusingWith: string;
  mechanisms: readonly string[];
  bestFormats: readonly string[];
  adaptationTip: string;
  example: string;
  rewritePatternEn: string;
  rewritePatternZh: string;
}

export const HOOK_TAXONOMY_URL =
  'https://getviralsnap.com/resources/instagram-reel-hook-taxonomy';

export const HOOK_FAMILIES: readonly HookFamilyDefinition[] = [
  {
    code: '01',
    id: 'problem_pain_recognition',
    title: 'Problem / Pain Recognition',
    coreInvitation: 'Recognize a frustration, risk, cost, or unwanted state',
    definition:
      'Names a frustration, risk, cost, or unwanted state the audience already recognizes.',
    observableSignals:
      'A specific pain, consequence, or "you are doing this wrong" moment.',
    avoidConfusingWith:
      'A vague negative statement with no audience-relevant tension.',
    mechanisms: ['Specificity', 'Frustration', 'Risk'],
    bestFormats: ['Talking head', 'Pain text overlay', 'Slideshow Slide 1'],
    adaptationTip:
      'Anchor the pain in a real product truth; keep the problem recognizable, not exaggerated.',
    example:
      'If your product photos look flat, check the light before you buy a new camera.',
    rewritePatternEn:
      'If you keep dealing with {pain}, check {mechanism} before spending more on {alternative}.',
    rewritePatternZh:
      '如果你还在为{pain}反复踩坑，先看懂{mechanism}再决定要不要买{alternative}。',
  },
  {
    code: '02',
    id: 'curiosity_open_loop',
    title: 'Curiosity / Open Loop',
    coreInvitation: 'Stay for a relevant answer, reveal, or missing piece',
    definition:
      'Signals a relevant answer, reveal, explanation, or next step while withholding it briefly.',
    observableSignals: 'A missing piece, preview, tease, or unresolved "why/how."',
    avoidConfusingWith:
      'Confusion for its own sake or an answer that never arrives.',
    mechanisms: ['Reveal', 'Prediction', 'Information gap'],
    bestFormats: ['Spoken tease', 'Listicle carousel', 'Montage'],
    adaptationTip:
      'Make the payoff specific enough to be credible and resolve the loop early enough to earn trust.',
    example:
      'There is one checkout setting I check before I change the headline.',
    rewritePatternEn:
      'There is one detail in {topic} most people miss until they see {payoff}.',
    rewritePatternZh:
      '关于{topic}，90% 的人都忽略了这 1 个细节，直到看到{payoff}才明白。',
  },
  {
    code: '03',
    id: 'outcome_transformation',
    title: 'Outcome / Transformation',
    coreInvitation: 'See a desired before/after state or concrete improvement',
    definition:
      'Presents a desired result, before/after state, or concrete improvement as the viewing promise.',
    observableSignals:
      'A visible contrast, target state, or result-oriented preview.',
    avoidConfusingWith: 'An unrealistic guarantee that ignores context.',
    mechanisms: ['Desire', 'Timeframe', 'Before / After'],
    bestFormats: ['Montage', 'Product demo', 'Slideshow'],
    adaptationTip:
      'Show a believable product-specific outcome grounded in real customer proof.',
    example:
      'From a blank product page to 5 ready-to-post UGC variants in 4 minutes.',
    rewritePatternEn:
      'How we went from {before} to {after} using one simple change in {topic}.',
    rewritePatternZh:
      '只改了{topic}里的这一步，我们把{before}直接优化到了{after}。',
  },
  {
    code: '04',
    id: 'demonstration_proof',
    title: 'Demonstration / Proof-in-Action',
    coreInvitation: 'Watch a process, live test, or product behavior unfold',
    definition:
      'Begins by showing an action, test, product behavior, process, or visible evidence immediately.',
    observableSignals:
      'Hands moving, a live test, a screen changing, or a process already underway.',
    avoidConfusingWith: 'A static product shot with no visible behavior.',
    mechanisms: ['Live test', 'Evidence', 'Specificity'],
    bestFormats: ['Hook + Demo', 'Screen recording', 'Product demo'],
    adaptationTip:
      'Use the smallest visual that proves the idea; let product behavior carry the first 3 seconds.',
    example:
      'Watch what happens when we run the 30-second test side by side on screen.',
    rewritePatternEn:
      'Watch what happens in 15 seconds when we test {topic} live without cuts.',
    rewritePatternZh:
      '不剪辑实测 15 秒：直接看{topic}上手之后的真实变化。',
  },
  {
    code: '05',
    id: 'contrarian_reframe',
    title: 'Contrarian Reframe',
    coreInvitation: 'Reconsider a familiar assumption or default tactic',
    definition:
      'Challenges a common assumption or reframes a familiar tactic, problem, or recommendation.',
    observableSignals:
      '"Stop doing..." · a reversal · an unexpected explanation for a familiar result.',
    avoidConfusingWith: 'A hot take with no useful reframe or support.',
    mechanisms: ['Disagreement', 'Explanation', 'Risk'],
    bestFormats: ['Talking head', 'Bold text overlay', 'Slideshow Slide 1'],
    adaptationTip:
      'Challenge a tactic, not a person, and back the reframe with an observable reason.',
    example:
      'Your first line does not need to sound clever. It needs to make the next beat obvious.',
    rewritePatternEn:
      'Stop trying to fix {topic} the hard way—the real bottleneck is {reframe}.',
    rewritePatternZh:
      '别再用老办法折腾{topic}了，真正卡住效果的其实是{reframe}。',
  },
  {
    code: '06',
    id: 'question_self_id',
    title: 'Question / Self-Identification',
    coreInvitation: 'Recognize yourself in a relatable situation or choice',
    definition:
      'Asks a question that lets the viewer recognize themselves, their situation, or a choice they face.',
    observableSignals:
      'Direct "do you..." language, a fork in the road, or a relatable diagnostic.',
    avoidConfusingWith: 'A rhetorical question with no recognition or resolution.',
    mechanisms: ['Audience identity', 'Frustration', 'Choice'],
    bestFormats: ['Direct question', 'Talking head', 'Reaction'],
    adaptationTip:
      'Use the audience’s actual words and connect directly to their awareness stage.',
    example:
      'Are you shipping creative tests, or just saving Reels you never remake?',
    rewritePatternEn:
      'Are you still doing {oldHabit}, or have you already switched to {betterWay}?',
    rewritePatternZh:
      '你现在还是每天手动{oldHabit}，还是已经换成{betterWay}了？',
  },
  {
    code: '07',
    id: 'comparison_choice',
    title: 'Comparison / Choice',
    coreInvitation: 'Decide between two options, approaches, or trade-offs',
    definition:
      'Sets up two options, approaches, products, or outcomes to create decision tension.',
    observableSignals: 'A versus frame, side-by-side, ranking, or trade-off.',
    avoidConfusingWith:
      'A list of alternatives with no meaningful decision tension.',
    mechanisms: ['Contrast', 'Trade-off', 'Decision'],
    bestFormats: ['Side-by-side demo', 'Carousel comparison', 'Screen recording'],
    adaptationTip:
      'Compare on a decision-relevant dimension your product genuinely owns.',
    example:
      'A reference folder tells you what you liked. A Hook + Demo test tells you what converts.',
    rewritePatternEn:
      'I tested {optionA} vs. {optionB} side-by-side so you do not waste money.',
    rewritePatternZh:
      '把{optionA}和{optionB}放在一起实测对比，帮你省下试错成本。',
  },
  {
    code: '08',
    id: 'story_situation_entry',
    title: 'Story / Situation Entry',
    coreInvitation: 'Enter a personal moment or conflict already in progress',
    definition:
      'Opens inside a personal moment, conflict, confession, anecdote, or narrative setup.',
    observableSignals:
      'A scene already in progress, first-person context, or a problem unfolding.',
    avoidConfusingWith: 'A slow introduction before the story starts.',
    mechanisms: ['Confession', 'Tension', 'Timeframe'],
    bestFormats: ['POV slideshow', 'Talking head', 'Montage'],
    adaptationTip:
      'Borrow the situation arc, then write a lived-in moment native to your creator and product.',
    example:
      'We almost paused our top ad set until we swapped the first 3 seconds.',
    rewritePatternEn:
      'POV: You finally quit {oldFriction} and noticed {turningPoint} on day one.',
    rewritePatternZh:
      'POV：当我终于放弃{oldFriction}之后，第一天就发现了{turningPoint}。',
  },
  {
    code: '09',
    id: 'social_proof_authority',
    title: 'Social Proof / Authority',
    coreInvitation: 'Trust a credible person, customer signal, or verified count',
    definition:
      'Leads with a credible person, customer signal, count, testimonial, or community behavior.',
    observableSignals:
      'Who says it, verifiable reviews, or a clearly sourced result.',
    avoidConfusingWith: 'An unsupported "everyone is doing this" claim.',
    mechanisms: ['Evidence', 'Identity', 'Specificity'],
    bestFormats: ['Review proof slide', 'Testimonial', 'Product demo'],
    adaptationTip:
      'Cite real review counts or verified customer quotes cleanly.',
    example:
      'Why repeat buyers keep coming back to this 14-second barrier serum.',
    rewritePatternEn:
      'Why real customers keep mentioning this one detail about {topic} in their reviews.',
    rewritePatternZh:
      '翻完真实复购评价才发现，大家反复提到{topic}的同一个细节。',
  },
  {
    code: '10',
    id: 'pattern_interrupt_surprise',
    title: 'Pattern Interrupt / Surprise',
    coreInvitation: 'Pause for an unexpected visual, sound, edit, or contrast',
    definition:
      'Uses an unexpected visual, sound, edit, or juxtaposition to break an automatic scroll pattern.',
    observableSignals:
      'A sudden motion change, unusual object, or surprising first frame.',
    avoidConfusingWith:
      'Random shock value disconnected from the product story.',
    mechanisms: ['Surprise', 'Visual arrest', 'Open loop'],
    bestFormats: ['3s visual hook', 'Montage', 'Reaction'],
    adaptationTip:
      'Keep the interrupt legible and bridge straight into your product demo within 3 seconds.',
    example:
      'Wait—hold on before you scroll past this if your mornings look like this.',
    rewritePatternEn:
      'Wait—pause for 3 seconds before you scroll if you still struggle with {topic}.',
    rewritePatternZh:
      '先别划走 3 秒钟——如果你也在找更省心的{topic}方案，看这个画面。',
  },
] as const;

export const SECONDARY_TAG_DIMENSIONS = [
  {
    dimension: 'Specificity',
    values: ['number', 'timeframe', 'audience', 'object', 'location'],
  },
  {
    dimension: 'Tension',
    values: ['fear', 'frustration', 'desire', 'disagreement', 'risk'],
  },
  {
    dimension: 'Information state',
    values: ['reveal', 'test', 'explanation', 'prediction', 'confession'],
  },
  {
    dimension: 'Product role',
    values: ['absent', 'implied', 'shown', 'used', 'compared'],
  },
  {
    dimension: 'Audience cue',
    values: ['creator', 'marketer', 'founder', 'shopper', 'niche identity'],
  },
  {
    dimension: 'Format',
    values: [
      'slideshow',
      'hook + demo',
      'talking head',
      'screen recording',
      'montage',
    ],
  },
] as const;
