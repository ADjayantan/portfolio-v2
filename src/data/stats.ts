import type { LeetCodeStats, GitHubStats } from '../types'

// Automated daily update from LeetCode GraphQL API
export const leetcodeStats: LeetCodeStats = {
  "total": 286,
  "easy": 175,
  "medium": 86,
  "hard": 25,
  "contestRating": 1458,
  "globalRanking": 527500,
  "contestsAttended": 5,
  "topPercentage": 59.4,
  "activeDays": 228,
  "maxStreak": 106,
  "badges": 3,
  "badgeNames": [
    "200 Days Badge 2026",
    "100 Days Badge 2026",
    "50 Days Badge 2026"
  ],
  "javaSolved": 273,
  "topTopics": [
    {
      "tag": "Array",
      "solved": 131
    },
    {
      "tag": "String",
      "solved": 117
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
  "repos": 32,
  "followers": 3,
  "stars": 1,
  "forks": 0
}
