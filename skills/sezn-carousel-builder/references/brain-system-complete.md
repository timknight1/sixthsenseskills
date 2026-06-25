# Complete Brain System (For SEZN)

Source: Internal carousel framework - **The Brain System**

## Overview

The Brain System is a 4-step process to create AI-generated branded content at scale.

```
Foundation → Visual Brain → Claude Project → One Prompt → Full Week of Content
```

---

## Step 1: Foundation Builder

**File**: `foundation-builder.md` (in this folder)

**Output**: Foundation Document (Identity + Audience + Voice)

**Time**: 10 minutes

**Covers**:
- Who you are (brand identity)
- Who you serve (audience profile)
- How you sound (voice rules with Always/Never)

**For SEZN, this would be**:
- Identity: Luxury travel concierge, access over price, understated elegance
- Audience: HNW individuals, experience collectors, 30-50, value time/access
- Voice: Confident not arrogant, plain language, contrarian, no luxury clichés

---

## Step 2: Visual Brain Builder

**Purpose**: Build complete visual system (7 layers)

**Layers**:
1. **Colour System** - Hex codes + usage rules (when/where each color)
2. **Typography** - Font hierarchy (headlines/body/CTA with sizes/weights)
3. **Imagery Direction** - Visual energy, moods, what to avoid
4. **Layout & Composition** - Text position, margins, safe zones
5. **Visual Rhythm** - Background alternation, image patterns, energy arc
6. **Content Architecture** - Slide-by-slide structure
7. **Design Elements** - Lines, shapes, overlays, textures

**Process**:
- Upload Foundation Document to Claude
- Answer visual questions one at a time
- Claude compiles complete Visual Brain document
- Paste Visual Brain into Claude Project as instructions

**For SEZN Visual Brain** (already defined):
- See `sezn-brand-system.md` in this folder
- Colours: Gold #c9a96e, White #fff, Dark #0a0805
- Fonts: Theano Didot (headlines), Montserrat (body)
- Imagery: Cinematic, moody, teal+gold, no people
- Layout: 1080x1350, 100px padding, center-aligned
- Rhythm: Alternate dark/light, HIGH/MEDIUM/LOW energy

---

## Step 3: Claude Project Setup

1. Create new Claude Project: "SEZN Carousel Production"
2. Paste complete Visual Brain as project instructions
3. Upload 10-15 brand images (Nano Banana library)
4. All future chats in this project have full brand context

---

## Step 4: The One Prompt (Production)

**Purpose**: Generate full week of content from one article

**Input**:
- One source article (blog post, script, notes)
- Your brand images (10-15 files)
- The One Prompt (below)

**Output**:
- 3 carousel concepts (7 slides each, different angles)
- 3 single post concepts
- 2 story sequences (3-4 frames each)
- 7-day posting schedule
- All captions + hashtags
- HTML dashboard with rendered preview

**The One Prompt** (simplified for reference):

```
You are my content creative director. I'm giving you one article and my brand images. Turn this into a full week of Instagram content and present it as a single HTML dashboard.

STEP 1: STRATEGY
Read the article. Then build:
• 3 carousel angles (7 slides each) - each takes a DIFFERENT cut
• 3 single post concepts
• 2 story sequences (3-4 frames each)
• 7-day posting schedule
• All captions and hashtags

Present the plan. I'll review before you build.

STEP 2: VISUAL BUILD
Once I approve, build the ENTIRE week as a single HTML file with:
• Branded header with week overview
• Each carousel as horizontal scrollable row of rendered slides
• Each single post as rendered preview
• Story sequences as frame rows
• Captions beneath each piece
• 7-day schedule grid
• Image selection rationale

Use the Visual Brain layout patterns, rotating so no two consecutive slides look the same. Follow typography hierarchy. Apply design elements. Every slide must combine at least 2 fonts.

IMPORTANT:
• Work through Step 1 first, wait for approval
• Every carousel: hook → problem → value → tension → CTA
• Max 15 words/slide, hook slides max 8 words
• CTA slides feel designed, not empty
• Make the dashboard beautiful

Here's the article:
[Paste article or attach file]
```

---

## For SEZN Implementation

### Already Complete
✅ Foundation (defined in `sezn-brand-system.md`)
✅ Visual Brain (defined in `sezn-brand-system.md`)
✅ 7-slide framework (defined in `SKILL.md`)

### To Use the Full System

**Option A: Quick (Current Method)**
```
Create a SEZN carousel: "[topic]"
```
Agent generates images + builds carousel using SEZN brand system.

**Option B: Full Brain System (For Scale)**
1. Create Claude Project: "SEZN Content Production"
2. Upload `sezn-brand-system.md` as project instructions
3. Generate 15 Nano Banana images (varied energy)
4. Upload images to project
5. Use The One Prompt with SEZN content
6. Get full week of carousels + posts + schedule

**Option C: Hybrid (Best for Now)**
- Use current agent skill for individual carousels
- When you need to batch-produce (e.g., month of content), use Brain System

---

## Example: SEZN Foundation Document

```
IDENTITY
SEZN is a luxury travel concierge platform. We curate access to experiences you can't book online. Your season. Your rules.

Brand words: Refined. Direct. Understated. Premium. Confident.

We are NOT: Flashy, pretentious, corporate, or full of luxury clichés. Not for tourists. Not a booking platform.

AUDIENCE
HNW individuals, founders, experience collectors. 30-55, time-poor, value access over price. They've tried "luxury" booking sites and gotten generic service. They want the right table, not just a table. They travel 10+ times/year but feel like they're fighting for access every time.

How they talk: "I can afford it, I just can't get in." "Booking platforms show everything but deliver nothing special." "I don't need more options, I need the right one."

Visually: Dark, cinematic, moody. Not bright/cheerful travel content.

VOICE
Always:
- Confident, not arrogant
- Plain language, no jargon
- Challenge common luxury beliefs
- Specific examples over vague promises

Never:
- "Indulge", "pamper", "lavish", "dream vacation"
- Hustle culture or motivational fluff
- Corporate speak ("leveraging", "best-in-class")

Example: "True luxury isn't about price. It's about access you can't buy."
Not: "Indulge in our lavish, best-in-class luxury travel experiences."

CTA style: Direct. "Your season. Your rules." / "sezn.ae"
```

---

## Files in This Skill

```
sezn-carousel-builder/
├── SKILL.md (main documentation)
├── QUICKSTART.md (fast-start guide)
├── references/
│   ├── alex-prompts.md (carousel prompts, 3 levels)
│   ├── sezn-brand-system.md (complete SEZN Visual Brain)
│   ├── foundation-builder.md (Step 1 prompt)
│   └── brain-system-complete.md (this file - overview)
├── scripts/
│   └── generate-carousel.js (text overlay automation)
└── example.md (usage examples)
```

---

## Quick Decision Tree

**For one carousel right now?**
→ Say: "Create a SEZN carousel: [topic]"

**For a full week of content?**
→ Use The One Prompt in Claude Project with Visual Brain

**Need to update SEZN brand?**
→ Edit `sezn-brand-system.md`, re-upload to Claude Project

**Want to batch-generate 10 carousels?**
→ Generate 15 Nano Banana images once, then run One Prompt 10 times with different articles

---

## Brain System Benefits

**Consistency**: Every piece on-brand automatically  
**Scale**: One article → full week of content  
**Efficiency**: No re-explaining brand every time  
**Quality**: Claude has full context for every decision  
**Flexibility**: Works with any AI tool (ChatGPT, Gemini, etc.)

---

**Implementation**: SEZN Carousel Builder skill  
**Updated**: April 2026
