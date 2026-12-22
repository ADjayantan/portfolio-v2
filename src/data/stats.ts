import type { LeetCodeStats, GitHubStats } from '../types'

// Automated daily update from LeetCode GraphQL API
export const leetcodeStats: LeetCodeStats = {
  "total": 307,
  "easy": 178,
  "medium": 99,
  "hard": 30,
  "contestRating": 1458,
  "globalRanking": 528461,
  "contestsAttended": 5,
  "topPercentage": 59.4,
  "activeDays": 246,
  "maxStreak": 106,
  "badges": 3,
  "badgeNames": [
    "200 Days Badge 2026",
    "100 Days Badge 2026",
    "50 Days Badge 2026"
  ],
  "javaSolved": 294,
  "topTopics": [
    {
      "tag": "Array",
      "solved": 144
    },
    {
      "tag": "String",
      "solved": 125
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
      "solved": 36
    },
    {
      "tag": "Two Pointers",
      "solved": 33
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
