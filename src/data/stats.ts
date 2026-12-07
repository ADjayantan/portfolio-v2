import type { LeetCodeStats, GitHubStats } from '../types'

// Automated daily update from LeetCode GraphQL API
export const leetcodeStats: LeetCodeStats = {
  "total": 290,
  "easy": 176,
  "medium": 88,
  "hard": 26,
  "contestRating": 1458,
  "globalRanking": 527500,
  "contestsAttended": 5,
  "topPercentage": 59.4,
  "activeDays": 231,
  "maxStreak": 106,
  "badges": 3,
  "badgeNames": [
    "200 Days Badge 2026",
    "100 Days Badge 2026",
    "50 Days Badge 2026"
  ],
  "javaSolved": 277,
  "topTopics": [
    {
      "tag": "Array",
      "solved": 133
    },
    {
      "tag": "String",
      "solved": 119
    },
    {
      "tag": "Math",
      "solved": 67
    },
    {
      "tag": "Hash Table",
      "solved": 52
    },
    {
      "tag": "Sorting",
      "solved": 39
    },
    {
      "tag": "Dynamic Programming",
      "solved": 31
    },
    {
      "tag": "Two Pointers",
      "solved": 31
    },
    {
      "tag": "Bit Manipulation",
      "solved": 21
    }
  ]
}

// Automated daily update from GitHub REST API
export const githubStats: GitHubStats = {
  "repos": 31,
  "followers": 3,
  "stars": 1,
  "forks": 0
}
