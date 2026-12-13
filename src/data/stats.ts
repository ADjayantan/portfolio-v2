import type { LeetCodeStats, GitHubStats } from '../types'

// Automated daily update from LeetCode GraphQL API
export const leetcodeStats: LeetCodeStats = {
  "total": 299,
  "easy": 177,
  "medium": 95,
  "hard": 27,
  "contestRating": 1458,
  "globalRanking": 528062,
  "contestsAttended": 5,
  "topPercentage": 59.4,
  "activeDays": 238,
  "maxStreak": 106,
  "badges": 3,
  "badgeNames": [
    "200 Days Badge 2026",
    "100 Days Badge 2026",
    "50 Days Badge 2026"
  ],
  "javaSolved": 286,
  "topTopics": [
    {
      "tag": "Array",
      "solved": 137
    },
    {
      "tag": "String",
      "solved": 123
    },
    {
      "tag": "Math",
      "solved": 69
    },
    {
      "tag": "Hash Table",
      "solved": 54
    },
    {
      "tag": "Sorting",
      "solved": 40
    },
    {
      "tag": "Dynamic Programming",
      "solved": 32
    },
    {
      "tag": "Two Pointers",
      "solved": 32
    },
    {
      "tag": "Greedy",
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
