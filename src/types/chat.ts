export type Language = 'ko' | 'en';

export type ExportFormat =
  | 'pc-win'
  | 'mobile-kr'
  | 'mobile-dot'
  | 'mobile-en'
  | 'mac-csv'
  | 'whatsapp-ios'
  | 'whatsapp-android'
  | 'telegram-json'
  | 'line-txt'
  | 'instagram-json'
  | 'unknown';

export type DateRangeFilter = 'all' | '30d' | '90d' | '180d' | '365d';

export interface ChatMessage {
  id: number;
  timestamp: Date;
  sender: string;
  content: string;
  isMedia: boolean;
  isEmoticon: boolean;
  isDeleted: boolean;
  isLink: boolean;
}

export interface ParsedChat {
  messages: ChatMessage[];
  participants: string[];
  format: ExportFormat;
  roomTitle?: string;
  exportedAt?: string;
  rawLineCount: number;
  systemMessageCount: number;
  fileName?: string;
  fileSizeBytes?: number;
}

export interface WordStat {
  word: string;
  count: number;
}

export interface ParticipantBadge {
  icon: string;
  title: string;
  subtitle: string;
}

export interface ParticipantStats {
  name: string;
  color: string;
  messageCount: number;
  sharePercent: number;
  totalChars: number;
  avgCharsPerMsg: number;
  burstAvg: number;
  maxBurst: number;
  starterCount: number;
  starterPercent: number;
  medianReplySec: number | null;
  avgReplySec: number | null;
  fastReplyPercent: number;
  laughCount: number;
  affectionCount: number;
  questionCount: number;
  exclamationCount: number;
  mediaCount: number;
  emoticonCount: number;
  deletedCount: number;
  nightCount: number;
  nightPercent: number;
  topWords: WordStat[];
  badges: ParticipantBadge[];
}

export interface TimelinePoint {
  key: string;
  label: string;
  totalMessages: number;
  bySender: Record<string, number>;
  replyMinBySender: Record<string, number | null>;
  overallReplyMin: number | null;
  affectionRate: number;
  laughRate: number;
}

export interface CoolingInsight {
  status: 'heating' | 'steady' | 'cooling' | 'gap';
  headline: string;
  detail: string;
  peakPeriodLabel: string;
  peakReplyMin: number | null;
  recentReplyMin: number | null;
  changePercent: number | null;
  coolingStartLabel: string | null;
  tempGapLabel: string | null;
}

export interface FunFact {
  icon: string;
  label: string;
  value: string;
  sub: string;
}

export interface ReplySpeedBucket {
  id: 'instant' | 'fast' | 'normal' | 'slow' | 'late';
  count: number;
  percent: number;
}

export interface SessionSummary {
  totalSessions: number;
  avgMessagesPerSession: number;
  longestSessionMessages: number;
  longestSessionDate: string;
  longestSessionDurationMin: number;
}

export interface WeekdayWeekendStats {
  weekdayAvgPerDay: number;
  weekendAvgPerDay: number;
  weekdayPercent: number;
  weekendPercent: number;
  style: 'weekday' | 'weekend' | 'balanced';
}

export interface ChatAnalysis {
  mode: '1on1' | 'group';
  totalMessages: number;
  totalDays: number;
  activeDays: number;
  firstDate: Date;
  lastDate: Date;
  avgMessagesPerDay: number;
  totalChars: number;
  bookEquivalent: number;
  totalMedia: number;
  totalEmoticons: number;
  totalDeleted: number;
  peakDay: { date: string; count: number };
  longestStreakDays: number;
  score: number;
  scoreTitle: string;
  scoreSubtitle: string;
  scoreTags: string[];
  participants: ParticipantStats[];
  timeline: TimelinePoint[];
  hourlyActivity: Array<{
    hour: number;
    label: string;
    count: number;
    bySender: Record<string, number>;
  }>;
  weekdayActivity: Array<{
    day: number;
    label: string;
    count: number;
  }>;
  heatmap: number[][]; // 7 (Sun..Sat) x 24 hours
  topWords: WordStat[];
  cooling: CoolingInsight;
  funFacts: FunFact[];
  replyDistribution: ReplySpeedBucket[];
  sessions: SessionSummary;
  weekdayVsWeekend: WeekdayWeekendStats;
  sleepGapsExcluded: number;
  overallMedianReplySec: number | null;
  overallAvgReplySec: number | null;
  totalRepliesMeasured: number;
}

export type StoryThemeId = 'neon' | 'kakao' | 'love' | 'paper';
export type StoryCardTemplate = 'summary' | 'cooling' | 'ranking' | 'words' | 'persona';
export type StoryAspectRatio = 'story' | 'square';
