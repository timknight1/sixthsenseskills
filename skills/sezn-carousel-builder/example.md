# SEZN Carousel Builder - Usage Example

## Quick Start

Ask the agent:

```
Create a SEZN carousel about "5 Signs You Need a Luxury Vacation"
```

## The Agent Will:

1. **Generate 6 background images** using Gemini Nano Banana with prompts like:
   - "Cinematic moody aerial photograph of luxury beach resort at golden hour, dramatic shadows, film noir aesthetic, dark teal and amber tones"
   - "Atmospheric interior of private jet cabin, soft ambient lighting, leather seats, cinematic travel photography"

2. **Create text overlays** for each slide:
   - Slide 1 (Hook): "THE BURNOUT TRAP" / "Everyone talks about work-life balance. Nobody actually achieves it."
   - Slide 2 (Problem): "THE WARNING SIGNS" / "When Monday feels like survival mode, you're already too late."
   - Slide 3 (Pivot): "THE REAL SOLUTION" / "It's not about escaping. It's about recalibrating."
   - Slide 4 (Insight): "TRUE LUXURY" / "Isn't a destination. It's the space to remember who you are."
   - Slide 5 (Steps): "5 SIGNS YOU'RE OVERDUE" / "1. You can't remember your last real day off..."
   - Slide 6 (CTA): "YOUR SEASON. YOUR RULES." / "sezn.ae"

3. **Compose final slides** with text overlaid on images

4. **Export carousel** to `/sezn/carousel-posts/{topic}/`

## Example Topics for SEZN

### Destinations
- "Why Monaco is Worth the Price Tag"
- "Ibiza: Beyond the Parties"
- "The Dubai Nobody Shows You"
- "Mykonos for Discerning Travelers"

### Lifestyle
- "5 Signs You Need a Luxury Vacation"
- "What Real Wealth Looks Like in 2026"
- "The Art of Doing Nothing (Properly)"
- "Why Busy is the New Broke"

### Services
- "What a Real Concierge Can Do"
- "The Access Money Can't Buy"
- "Table Reservations vs. The Right Table"
- "Why Booking Sites Fail You"

### Travel Insights
- "The Algorithm Changed (For Travel)"
- "Pick a Niche Made You Invisible (In Luxury Travel)"
- "Your Content System is Broken (And You Already Know It)"

## Customization

You can specify:
- **Tone**: Dark/moody, bright/aspirational, minimalist
- **Slide count**: 3, 6, 8, or 10 slides
- **Aspect ratio**: 4:5 (1080x1350) or 1:1 (1080x1080)
- **Color scheme**: Gold+white (default), Black+white, Teal+gold

## Output Format

```
sezn/carousel-posts/
  └── signs-you-need-luxury-vacation/
      ├── slide-01.png  (Hook)
      ├── slide-02.png  (Problem)
      ├── slide-03.png  (Pivot)
      ├── slide-04.png  (Insight)
      ├── slide-05.png  (Steps/Details)
      ├── slide-06.png  (CTA)
      └── preview.png   (All slides in grid)
```

## Pro Tips

1. **Use contrarian hooks** - "Everyone says X. Nobody does Y."
2. **Keep text minimal** - Max 2-3 lines per slide
3. **Dark, moody backgrounds** work better than bright/happy
4. **Gold text = premium**, white text = impact
5. **End with SEZN branding** always
6. **Test on Instagram** before batch-generating

## Advanced Usage

```
Create 3 carousels:
1. "Why Ibiza Beats Mykonos in 2026"
2. "The Private Jet Myth Everyone Believes"
3. "5 Beach Clubs You Can't Get Into (And Why)"

Use dark teal + gold color scheme, 6 slides each, moody cinematic style.
```

The agent will batch-generate all images and compose 18 total slides ready for Instagram.
