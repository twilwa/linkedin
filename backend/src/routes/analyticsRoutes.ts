import { Router, Request, Response } from 'express';
import { analyticsService } from '../services/analyticsService';
import { scheduleRecommendationService } from '../services/scheduleRecommendationService';
import { AnalyticsQueryParams, ScheduleRecommendationRequest, PostContentType } from '../types/analytics';

const router = Router();

/**
 * GET /api/analytics/posts
 * Fetch post analytics data
 */
router.get('/posts', async (req: Request, res: Response) => {
  try {
    const params: AnalyticsQueryParams = {
      days: req.query.days ? parseInt(req.query.days as string, 10) : 30,
      startDate: req.query.startDate as string | undefined,
      endDate: req.query.endDate as string | undefined,
      contentTypes: req.query.contentTypes
        ? (req.query.contentTypes as string).split(',') as PostContentType[]
        : undefined,
    };

    const analytics = await analyticsService.getPostAnalytics(params);

    res.json({
      success: true,
      data: analytics,
      meta: {
        count: analytics.length,
        params,
      },
    });
  } catch (error) {
    console.error('Error fetching post analytics:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch post analytics',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * GET /api/analytics/engagement-summary
 * Get aggregated engagement metrics
 */
router.get('/engagement-summary', async (req: Request, res: Response) => {
  try {
    const params: AnalyticsQueryParams = {
      days: req.query.days ? parseInt(req.query.days as string, 10) : 30,
      startDate: req.query.startDate as string | undefined,
      endDate: req.query.endDate as string | undefined,
    };

    const summary = await analyticsService.getEngagementSummary(params);

    res.json({
      success: true,
      data: summary,
    });
  } catch (error) {
    console.error('Error fetching engagement summary:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch engagement summary',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * POST /api/analytics/schedule-recommendation
 * Generate AI-powered posting schedule recommendation
 */
router.post('/schedule-recommendation', async (req: Request, res: Response) => {
  try {
    const request: ScheduleRecommendationRequest = {
      targetPostsPerWeek: req.body.targetPostsPerWeek || 5,
      timezone: req.body.timezone || 'America/New_York',
      contentTypes: req.body.contentTypes || ['article', 'update', 'poll'],
      goals: req.body.goals,
    };

    // Validate content types
    const validContentTypes: PostContentType[] = ['article', 'update', 'poll', 'video', 'image', 'document'];
    const invalidTypes = request.contentTypes.filter(t => !validContentTypes.includes(t));
    if (invalidTypes.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid content types',
        message: `Invalid content types: ${invalidTypes.join(', ')}. Valid types are: ${validContentTypes.join(', ')}`,
      });
    }

    // Validate posts per week
    if (request.targetPostsPerWeek < 1 || request.targetPostsPerWeek > 21) {
      return res.status(400).json({
        success: false,
        error: 'Invalid target posts per week',
        message: 'targetPostsPerWeek must be between 1 and 21',
      });
    }

    const recommendation = await scheduleRecommendationService.generateRecommendation(request);

    res.json({
      success: true,
      data: recommendation,
    });
  } catch (error) {
    console.error('Error generating schedule recommendation:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate schedule recommendation',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * GET /api/analytics/health
 * Health check endpoint for analytics service
 */
router.get('/health', (_req: Request, res: Response) => {
  res.json({
    success: true,
    service: 'analytics',
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

export default router;
