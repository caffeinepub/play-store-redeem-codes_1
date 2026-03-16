# Play Store Redeem Code App

## Current State
New project, no existing code.

## Requested Changes (Diff)

### Add
- A redeem code generator/display app themed around Google Play Store
- Users can click to reveal/generate a random demo redeem code
- Codes are displayed in a styled card with copy-to-clipboard functionality
- A list of available demo codes with claim status
- Code history tracking per session

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: Store a pool of demo redeem codes, track which are claimed, expose endpoints to list and claim codes
2. Frontend: Play Store styled UI, code cards, reveal animation, copy button, claim button
