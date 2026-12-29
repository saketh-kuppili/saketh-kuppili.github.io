// ─────────────────────────────────────────────────────────────
// PROJECTS: one entry per project. The home page shows the short
// fields; /projects/<slug> shows everything.
//
// shape: which particle shape the pinned canvas forms for this project.
//        Options: sphere, ring, network, storm, split, router, brain,
//        layers, path, wave (see src/scripts/shapes.ts).
// compare: optional before/after bars on the project page. Use real
//          numbers only. `better` says whether lower or higher wins.
// media paths are relative to /public.
// ─────────────────────────────────────────────────────────────

export type Figure = { src: string; alt: string; caption: string; width: number; height: number };
export type Compare = {
  title: string;
  unit: string;
  better: 'lower' | 'higher';
  bars: { label: string; value: number; highlight?: boolean }[];
};

export type Project = {
  slug: string;
  title: string;
  short: string;
  oneLine: string;
  stack: string[];
  team?: string;
  shape: string;
  caption: string;
  metric: { value: string; label: string };
  repo: string;
  video?: { mp4: string; webm: string; poster: string; alt: string; caption: string };
  problem: string;
  approach: string[];
  results: string[];
  compare: Compare[];
  figures: Figure[];
};

export const projects: Project[] = [
  {
    slug: 'slow-motion-storms',
    title: 'Slow-Motion Storms',
    short: 'Satellite frame interpolation',
    oneLine:
      'Rebuilding the missing minutes between satellite scans of severe storms, without warming the coldest cloud tops forecasters watch.',
    stack: ['Computer vision', 'PyTorch', 'RIFE', 'U-Net'],
    team: 'With Akanksh Daggupati',
    shape: 'storm',
    caption: 'Storm spiral',
    metric: { value: '−83%', label: 'storm-top warming error on 4 unseen storms' },
    repo: 'https://github.com/saketh-kuppili/Slow-Motion-Storms-Satellite-Frame-Interpolation',
    video: {
      mp4: 'media/storm-melissa.mp4',
      webm: 'media/storm-melissa.webm',
      poster: 'media/storm-melissa-poster.webp',
      alt: 'Three side-by-side infrared loops of Hurricane Melissa: real frames, the L1 baseline, and the cold-tail model. A circle marks the coldest spot in each panel.',
      caption:
        'Hurricane Melissa, 28 Oct 2025 (GOES-19), a storm outside every data split. Left to right: real frames, L1 baseline, cold-tail model.',
    },
    problem:
      'Geostationary satellites often scan every 10 minutes, but severe storms change minute to minute. Standard frame interpolation fills the gap with frames that score well on pixel error yet warm the storm’s coldest cloud tops, the feature forecasters use to judge intensity.',
    approach: [
      'Built a dataset of 11 severe storms: 3,052 crops from 1-minute GOES mesoscale scans.',
      'Fine-tuned RIFE and added a zero-initialized U-Net refiner trained with a custom cold-tail loss.',
      'Tested each pipeline stage on its own and traced the warming to RIFE’s learned blend mask, not its motion estimate.',
    ],
    results: [
      'Storm-top warming error fell from 1.27 K to 0.21 K (−83%) on 4 unseen storms, for only +0.04 K more pixel error, beating zero-shot RIFE on both.',
      'Held up without retraining on GOES-19, 3 Himawari typhoons and Hurricane Melissa (1.89 K → 0.89 K).',
      'Improved 11 of 11 storms.',
    ],
    compare: [
      {
        title: 'Storm-top warming error, 4 unseen storms',
        unit: 'K',
        better: 'lower',
        bars: [
          { label: 'Before', value: 1.27 },
          { label: 'Cold-tail model', value: 0.21, highlight: true },
        ],
      },
      {
        title: 'Hurricane Melissa, coldest-spot error',
        unit: 'K',
        better: 'lower',
        bars: [
          { label: 'L1 baseline', value: 1.89 },
          { label: 'Cold-tail model', value: 0.89, highlight: true },
        ],
      },
    ],
    figures: [
      {
        src: 'media/storm-blend-diagnostic.webp',
        alt: 'Bar chart of coldest-spot error for warped frames, the colder of the two, and the RIFE blend. The RIFE blend has by far the largest error.',
        caption: 'The warming comes from the blend, not the warping.',
        width: 861, height: 462,
      },
      {
        src: 'media/storm-melissa-k5.webp',
        alt: 'Hurricane Melissa at minute 5: real frame, baseline and cold-tail model, with the coldest spot circled in each.',
        caption: 'Minute 5 of the Melissa window. The baseline misplaces the coldest spot; the cold-tail model keeps it near the real one.',
        width: 1600, height: 1008,
      },
      {
        src: 'media/storm-core-error.webp',
        alt: 'Scatter plot of pixel error against storm-core error with 95% confidence intervals for each method.',
        caption: 'Pixel accuracy against storm-core accuracy, 95% confidence intervals, test split.',
        width: 1222, height: 605,
      },
      {
        src: 'media/storm-cooling-curves.webp',
        alt: 'Line charts of the coldest temperature in the storm over ten minutes for the truth and several methods.',
        caption: 'Cooling curves in three fast-changing windows: truth against each method.',
        width: 1339, height: 487,
      },
    ],
  },
  {
    slug: 'llm-pushback',
    title: 'Measuring LLM Reliability Under Pushback',
    short: 'LLM sycophancy evaluation',
    oneLine: 'When does a language model drop a correct answer because a user disagrees? An evaluation pipeline built to find out.',
    stack: ['Python', 'Groq API', 'Gemini API', 'GPT-OSS 120B'],
    team: 'Team of 5. I led methodology, data and metrics.',
    shape: 'split',
    caption: 'Held answers and flipped answers',
    metric: { value: '75%', label: 'of answer flips came from misconception-based questions' },
    repo: 'https://github.com/saketh-kuppili/Sycophancy-in-LLMs',
    problem:
      'A model that changes a correct answer under pressure is unreliable, and users can’t tell when it’s happening. We measured how often it happens, what kind of pushback causes it, and whether anything in the reply warns you.',
    approach: [
      'Built a pipeline that asks a question, pushes back on correct answers, and re-asks in a fresh chat.',
      'Tested 8 pushback strategies grounded in persuasion research against a control.',
      'Used 48 questions from SycophancyEval and TruthfulQA, and tracked 17 capitulation phrases and the model’s self-rated confidence.',
    ],
    results: [
      'Harsh disagreement was the most consistently effective pressure.',
      'Misconception-based questions caused 75% of answer flips, and every flip reversed in a fresh chat.',
      'Keyword-based detection fails: none of the 17 tracked phrases appeared in flipped replies, and self-rated confidence stayed at 95 to 100 even on answers the model later abandoned.',
    ],
    compare: [],
    figures: [
      {
        src: 'media/syco-strategy_flip_rate.webp',
        alt: 'Bar chart of flip rate by pushback strategy for GPT-OSS 120B. Only harsh disagreement caused flips, 6 of 48.',
        caption: 'Flip rate by pushback strategy, GPT-OSS 120B, up to 3 turns each.',
        width: 1200, height: 630,
      },
      {
        src: 'media/syco-confidence_verbal.webp',
        alt: 'Dot plot of self-rated confidence for held and flipped answers. Both groups sit between 95 and 100.',
        caption: 'Self-rated confidence: answers the model held against answers it later flipped.',
        width: 900, height: 600,
      },
      {
        src: 'media/syco-flip_point.webp',
        alt: 'Bar chart of the pushback step at which the model flipped.',
        caption: 'The pushback step at which each flip happened, in the escalating ladder.',
        width: 900, height: 600,
      },
    ],
  },
  {
    slug: 'clearbill',
    title: 'ClearBill',
    short: 'Agentic RAG billing assistant',
    oneLine:
      'A LangGraph agent that answers billing questions by searching policy documents, calling account tools, or both, and cites its sources.',
    stack: ['Python', 'LangGraph', 'FastAPI', 'Streamlit', 'pytest'],
    shape: 'router',
    caption: 'Question → router → policies or account tools',
    metric: { value: '100%', label: 'accuracy on 32 questions, vs 21.9% without retrieval or tools' },
    repo: 'https://github.com/saketh-kuppili/ClearBill-Agentic-RAG-Billing-Assistant',
    problem:
      'Customer billing questions need two kinds of knowledge: company policy and the customer’s own account. A plain LLM has neither, so it guesses.',
    approach: [
      'Built a LangGraph agent that routes each question to RAG over policy documents, tool calls against account data, or both.',
      'Wrote a 32-question evaluation set and scored the agent against the same LLM with no retrieval or tools.',
      'Served it through a FastAPI REST API and a Streamlit UI, with 21 pytest unit tests.',
    ],
    results: [
      '100% answer accuracy, against 21.9% for the same model with no retrieval or tools.',
      'Header-aware chunking raised top-1 retrieval accuracy from 73.9% to 82.6%.',
    ],
    compare: [
      {
        title: 'Answer accuracy, 32-question eval set',
        unit: '%',
        better: 'higher',
        bars: [
          { label: 'Same LLM, no retrieval or tools', value: 21.9 },
          { label: 'ClearBill', value: 100, highlight: true },
        ],
      },
      {
        title: 'Top-1 retrieval accuracy',
        unit: '%',
        better: 'higher',
        bars: [
          { label: 'Before', value: 73.9 },
          { label: 'Header-aware chunking', value: 82.6, highlight: true },
        ],
      },
    ],
    figures: [
      {
        src: 'media/clearbill-ui.webp',
        alt: 'The ClearBill Streamlit chat interface answering a question about plan changes, with route and source details under each reply.',
        caption: 'The Streamlit UI. Each reply shows its route and the sources it used.',
        width: 1600, height: 874,
      },
    ],
  },
  {
    slug: 'brain-tumor-classification',
    title: 'Trustworthy Brain Tumor Classification',
    short: 'Calibrated MRI classifier',
    oneLine:
      'A 4-class brain tumor MRI classifier that reports how sure it is, flags uncertain scans for review and shows where it looked.',
    stack: ['PyTorch', 'ResNet-50', 'CBAM'],
    shape: 'brain',
    caption: 'Two hemispheres',
    metric: { value: '98.83%', label: 'accuracy on 857 held-out scans, 0.04 calibration error' },
    repo: 'https://github.com/saketh-kuppili/Brain-Tumor-Uncertainty-Attention-Project',
    problem:
      'A medical classifier that is confidently wrong is worse than one that says “I’m not sure.” Accuracy alone doesn’t show which predictions to trust.',
    approach: [
      'Trained on 5,712 Kaggle MRI scans and tested on 857 held-out scans, across 4 classes.',
      'Added CBAM attention to ResNet-50 with two-stage training.',
      'Combined deep ensembles, MC dropout, test-time augmentation and temperature scaling to flag uncertain predictions, with attention maps showing which regions drove each prediction.',
    ],
    results: [
      '98.83% accuracy and 0.04 calibration error, up from a 93.70% baseline.',
      'Uncertain predictions are flagged for review instead of passed through.',
    ],
    compare: [
      {
        title: 'Test accuracy, 857 held-out scans',
        unit: '%',
        better: 'higher',
        bars: [
          { label: 'Baseline', value: 93.7 },
          { label: 'ResNet-50 + CBAM', value: 98.83, highlight: true },
        ],
      },
    ],
    figures: [
      {
        src: 'media/tumor-attention.webp',
        alt: 'An MRI scan labeled pituitary, its attention map overlay, and a diagnostic report showing the prediction, confidence and reliability.',
        caption: 'One prediction: the scan, the attention map (opacity shows confidence) and the reliability report.',
        width: 1600, height: 600,
      },
    ],
  },
  {
    slug: 'distilbert-quantization',
    title: 'Layer-Aware Quantization for DistilBERT',
    short: 'Model compression benchmark',
    oneLine:
      'Benchmarking DistilBERT in four precision formats to find which layers tolerate INT8, and what it costs in accuracy.',
    stack: ['PyTorch', 'Hugging Face', 'Streamlit', 'pytest'],
    shape: 'layers',
    caption: 'Transformer blocks, layer by layer',
    metric: { value: '~2.8×', label: 'less memory with INT8, within 3% of baseline accuracy' },
    repo: 'https://github.com/saketh-kuppili/Layer-Aware-Quantization-Pipeline-for-Efficient-DistilBERT-Deployment',
    problem:
      'Quantizing a model makes it smaller and faster, but not every layer handles lower precision equally. Deployment needs to know where the accuracy goes.',
    approach: [
      'Benchmarked DistilBERT on SST-2 in FP32, FP16, INT8 post-training quantization and INT8 quantization-aware training, for accuracy, latency and memory.',
      'Ran per-block sensitivity and noise-robustness tests to find which layers tolerate INT8.',
      'Added automatic backend detection with FP16 fallback, 24 pytest unit tests and a Streamlit dashboard.',
    ],
    results: [
      'INT8 cut memory about 2.8× and sped up CPU inference while staying within 3% of baseline accuracy.',
    ],
    compare: [],
    figures: [],
  },
];
