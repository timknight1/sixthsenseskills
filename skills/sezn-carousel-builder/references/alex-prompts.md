# Carousel Prompts (Complete Reference)

Source: Internal carousel framework

## Level 1 — Raw Content, No Brand

Open a blank Claude chat. No project, no brand system. Just paste and send.

```
Here is a section from one of my YouTube scripts:
---
[PASTE SCRIPT]
---

Turn this into a 7-slide Instagram carousel. 1080x1350 pixels. Each slide should be a standalone insight — don't just copy the script word for word. Restructure the ideas for the carousel format. Slide 1 is the hook. Final slide is the CTA. Download each slide as a PNG.
```

**Result**: Claude's best guess with zero guidance. Content structure will be solid, but visuals will be generic. No brand, no personality.

---

## Level 2 — Brand System Loaded

Create a Claude Project. Drag your brand system document into the project files. Open a new chat inside the project.

```
I've uploaded my brand system document. Read it fully before you start.

Here is a section from one of my YouTube scripts:
---
[PASTE SCRIPT]
---

Before you build anything, read the script and identify the 7 strongest standalone ideas. Map each one to a slide role:
- Slide 1: Hook (stop the scroll)
- Slide 2: Context (frame the problem)
- Slides 3-4: Build (core insights, one per slide)
- Slide 5: Tension (the reframe or challenge)
- Slide 6: Payoff (the key takeaway)
- Slide 7: CTA (earn the follow)

Show me your plan first — headline and subtext for each slide. Then build and download each slide as a PNG.
```

**Result**: Same content, dramatically different output. Claude now has your colours, fonts, layout rules, and voice. It executes your vision, not its defaults.

---

## Level 3 — Brand + Custom Images

Same project. Upload 10-15 custom images (generated with Nano Banana Pro or your own photography) directly into the chat along with this prompt.

```
I've uploaded my brand system document and 11 custom images generated with Nano Banana Pro. Read the brand system fully before you start.

Here is a section from one of my YouTube scripts:
---
[PASTE SCRIPT]
---

Before you build anything:

1. Read the script and identify the 7 strongest standalone ideas. Map each one to a slide role:
   - Slide 1: Hook (stop the scroll)
   - Slide 2: Context (frame the problem)
   - Slides 3-4: Build (core insights, one per slide)
   - Slide 5: Tension (the reframe or challenge)
   - Slide 6: Payoff (the key takeaway)
   - Slide 7: CTA (earn the follow)

2. Look at all the images I uploaded. For each slide, pick the image that best matches based on mood, visual energy, and space for text overlay. High energy images for hook and tension. Calm images for context and payoff. Not every slide needs an image — some work better as clean text-only slides.

Show me your plan — headline, subtext, and which image (or no image) for each slide. Don't build anything. Wait for my approval first.
```

Once you approve Claude's picks:

```
Approved. Now build all 7 slides as a single HTML file. Each slide 1080x1350 pixels, stacked vertically with scroll-snap. Composite my brand elements on top of the selected images.
```

---

## Iteration Prompts

Use these to fix individual slides without rebuilding the whole carousel.

### Swap an Image
```
Swap the image on slide [X]. Use [describe which one] instead — it fits the mood better. Rebuild just that slide.
```

### Fix the Headline
```
The headline on slide [X] isn't strong enough. Give me 3 alternatives that would stop someone scrolling.
```

### Adjust Layout
```
Make the headline on slide [X] bigger and move it higher. Keep everything else the same.
```

### Change Tone
```
Slide [X] feels too corporate. Rewrite it to sound more human and conversational. Keep the core idea.
```

---

## The 7-Slide Framework

| SLIDE | ROLE | PURPOSE | VISUAL ENERGY |
|-------|------|---------|---------------|
| 1 | **HOOK** | Stop the scroll. Provoke curiosity or tension. Must work standalone. | **HIGH** - Dramatic image, bold headline |
| 2 | **CONTEXT** | Frame the problem. Why this matters right now. | **LOW** - Clean, text-only, breathing room |
| 3 | **BUILD** | Core insight #1. One idea only. Build momentum. | **MEDIUM** - Warm, textural, alternate dark/light |
| 4 | **BUILD** | Core insight #2. One idea only. Keep building. | **MEDIUM** - Alternate from slide 3 |
| 5 | **TENSION** | The reframe. Challenge the assumption. Create the aha. | **HIGH** - Conceptual, abstract, unexpected |
| 6 | **PAYOFF** | The key takeaway. Deliver the resolution they came for. | **MEDIUM** - Clean, resolved, open |
| 7 | **CTA** | Earn the follow. Give them a reason to stay. | **LOW** - Solid brand bg, accent headline |

---

## The Rules

- Never copy source material word for word. Restructure for the format.
- Each slide must make sense if someone sees it on its own in Explore.
- One idea per slide. If you need a second sentence to explain it, it's too complex.
- Tension before payoff. Always. The carousel earns the insight, never gives it away early.
- Slide 1 is judged alone. It must provoke enough curiosity to justify a swipe.
- **Headlines: 6 words maximum.**
- **Body text: 3 lines maximum per slide.**
- Plain language. No jargon. Your audience includes non-native English speakers.

---

## Visual Storytelling

If you're using images, match the visual energy to the narrative energy of each slide. Don't just drop images behind text randomly — that's decoration, not storytelling.

- **Hook (Slide 1)** — Your most dramatic, high-contrast image. This stops the scroll before anyone reads a word.
- **Context (Slide 2)** — No image or very subtle. Clean breathing room makes the hook hit harder by contrast.
- **Build (Slides 3-4)** — Warm, textural images. Close-ups, detail shots. Visual momentum pulling you deeper.
- **Tension (Slide 5)** — Most conceptual or striking image. Should feel different from everything before it.
- **Payoff (Slide 6)** — Clean, resolved, open. Clarity after tension.
- **CTA (Slide 7)** — No image. Solid brand background. The visual shift signals this is the ask.

---

## Quick Stats

- 7-10 slides get 23% more engagement than shorter carousels.
- 1080x1350 portrait gives you maximum screen space on mobile.
- Adding music pushes carousels into the Reels feed algorithm. Free extra reach.
- Instagram resurfaces individual slides — one post gets multiple chances to reach people.
- Three times the impressions of a normal post.

---

**Saved for SEZN implementation**: April 2026
