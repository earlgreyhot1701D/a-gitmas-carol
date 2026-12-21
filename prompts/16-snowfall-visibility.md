# Prompt 16: Refine snowfall visibility

Shara has reviewed production. The snowfall works but is
too faint to be immediately recognizable as snow.

Make a small, controlled visual adjustment.

Preserve the existing local documentation commit.
Create branch ui/snow-visibility from current local main.

In public/snowfall.js, update the three existing layers:

const layers = [
  { radius: 0.75, speed: 11, opacity: 0.22, drift: 3 },
  { radius: 1.15, speed: 18, opacity: 0.32, drift: 5 },
  { radius: 1.65, speed: 25, opacity: 0.43, drift: 7 }
];

Increase existing particle density by approximately 15%.
Preserve proportionally reduced mobile density.

Creative direction:
Gentle, clearly visible December snowfall.
Maintain the sophisticated Victorian atmosphere.
Preserve the existing ivory color and edge weighting.

Keep all existing accessibility, pause, resume,
reduced motion and performance safeguards.

Do not change the animation architecture.
Do not introduce libraries.
Do not modify typography, layout, artwork or favicon.
Do not add decorative snowflake symbols.

Run targeted snowfall tests, lint and formatting checks.
Follow applicable project tracking requirements.

Commit and push the branch.
Open a pull request against main.
Provide the automatic Vercel preview URL for visual review.

Do not merge or manually deploy.
Do not start local servers or browser automation.
Do not leave background tasks running.
Do not address unrelated formatting warnings.

Timebox implementation to ten minutes.
Report blockers immediately.

Keep Block 9 open.
