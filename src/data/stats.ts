import type { LeetCodeStats, GitHubStats } from '../types'

// Automated daily update from LeetCode GraphQL API
export const leetcodeStats: LeetCodeStats = {
  "total": 308,
  "easy": 179,
  "medium": 99,
  "hard": 30,
  "contestRating": 1458,
  "globalRanking": 528461,
  "contestsAttended": 5,
  "topPercentage": 59.4,
  "activeDays": 247,
  "maxStreak": 106,
  "badges": 3,
  "badgeNames": [
    "200 Days Badge 2026",
    "100 Days Badge 2026",
    "50 Days Badge 2026"
  ],
  "javaSolved": 295,
  "topTopics": [
    {
      "tag": "Array",
      "solved": 144
    },
    {
      "tag": "String",
      "solved": 126
    },
    {
      "tag": "Math",
      "solved": 69
    },
    {
      "tag": "Hash Table",
      "solved": 55
    },
    {
      "tag": "Sorting",
      "solved": 41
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
      "solved": 22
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
