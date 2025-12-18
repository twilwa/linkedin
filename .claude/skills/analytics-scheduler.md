# Analytics Polling & Posting Schedule Skill

This skill helps poll platform analytics endpoints and proposes optimal posting schedule cadences based on engagement data.

## Overview

Use this skill when you need to:
- Fetch LinkedIn posting analytics from the platform
- Analyze engagement patterns (likes, comments, shares, impressions)
- Generate optimal posting schedule recommendations
- Review historical performance to inform content strategy

## Usage

When the user asks about posting schedules, analytics, or content timing optimization, follow these steps:

### Step 1: Poll Analytics Endpoint

Fetch analytics data from the backend service:

```bash
# Get analytics for the last 30 days (default)
curl -X GET http://localhost:3000/api/analytics/posts?days=30

# Get analytics with specific date range
curl -X GET "http://localhost:3000/api/analytics/posts?startDate=2025-01-01&endDate=2025-01-31"

# Get aggregated engagement metrics
curl -X GET http://localhost:3000/api/analytics/engagement-summary
```

### Step 2: Analyze the Data

Look for patterns in the response:

1. **Time-based patterns**: Which days and hours show highest engagement?
2. **Content patterns**: What post types perform best?
3. **Audience patterns**: When is the target audience most active?

Key metrics to analyze:
- `impressions`: Total views
- `engagementRate`: (likes + comments + shares) / impressions
- `clickThroughRate`: clicks / impressions
- `peakEngagementHours`: Hours with highest engagement
- `peakEngagementDays`: Days of week with highest engagement

### Step 3: Generate Schedule Recommendation

Based on the analytics, propose a posting schedule using:

```bash
# Generate schedule recommendation
curl -X POST http://localhost:3000/api/analytics/schedule-recommendation \
  -H "Content-Type: application/json" \
  -d '{
    "targetPostsPerWeek": 5,
    "timezone": "America/New_York",
    "contentTypes": ["article", "update", "poll"]
  }'
```

### Step 4: Present Recommendations

Format the schedule recommendation for the user:

```markdown
## Recommended Posting Schedule

Based on your analytics data from the past [X] days:

### Optimal Posting Times
| Day | Best Time | Engagement Rate |
|-----|-----------|-----------------|
| Tuesday | 9:00 AM | 4.2% |
| Wednesday | 10:30 AM | 3.8% |
| Thursday | 2:00 PM | 3.5% |

### Content Mix Recommendation
- 40% thought leadership articles
- 30% industry updates/news
- 20% engagement posts (polls/questions)
- 10% company updates

### Key Insights
1. [Insight about peak engagement times]
2. [Insight about content performance]
3. [Insight about audience behavior]
```

## API Endpoints Reference

### GET /api/analytics/posts
Returns posting analytics data.

Query Parameters:
- `days`: Number of days to look back (default: 30)
- `startDate`: ISO date string for range start
- `endDate`: ISO date string for range end

### GET /api/analytics/engagement-summary
Returns aggregated engagement metrics including:
- Average engagement rate
- Peak engagement hours
- Best performing content types
- Audience activity patterns

### POST /api/analytics/schedule-recommendation
Generates an AI-powered posting schedule recommendation.

Request Body:
```json
{
  "targetPostsPerWeek": 5,
  "timezone": "America/New_York",
  "contentTypes": ["article", "update", "poll"],
  "goals": ["engagement", "reach", "conversions"]
}
```

Response:
```json
{
  "schedule": [
    {
      "dayOfWeek": "Tuesday",
      "time": "09:00",
      "contentType": "article",
      "expectedEngagement": 4.2
    }
  ],
  "insights": [...],
  "recommendations": [...]
}
```

## Best Practices

1. **Poll regularly**: Run analytics checks weekly to adapt to changing patterns
2. **A/B test schedules**: Try different posting times and measure results
3. **Consider seasonality**: Engagement patterns shift with holidays and seasons
4. **Monitor competitors**: Note when competitors post successfully
5. **Align with campaigns**: Coordinate posting schedule with marketing initiatives

## Troubleshooting

### No data returned
- Ensure LinkedIn API credentials are configured in `.env`
- Verify the LinkedIn account has posting history
- Check that the date range includes posts

### Low engagement predictions
- Consider expanding the analysis window for more data
- Review content quality alongside timing
- Ensure target audience alignment

### API errors
- Verify backend service is running: `npm run dev:backend`
- Check API rate limits haven't been exceeded
- Review error logs: `tail -f backend/logs/api.log`
