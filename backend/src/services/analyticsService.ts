import {
  PostAnalytics,
  EngagementSummary,
  HourlyEngagement,
  DailyEngagement,
  ContentTypePerformance,
  AnalyticsQueryParams,
  PostContentType,
} from '../types/analytics';

/**
 * Service for fetching and processing LinkedIn posting analytics
 */
export class AnalyticsService {
  private readonly DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /**
   * Fetch post analytics from LinkedIn API or data source
   * In production, this would integrate with LinkedIn's Marketing API
   */
  async getPostAnalytics(params: AnalyticsQueryParams): Promise<PostAnalytics[]> {
    const { days = 30, startDate, endDate } = params;

    // Calculate date range
    const end = endDate ? new Date(endDate) : new Date();
    const start = startDate ? new Date(startDate) : new Date(end.getTime() - days * 24 * 60 * 60 * 1000);

    // TODO: Replace with actual LinkedIn API call
    // This is a placeholder that would be replaced with:
    // const response = await linkedInClient.getPostAnalytics(start, end);

    // For now, return empty array - actual implementation would fetch from LinkedIn
    console.log(`Fetching analytics from ${start.toISOString()} to ${end.toISOString()}`);

    // Placeholder: In production, fetch from database or LinkedIn API
    return this.fetchFromDataSource(start, end, params.contentTypes);
  }

  /**
   * Fetch analytics data from the data source
   * Override this method to implement actual data fetching
   */
  protected async fetchFromDataSource(
    _startDate: Date,
    _endDate: Date,
    _contentTypes?: PostContentType[]
  ): Promise<PostAnalytics[]> {
    // This would be implemented to fetch from:
    // 1. LinkedIn Marketing API
    // 2. Local database cache
    // 3. Third-party analytics service
    return [];
  }

  /**
   * Generate engagement summary from post analytics
   */
  async getEngagementSummary(params: AnalyticsQueryParams): Promise<EngagementSummary> {
    const posts = await this.getPostAnalytics(params);

    if (posts.length === 0) {
      return this.getEmptySummary();
    }

    const totalImpressions = posts.reduce((sum, p) => sum + p.impressions, 0);
    const totalEngagements = posts.reduce((sum, p) => sum + p.likes + p.comments + p.shares, 0);
    const totalClicks = posts.reduce((sum, p) => sum + p.clicks, 0);

    return {
      totalPosts: posts.length,
      totalImpressions,
      totalEngagements,
      averageEngagementRate: totalImpressions > 0 ? (totalEngagements / totalImpressions) * 100 : 0,
      averageClickThroughRate: totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0,
      peakEngagementHours: this.calculateHourlyEngagement(posts),
      peakEngagementDays: this.calculateDailyEngagement(posts),
      contentTypePerformance: this.calculateContentTypePerformance(posts),
      audienceActivityPattern: this.deriveAudienceActivityPattern(posts),
    };
  }

  /**
   * Calculate engagement rates by hour of day
   */
  private calculateHourlyEngagement(posts: PostAnalytics[]): HourlyEngagement[] {
    const hourlyData: Map<number, { totalEngagement: number; totalImpressions: number; count: number }> = new Map();

    for (let i = 0; i < 24; i++) {
      hourlyData.set(i, { totalEngagement: 0, totalImpressions: 0, count: 0 });
    }

    for (const post of posts) {
      const hour = new Date(post.publishedAt).getHours();
      const data = hourlyData.get(hour)!;
      data.totalEngagement += post.likes + post.comments + post.shares;
      data.totalImpressions += post.impressions;
      data.count++;
    }

    return Array.from(hourlyData.entries())
      .map(([hour, data]) => ({
        hour,
        averageEngagementRate: data.totalImpressions > 0
          ? (data.totalEngagement / data.totalImpressions) * 100
          : 0,
        postCount: data.count,
      }))
      .sort((a, b) => b.averageEngagementRate - a.averageEngagementRate);
  }

  /**
   * Calculate engagement rates by day of week
   */
  private calculateDailyEngagement(posts: PostAnalytics[]): DailyEngagement[] {
    const dailyData: Map<number, { totalEngagement: number; totalImpressions: number; count: number }> = new Map();

    for (let i = 0; i < 7; i++) {
      dailyData.set(i, { totalEngagement: 0, totalImpressions: 0, count: 0 });
    }

    for (const post of posts) {
      const day = new Date(post.publishedAt).getDay();
      const data = dailyData.get(day)!;
      data.totalEngagement += post.likes + post.comments + post.shares;
      data.totalImpressions += post.impressions;
      data.count++;
    }

    return Array.from(dailyData.entries())
      .map(([dayOfWeek, data]) => ({
        dayOfWeek,
        dayName: this.DAY_NAMES[dayOfWeek],
        averageEngagementRate: data.totalImpressions > 0
          ? (data.totalEngagement / data.totalImpressions) * 100
          : 0,
        postCount: data.count,
      }))
      .sort((a, b) => b.averageEngagementRate - a.averageEngagementRate);
  }

  /**
   * Calculate performance metrics by content type
   */
  private calculateContentTypePerformance(posts: PostAnalytics[]): ContentTypePerformance[] {
    const typeData: Map<PostContentType, { totalEngagement: number; totalImpressions: number; count: number }> = new Map();

    for (const post of posts) {
      const existing = typeData.get(post.contentType) || { totalEngagement: 0, totalImpressions: 0, count: 0 };
      existing.totalEngagement += post.likes + post.comments + post.shares;
      existing.totalImpressions += post.impressions;
      existing.count++;
      typeData.set(post.contentType, existing);
    }

    return Array.from(typeData.entries())
      .map(([contentType, data]) => ({
        contentType,
        averageEngagementRate: data.totalImpressions > 0
          ? (data.totalEngagement / data.totalImpressions) * 100
          : 0,
        averageImpressions: data.count > 0 ? data.totalImpressions / data.count : 0,
        postCount: data.count,
      }))
      .sort((a, b) => b.averageEngagementRate - a.averageEngagementRate);
  }

  /**
   * Derive audience activity patterns from post performance
   */
  private deriveAudienceActivityPattern(posts: PostAnalytics[]) {
    const hourlyEngagement = this.calculateHourlyEngagement(posts);
    const dailyEngagement = this.calculateDailyEngagement(posts);

    // Get top 3 hours with highest engagement
    const mostActiveHours = hourlyEngagement
      .filter(h => h.postCount > 0)
      .slice(0, 3)
      .map(h => h.hour);

    // Get top 3 days with highest engagement
    const mostActiveDays = dailyEngagement
      .filter(d => d.postCount > 0)
      .slice(0, 3)
      .map(d => d.dayName);

    return {
      mostActiveHours,
      mostActiveDays,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
  }

  /**
   * Return empty summary when no data is available
   */
  private getEmptySummary(): EngagementSummary {
    return {
      totalPosts: 0,
      totalImpressions: 0,
      totalEngagements: 0,
      averageEngagementRate: 0,
      averageClickThroughRate: 0,
      peakEngagementHours: [],
      peakEngagementDays: [],
      contentTypePerformance: [],
      audienceActivityPattern: {
        mostActiveHours: [],
        mostActiveDays: [],
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
    };
  }
}

export const analyticsService = new AnalyticsService();
