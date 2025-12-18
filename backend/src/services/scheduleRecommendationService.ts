import {
  EngagementSummary,
  ScheduleRecommendationRequest,
  ScheduleRecommendation,
  ScheduledPost,
  PostContentType,
  DailyEngagement,
  HourlyEngagement,
} from '../types/analytics';
import { analyticsService } from './analyticsService';

/**
 * Service for generating AI-powered posting schedule recommendations
 * based on historical analytics data
 */
export class ScheduleRecommendationService {
  private readonly DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Business hours weighting - prefer business hours for B2B LinkedIn content
  private readonly BUSINESS_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

  // B2B LinkedIn optimal days (Tuesday-Thursday typically perform best)
  private readonly PREFERRED_DAYS = ['Tuesday', 'Wednesday', 'Thursday'];

  /**
   * Generate a posting schedule recommendation based on analytics
   */
  async generateRecommendation(request: ScheduleRecommendationRequest): Promise<ScheduleRecommendation> {
    // Fetch engagement summary for analysis
    const summary = await analyticsService.getEngagementSummary({ days: 90 });

    // Generate schedule based on data or defaults
    const schedule = this.createOptimalSchedule(request, summary);

    // Generate insights from the data
    const insights = this.generateInsights(summary, request);

    // Generate actionable recommendations
    const recommendations = this.generateRecommendations(summary, request);

    return {
      schedule,
      insights,
      recommendations,
      analysisMetadata: {
        dataPointsAnalyzed: summary.totalPosts,
        dateRangeStart: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
        dateRangeEnd: new Date().toISOString(),
        confidenceScore: this.calculateConfidenceScore(summary),
      },
    };
  }

  /**
   * Create an optimal posting schedule
   */
  private createOptimalSchedule(
    request: ScheduleRecommendationRequest,
    summary: EngagementSummary
  ): ScheduledPost[] {
    const { targetPostsPerWeek, contentTypes } = request;
    const schedule: ScheduledPost[] = [];

    // Get optimal time slots
    const optimalSlots = this.getOptimalTimeSlots(summary, targetPostsPerWeek);

    // Distribute content types across slots
    for (let i = 0; i < optimalSlots.length; i++) {
      const slot = optimalSlots[i];
      const contentType = contentTypes[i % contentTypes.length];

      schedule.push({
        dayOfWeek: slot.dayName,
        time: this.formatTime(slot.hour),
        contentType,
        expectedEngagement: slot.expectedEngagement,
        rationale: this.generateSlotRationale(slot, contentType, summary),
      });
    }

    return schedule;
  }

  /**
   * Get optimal time slots for posting
   */
  private getOptimalTimeSlots(
    summary: EngagementSummary,
    count: number
  ): Array<{ dayName: string; hour: number; expectedEngagement: number }> {
    const slots: Array<{ dayName: string; hour: number; expectedEngagement: number }> = [];

    // If we have historical data, use it
    if (summary.totalPosts > 0) {
      const topDays = summary.peakEngagementDays.slice(0, Math.min(count, 5));
      const topHours = summary.peakEngagementHours
        .filter(h => this.BUSINESS_HOURS.includes(h.hour))
        .slice(0, 3);

      // Combine top days with top hours
      for (const day of topDays) {
        const hour = topHours.length > 0
          ? topHours[slots.length % topHours.length].hour
          : 9; // Default to 9 AM

        slots.push({
          dayName: day.dayName,
          hour,
          expectedEngagement: day.averageEngagementRate,
        });

        if (slots.length >= count) break;
      }
    }

    // Fill remaining slots with industry best practices
    while (slots.length < count) {
      const dayIndex = slots.length % this.PREFERRED_DAYS.length;
      const hourIndex = slots.length % 3;
      const defaultHours = [9, 12, 17]; // Morning, lunch, end of day

      slots.push({
        dayName: this.PREFERRED_DAYS[dayIndex],
        hour: defaultHours[hourIndex],
        expectedEngagement: 2.5, // Industry average for LinkedIn B2B
      });
    }

    return slots.slice(0, count);
  }

  /**
   * Generate insights from the analytics data
   */
  private generateInsights(summary: EngagementSummary, request: ScheduleRecommendationRequest): string[] {
    const insights: string[] = [];

    if (summary.totalPosts === 0) {
      insights.push('No historical posting data available. Recommendations are based on LinkedIn B2B best practices.');
      insights.push('Consider posting consistently for 4-6 weeks to gather engagement data for personalized recommendations.');
      return insights;
    }

    // Engagement rate insight
    if (summary.averageEngagementRate > 3) {
      insights.push(`Strong engagement rate of ${summary.averageEngagementRate.toFixed(1)}% - above LinkedIn average of 2%.`);
    } else if (summary.averageEngagementRate > 1) {
      insights.push(`Engagement rate of ${summary.averageEngagementRate.toFixed(1)}% is within normal LinkedIn range.`);
    } else {
      insights.push(`Engagement rate of ${summary.averageEngagementRate.toFixed(1)}% is below average. Consider testing different content formats.`);
    }

    // Peak engagement times
    if (summary.peakEngagementDays.length > 0) {
      const topDays = summary.peakEngagementDays.slice(0, 3).map(d => d.dayName).join(', ');
      insights.push(`Your audience is most engaged on: ${topDays}.`);
    }

    if (summary.peakEngagementHours.length > 0) {
      const topHours = summary.peakEngagementHours
        .slice(0, 3)
        .map(h => this.formatTime(h.hour))
        .join(', ');
      insights.push(`Peak engagement times: ${topHours}.`);
    }

    // Content type performance
    if (summary.contentTypePerformance.length > 0) {
      const topContent = summary.contentTypePerformance[0];
      insights.push(`"${topContent.contentType}" posts show highest engagement at ${topContent.averageEngagementRate.toFixed(1)}%.`);
    }

    // Posting frequency analysis
    const avgPostsPerWeek = summary.totalPosts / 13; // Assuming 90-day analysis
    if (avgPostsPerWeek < request.targetPostsPerWeek) {
      insights.push(`Current posting frequency (~${avgPostsPerWeek.toFixed(1)}/week) is below your target of ${request.targetPostsPerWeek}/week.`);
    }

    return insights;
  }

  /**
   * Generate actionable recommendations
   */
  private generateRecommendations(
    summary: EngagementSummary,
    request: ScheduleRecommendationRequest
  ): string[] {
    const recommendations: string[] = [];

    // Content mix recommendations
    if (request.contentTypes.length === 1) {
      recommendations.push('Consider diversifying content types. Mix articles, updates, and polls for better engagement.');
    }

    // Timing recommendations
    if (summary.audienceActivityPattern.mostActiveHours.length > 0) {
      const activeHours = summary.audienceActivityPattern.mostActiveHours;
      if (!activeHours.some(h => h >= 8 && h <= 10)) {
        recommendations.push('Test early morning posts (8-10 AM) to catch professionals checking LinkedIn at work start.');
      }
    }

    // Consistency recommendation
    recommendations.push(`Maintain a consistent schedule of ${request.targetPostsPerWeek} posts per week for algorithm favor.`);

    // Engagement recommendations
    if (summary.averageEngagementRate < 2) {
      recommendations.push('Increase engagement by asking questions and including clear calls-to-action in posts.');
      recommendations.push('Respond to comments within the first hour to boost algorithmic visibility.');
    }

    // Content strategy
    recommendations.push('Front-load value in the first 2 lines - this is what appears before "see more".');
    recommendations.push('Use hashtags strategically: 3-5 relevant hashtags per post is optimal.');

    // Day-specific recommendations
    if (summary.peakEngagementDays.some(d => d.dayName === 'Saturday' || d.dayName === 'Sunday')) {
      recommendations.push('Weekend posts showing engagement - consider light, thought-provoking content on weekends.');
    }

    return recommendations;
  }

  /**
   * Generate rationale for a specific time slot
   */
  private generateSlotRationale(
    slot: { dayName: string; hour: number; expectedEngagement: number },
    contentType: PostContentType,
    summary: EngagementSummary
  ): string {
    const parts: string[] = [];

    // Day rationale
    if (this.PREFERRED_DAYS.includes(slot.dayName)) {
      parts.push(`${slot.dayName} is a high-engagement day for B2B LinkedIn content`);
    } else {
      const dayData = summary.peakEngagementDays.find(d => d.dayName === slot.dayName);
      if (dayData && dayData.averageEngagementRate > 2) {
        parts.push(`${slot.dayName} shows strong engagement in your historical data`);
      }
    }

    // Time rationale
    if (slot.hour >= 8 && slot.hour <= 10) {
      parts.push('morning hours catch professionals at work start');
    } else if (slot.hour >= 11 && slot.hour <= 13) {
      parts.push('midday timing captures lunch-break browsing');
    } else if (slot.hour >= 16 && slot.hour <= 18) {
      parts.push('late afternoon reaches end-of-day wind-down browsing');
    }

    // Content type rationale
    const contentRationales: Record<PostContentType, string> = {
      article: 'long-form content performs well for thought leadership',
      update: 'quick updates maintain consistent presence',
      poll: 'polls drive high engagement through interaction',
      video: 'video content has high visibility in the feed',
      image: 'visual content captures attention in scrolling',
      document: 'carousel documents encourage swipe-through engagement',
    };
    parts.push(contentRationales[contentType] || '');

    return parts.filter(Boolean).join('; ') + '.';
  }

  /**
   * Calculate confidence score based on data quality
   */
  private calculateConfidenceScore(summary: EngagementSummary): number {
    if (summary.totalPosts === 0) return 0.3; // Low confidence, using defaults
    if (summary.totalPosts < 10) return 0.5; // Medium confidence
    if (summary.totalPosts < 30) return 0.7; // Good confidence
    return 0.9; // High confidence with substantial data
  }

  /**
   * Format hour to readable time string
   */
  private formatTime(hour: number): string {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:00 ${period}`;
  }
}

export const scheduleRecommendationService = new ScheduleRecommendationService();
