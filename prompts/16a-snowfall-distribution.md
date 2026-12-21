# PROMPT 16A: Final snowfall distribution and density refinement

Shara reviewed the preview. Snowfall is improved but remains
too concentrated along the edges and needs slightly more
presence to be immediately recognizable as falling snow.

Continue on ui/snow-visibility and update the existing PR.

1. DISTRIBUTION

In public/snowfall.js, adjust randomX():

Change the edge weighting threshold from 0.68 to 0.20.

20% of particles use the existing edge weighting.
80% distribute uniformly across the entire viewport.

2. DENSITY

Increase particle count by an additional 10% over the
current Prompt 16 implementation.

Maintain proportionally reduced mobile density.

3. PRESERVE

Keep existing particle sizes, opacity, speed, drift,
ivory color and animation architecture unchanged.

Preserve pause/resume, reduced motion support, performance
safeguards and text readability.

Creative direction:
A gentle but unmistakable December snowfall across
the entire scene. Atmospheric, elegant and immersive.

4. VERIFICATION

Run targeted snowfall tests, lint and targeted formatting.
Update applicable tracking records.
Commit and push to the existing PR.
Provide the updated Vercel preview URL for Shara's review.

No local servers.
No browser automation.
No merge or production deployment.
No unrelated changes.

Keep Block 9 open.
Stop for visual approval.
