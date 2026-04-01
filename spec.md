# GirlsRise

## Current State
App has 9 sections: Hero, SelfConfidence, SkillUp, GetCreative, WellBeing, VideoFeed, MyJourney, HypeLab, SquadGoals. Hero has a banner image and feature tiles. No intro video or outdoor section exists.

## Requested Changes (Diff)

### Add
- Intro video section just below the Hero: a styled video player card with a big play button overlay. When clicked, plays an embedded YouTube video (use https://www.youtube.com/embed/dQw4w9WgXcQ as a placeholder but present it as "GirlsRise Intro Video"). Show a poster/thumbnail with the play button until clicked, then swap to an iframe embed.
- New `OutdoorAdventures` section (`src/frontend/src/components/sections/OutdoorAdventures.tsx`): themed around outdoor fun, scavenger hunts, nature challenges. Include:
  - Section header: "Outdoor Adventures" with nature emoji
  - Interactive scavenger hunt checklist (5-7 fun items like "Find a feather", "Spot a bug", "Find something blue", "Touch tree bark", "Make a daisy chain") — users can check off items and see progress
  - "Nature Challenge of the Day" card with a random challenge on click
  - A "Plan Your Hunt" card letting users type in a location/theme and generate a simple hunt list
- Import and add OutdoorAdventures section in App.tsx between WellBeing and VideoFeed

### Modify
- Hero.tsx: after the feature tiles grid, add a "Watch Our Story" button that scrolls down to the intro video section
- App.tsx: import and render OutdoorAdventures and IntroVideo sections in the right spots

### Remove
- Nothing removed

## Implementation Plan
1. Create `IntroVideo.tsx` component with YouTube embed logic (poster + play button, click reveals iframe)
2. Create `OutdoorAdventures.tsx` with checklist, random challenge, and plan-your-hunt features
3. Update `App.tsx` to include both new sections
4. Update `Hero.tsx` to add "Watch Our Story" button linking to the intro video section
