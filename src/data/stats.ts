import type { LeetCodeStats, GitHubStats } from '../types'

// Automated daily update from LeetCode GraphQL API
export const leetcodeStats: LeetCodeStats = {
  "total": 311,
  "easy": 179,
  "medium": 101,
  "hard": 31,
  "contestRating": 1458,
  "globalRanking": 529161,
  "contestsAttended": 5,
  "topPercentage": 59.4,
  "activeDays": 250,
  "maxStreak": 106,
  "badges": 3,
  "badgeNames": [
    "200 Days Badge 2026",
    "100 Days Badge 2026",
    "50 Days Badge 2026"
  ],
  "javaSolved": 298,
  "topTopics": [
    {
      "tag": "Array",
      "solved": 144
    },
    {
      "tag": "String",
      "solved": 127
    },
    {
      "tag": "Math",
      "solved": 71
    },
    {
      "tag": "Hash Table",
      "solved": 56
    },
    {
      "tag": "Sorting",
      "solved": 41
    },
    {
      "tag": "Dynamic Programming",
      "solved": 37
    },
    {
      "tag": "Two Pointers",
      "solved": 33
    },
    {
      "tag": "Greedy",
      "solved": 22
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
