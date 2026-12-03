// Metrics recorded by the training notebook (130 identity labels).
export const METRICS = {
  accuracy: 97.85,
  precision: 98,
  recall: 98,
  f1: 98,
  totalSamples: 7215,
  evaluationSamples: 1443,
  categories: 130,
};

export type ClassName = string;

const CLASS_REPORT_UNSORTED: Array<{
  class: ClassName;
  precision: number;
  recall: number;
  f1: number;
  support: number;
}> = [
  {
    "class": "subject1",
    "precision": 0.79,
    "recall": 0.92,
    "f1": 0.85,
    "support": 12
  },
  {
    "class": "subject10",
    "precision": 1.0,
    "recall": 0.88,
    "f1": 0.93,
    "support": 8
  },
  {
    "class": "subject100",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 13
  },
  {
    "class": "subject101",
    "precision": 1.0,
    "recall": 0.92,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject102",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject103",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject104",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject105",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject106",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject107",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject108",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject109",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 11
  },
  {
    "class": "subject11",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject110",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject111",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject112",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject113",
    "precision": 0.83,
    "recall": 1.0,
    "f1": 0.91,
    "support": 5
  },
  {
    "class": "subject114",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 7
  },
  {
    "class": "subject115",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject116",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 7
  },
  {
    "class": "subject117",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 7
  },
  {
    "class": "subject118",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 5
  },
  {
    "class": "subject119",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 10
  },
  {
    "class": "subject12",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject120",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 5
  },
  {
    "class": "subject121",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 17
  },
  {
    "class": "subject122",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 7
  },
  {
    "class": "subject123",
    "precision": 0.91,
    "recall": 1.0,
    "f1": 0.95,
    "support": 10
  },
  {
    "class": "subject124",
    "precision": 0.88,
    "recall": 1.0,
    "f1": 0.93,
    "support": 7
  },
  {
    "class": "subject125",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 9
  },
  {
    "class": "subject126",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 9
  },
  {
    "class": "subject127",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 6
  },
  {
    "class": "subject128",
    "precision": 1.0,
    "recall": 0.82,
    "f1": 0.9,
    "support": 11
  },
  {
    "class": "subject129",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 10
  },
  {
    "class": "subject13",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject130",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 8
  },
  {
    "class": "subject14",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 10
  },
  {
    "class": "subject15",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 6
  },
  {
    "class": "subject16",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 13
  },
  {
    "class": "subject17",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject18",
    "precision": 1.0,
    "recall": 0.8,
    "f1": 0.89,
    "support": 5
  },
  {
    "class": "subject19",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 11
  },
  {
    "class": "subject2",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject20",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject21",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 11
  },
  {
    "class": "subject22",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 9
  },
  {
    "class": "subject23",
    "precision": 0.91,
    "recall": 1.0,
    "f1": 0.95,
    "support": 10
  },
  {
    "class": "subject24",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 7
  },
  {
    "class": "subject25",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject26",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 9
  },
  {
    "class": "subject27",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject28",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject29",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 9
  },
  {
    "class": "subject3",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 11
  },
  {
    "class": "subject30",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject31",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 6
  },
  {
    "class": "subject32",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject33",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject34",
    "precision": 1.0,
    "recall": 0.75,
    "f1": 0.86,
    "support": 12
  },
  {
    "class": "subject35",
    "precision": 1.0,
    "recall": 0.92,
    "f1": 0.96,
    "support": 13
  },
  {
    "class": "subject36",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 9
  },
  {
    "class": "subject37",
    "precision": 1.0,
    "recall": 0.83,
    "f1": 0.91,
    "support": 12
  },
  {
    "class": "subject38",
    "precision": 0.86,
    "recall": 1.0,
    "f1": 0.92,
    "support": 12
  },
  {
    "class": "subject39",
    "precision": 1.0,
    "recall": 0.92,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject4",
    "precision": 1.0,
    "recall": 0.83,
    "f1": 0.91,
    "support": 12
  },
  {
    "class": "subject40",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject41",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 10
  },
  {
    "class": "subject42",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject43",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 9
  },
  {
    "class": "subject44",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject45",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject46",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject47",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject48",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject49",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject5",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject50",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 13
  },
  {
    "class": "subject51",
    "precision": 0.91,
    "recall": 0.83,
    "f1": 0.87,
    "support": 12
  },
  {
    "class": "subject52",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject53",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject54",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject55",
    "precision": 1.0,
    "recall": 0.92,
    "f1": 0.96,
    "support": 13
  },
  {
    "class": "subject56",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject57",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject58",
    "precision": 0.86,
    "recall": 1.0,
    "f1": 0.92,
    "support": 12
  },
  {
    "class": "subject59",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject6",
    "precision": 1.0,
    "recall": 0.83,
    "f1": 0.91,
    "support": 6
  },
  {
    "class": "subject60",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject61",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject62",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 10
  },
  {
    "class": "subject63",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 9
  },
  {
    "class": "subject64",
    "precision": 0.92,
    "recall": 0.92,
    "f1": 0.92,
    "support": 12
  },
  {
    "class": "subject65",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject66",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject67",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject68",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject69",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject7",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject70",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject71",
    "precision": 1.0,
    "recall": 0.75,
    "f1": 0.86,
    "support": 12
  },
  {
    "class": "subject72",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 11
  },
  {
    "class": "subject73",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject74",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject75",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject76",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 13
  },
  {
    "class": "subject77",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject78",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject79",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject8",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 17
  },
  {
    "class": "subject80",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject81",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject82",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject83",
    "precision": 1.0,
    "recall": 0.83,
    "f1": 0.91,
    "support": 12
  },
  {
    "class": "subject84",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 13
  },
  {
    "class": "subject85",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 15
  },
  {
    "class": "subject86",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 10
  },
  {
    "class": "subject87",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject88",
    "precision": 0.87,
    "recall": 1.0,
    "f1": 0.93,
    "support": 13
  },
  {
    "class": "subject89",
    "precision": 1.0,
    "recall": 0.92,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject9",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 7
  },
  {
    "class": "subject90",
    "precision": 0.9,
    "recall": 0.75,
    "f1": 0.82,
    "support": 12
  },
  {
    "class": "subject91",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject92",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject93",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject94",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject95",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 12
  },
  {
    "class": "subject96",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject97",
    "precision": 1.0,
    "recall": 1.0,
    "f1": 1.0,
    "support": 15
  },
  {
    "class": "subject98",
    "precision": 0.92,
    "recall": 1.0,
    "f1": 0.96,
    "support": 12
  },
  {
    "class": "subject99",
    "precision": 0.91,
    "recall": 0.83,
    "f1": 0.87,
    "support": 12
  }
];

export const CLASS_REPORT = [...CLASS_REPORT_UNSORTED].sort((a, b) => {
  const subjectNumber = (name: string) => Number(name.replace(/^subject/i, ""));
  return subjectNumber(a.class) - subjectNumber(b.class);
});

export const CATEGORY_COUNTS = CLASS_REPORT.map((row) => ({ name: row.class, value: row.support }));
export const CATEGORY_COLORS: Record<string, string> = Object.fromEntries(
  CLASS_REPORT.map((row, i) => [row.class, `hsl(${(i * 137.5) % 360} 65% 58%)`]),
);

export const PERFORMANCE_BARS = CLASS_REPORT.map((row) => ({
  name: row.class,
  Precision: Math.round(row.precision * 100),
  Recall: Math.round(row.recall * 100),
  F1: Math.round(row.f1 * 100),
}));

// No time-series predictions were saved with the model artifacts.
export const PREDICTION_TRENDS: Array<{ day: string; predictions: number; accuracy: number }> = [];
