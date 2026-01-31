# Phase 6: Testing

**Date:** 2026-01-31  
**Status:** ✅ Complete

## Test Framework

- **Vitest**: Fast, Vite-native test runner
- **@testing-library/react**: Component testing
- **jsdom**: Browser-like environment

## Test Coverage

### Rule Engine Tests (`tests/rule-engine/`)

| Test | Status |
|------|--------|
| Triggers on low completion rate | ✅ |
| Triggers on inactivity | ✅ |
| Triggers on focus streak | ✅ |
| Persona-specific rules (developer) | ✅ |
| Quest mode for gamer | ✅ |
| Respects disabled rules | ✅ |
| Respects cooldowns | ✅ |
| Add/update/remove rules | ✅ |
| Toggle rule enabled state | ✅ |
| Generate insights | ✅ |
| Clear insights | ✅ |
| Condition operators (<, >, ==) | ✅ |

### Behavior Store Tests (`tests/unit/`)

| Test | Status |
|------|--------|
| Record click events | ✅ |
| Record task creation | ✅ |
| Record task completion | ✅ |
| Update completion rate | ✅ |
| Limit event storage | ✅ |
| Session start/end | ✅ |
| Inactivity tracking | ✅ |
| Hourly activity tracking | ✅ |
| Weekly activity tracking | ✅ |
| Reset metrics | ✅ |

### Persona Store Tests (`tests/unit/`)

| Test | Status |
|------|--------|
| Switch personas | ✅ |
| Track previous persona | ✅ |
| Get active persona data | ✅ |
| Transition state management | ✅ |
| Persona definitions exist | ✅ |
| Theme colors correct | ✅ |
| Motion levels vary by persona | ✅ |

## Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific suite
npm test -- rule-engine
```

## Manual Testing Checklist

- [ ] Persona switching changes theme colors
- [ ] RTL layout mirrors correctly
- [ ] Tasks can be created/completed
- [ ] Goals progress updates
- [ ] Drag and drop reorders todos
- [ ] Insights appear when rules trigger
- [ ] Motion slider affects animations
- [ ] Data exports correctly
- [ ] Reset clears all data
