/**
 * Analytics types for LinkedIn posting data
 */

export interface PostAnalytics {
  postId: string;
  publishedAt: Date;
  contentType: PostContentType;
  impressions: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  engagementRate: number;
  clickThroughRate: number;
}

export type PostContentType = 'article' | 'update' | 'poll' | 'video' | 'image' | 'document';

export interface EngagementSummary {
  totalPosts: number;
  totalImpressions: number;
  totalEngagements: number;
  averageEngagementRate: number;
  averageClickThroughRate: number;
  peakEngagementHours: HourlyEngagement[];
  peakEngagementDays: DailyEngagement[];
  contentTypePerformance: ContentTypePerformance[];
  audienceActivityPattern: AudienceActivityPattern;
}

export interface HourlyEngagement {
  hour: number; // 0-23
  averageEngagementRate: number;
  postCount: number;
}

export interface DailyEngagement {
  dayOfWeek: number; // 0 = Sunday, 6 = Saturday
  dayName: string;
  averageEngagementRate: number;
  postCount: number;
}

export interface ContentTypePerformance {
  contentType: PostContentType;
  averageEngagementRate: number;
  averageImpressions: number;
  postCount: number;
}

export interface AudienceActivityPattern {
  mostActiveHours: number[];
  mostActiveDays: string[];
  timezone: string;
}

export interface ScheduleRecommendationRequest {
  targetPostsPerWeek: number;
  timezone: string;
  contentTypes: PostContentType[];
  goals?: ScheduleGoal[];
}

export type ScheduleGoal = 'engagement' | 'reach' | 'conversions' | 'brand_awareness';

export interface ScheduledPost {
  dayOfWeek: string;
  time: string;
  contentType: PostContentType;
  expectedEngagement: number;
  rationale: string;
}

export interface ScheduleRecommendation {
  schedule: ScheduledPost[];
  insights: string[];
  recommendations: string[];
  analysisMetadata: {
    dataPointsAnalyzed: number;
    dateRangeStart: string;
    dateRangeEnd: string;
    confidenceScore: number;
  };
}

export interface AnalyticsQueryParams {
  days?: number;
  startDate?: string;
  endDate?: string;
  contentTypes?: PostContentType[];
}
