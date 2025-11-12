import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { topic, style, tone } = await request.json();

    // Generate script based on parameters
    const script = generateYouTubeScript(topic, style, tone);
    const editGuide = generateEditingGuide(style, tone);

    return NextResponse.json({ script, editGuide });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate script' },
      { status: 500 }
    );
  }
}

function generateYouTubeScript(topic: string, style: string, tone: string): string {
  const hooks = {
    energetic: `[Look directly at camera with enthusiasm]\n"Wait... did you know that ${topic}? In the next 5 minutes, I'm going to blow your mind!"`,
    calm: `[Calm, confident delivery]\n"Today, we're diving deep into ${topic}. Let's explore this together."`,
    humorous: `[Playful energy]\n"So... ${topic}. Yeah, I said it. And trust me, this is going to be wild!"`,
    inspirational: `[Warm, motivational tone]\n"Imagine if ${topic} could change everything. Well, it can. And here's how."`,
    casual: `[Friendly wave]\n"Hey everyone! So today we're talking about ${topic}, and honestly? This is going to be good."`
  };

  const mainContentTemplates = {
    educational: [
      `\n\n[Section 1: Foundation - 60 seconds]`,
      `"Let's start with the basics. ${topic} is important because..."`,
      `[Show relevant graphics/stats]`,
      `"Here are three key things you need to understand:"`,
      `"\n1. First..."`,
      `"2. Second..."`,
      `"3. Third..."`,
      `\n\n[Section 2: Deep Dive - 90 seconds]`,
      `"Now, here's where it gets interesting..."`,
      `[B-roll demonstrating concept]`,
      `"Most people don't realize that..."`,
      `[Pattern interrupt: zoom in or change scene]`,
      `\n\n[Section 3: Practical Application - 90 seconds]`,
      `"So how can YOU use this? Let me show you..."`,
      `[Screen recording or demonstration]`,
      `"Step by step, here's what you do:"`,
      `[Visual overlay with numbered steps]`
    ],
    entertainment: [
      `\n\n[Act 1: Setup - 60 seconds]`,
      `"Okay, so ${topic}... but here's the twist..."`,
      `[Quick cuts, energetic editing]`,
      `\n\n[Act 2: The Story - 120 seconds]`,
      `"Let me tell you what happened..."`,
      `[Multiple camera angles, engaging visuals]`,
      `"And then... you won't believe this..."`,
      `[Dramatic pause, sound effect]`,
      `\n\n[Act 3: The Payoff - 60 seconds]`,
      `"The conclusion? Mind. Blown."`,
      `[Reaction shots, final reveal]`
    ],
    vlog: [
      `\n\n[Scene 1: Introduction - 45 seconds]`,
      `"So today's all about ${topic}, and I've got to share this with you..."`,
      `[Casual, handheld feel]`,
      `\n\n[Scene 2: Main Experience - 150 seconds]`,
      `"Alright, here we go..."`,
      `[Multiple locations/activities]`,
      `"This part is crazy..."`,
      `[Candid moments, genuine reactions]`,
      `\n\n[Scene 3: Reflection - 45 seconds]`,
      `"Looking back on this..."`,
      `[Sit-down talking head or walking shot]`
    ],
    tutorial: [
      `\n\n[Setup - 30 seconds]`,
      `"Today I'm teaching you about ${topic}. What you'll need..."`,
      `[Show materials/requirements]`,
      `\n\n[Step-by-Step Process - 180 seconds]`,
      `"Step 1: First, we're going to..."`,
      `[Close-up shots of each action]`,
      `"Step 2: Next..."`,
      `[Clear, well-lit demonstrations]`,
      `"Step 3: Now here's the trick..."`,
      `[Pro tips highlighted]`,
      `"Step 4: Finally..."`,
      `[Final result showcase]`,
      `\n\n[Common Mistakes - 30 seconds]`,
      `"Watch out for these common errors..."`,
      `[Examples of what not to do]`
    ],
    review: [
      `\n\n[Unboxing/Introduction - 45 seconds]`,
      `"Here's what we're reviewing: ${topic}"`,
      `[Product shots, clean composition]`,
      `\n\n[Features & Testing - 120 seconds]`,
      `"Let's break down the key features..."`,
      `[Detailed close-ups, in-use footage]`,
      `"After testing for [time period], here's what I found..."`,
      `[Honest assessment, pros and cons]`,
      `\n\n[Verdict - 75 seconds]`,
      `"So, is it worth it? Here's my final take..."`,
      `[Direct to camera, thoughtful conclusion]`
    ],
    storytelling: [
      `\n\n[Hook the Story - 30 seconds]`,
      `"This is a story about ${topic}, and it changed everything..."`,
      `[Atmospheric visuals, mood setting]`,
      `\n\n[Build the Narrative - 150 seconds]`,
      `"It started when..."`,
      `[Cinematic shots, emotional music]`,
      `"But then, something unexpected happened..."`,
      `[Plot twist, tension building]`,
      `"And that's when I realized..."`,
      `[Character development, key insights]`,
      `\n\n[Resolution & Meaning - 60 seconds]`,
      `"The lesson here is..."`,
      `[Reflective moments, conclusion]`
    ]
  };

  const cta = {
    energetic: `\n\n[Call to Action - 25 seconds]\n"If this was valuable, SMASH that like button! Subscribe for more content on [your niche]. Drop a comment telling me what you want to see next!"`,
    calm: `\n\n[Call to Action - 25 seconds]\n"If you found this helpful, I'd appreciate a like and subscribe. Let me know your thoughts in the comments below."`,
    humorous: `\n\n[Call to Action - 25 seconds]\n"Okay, you made it this far! That deserves a like, right? Maybe a subscribe? Come on, don't leave me hanging! Comment your wildest thoughts below!"`,
    inspirational: `\n\n[Call to Action - 25 seconds]\n"If this inspired you, share it with someone who needs to hear it. Subscribe to join this journey, and let me know how you'll apply this in your life."`,
    casual: `\n\n[Call to Action - 25 seconds]\n"Hey, if you liked this, give it a thumbs up! Subscribe if you want more of this stuff. And yeah, comment below—I actually read them!"`
  };

  const outro = `\n\n[Outro - 25 seconds]\n"Thanks for watching! Check out this video next [point to screen]. I'll see you in the next one. Peace!"\n[End screen with subscribe button and video recommendations]\n\n---\nTotal Runtime: 5-6 minutes\nWord Count: ~800-900 words (speaking pace: 150 words/minute)`;

  const selectedHook = hooks[tone as keyof typeof hooks] || hooks.energetic;
  const selectedCTA = cta[tone as keyof typeof cta] || cta.energetic;
  const mainContent = mainContentTemplates[style as keyof typeof mainContentTemplates] || mainContentTemplates.educational;

  return `YOUTUBE VIDEO SCRIPT: ${topic}\nStyle: ${style} | Tone: ${tone}\n\n===== HOOK (15-20 seconds) =====\n${selectedHook}\n\n===== INTRO (25 seconds) =====\n[Branded intro animation - 3 seconds]\n"Hey everyone, welcome back to the channel! Today's video is all about ${topic}."\n[Quick preview montage of what's coming - 5 seconds]\n"We're going to cover everything you need to know, so stick around until the end!"${mainContent.join('\n')}${selectedCTA}${outro}`;
}

function generateEditingGuide(style: string, tone: string): string {
  return `PROFESSIONAL EDITING GUIDE FOR ${style.toUpperCase()} VIDEO

===== PRE-PRODUCTION CHECKLIST =====
□ Record in 1080p or 4K (24fps or 60fps)
□ Use good lighting (3-point lighting setup)
□ Record clean audio (lapel mic or shotgun mic)
□ Shoot extra B-roll footage (at least 2x what you think you need)
□ Capture different angles for variety

===== EDITING TIMELINE (5-6 minutes) =====

00:00 - 00:20 | HOOK SECTION
✂️ Edit Style: Fast cuts (every 2-3 seconds)
🎨 Effects: Quick zoom-ins, punch cuts
🎵 Music: High energy, 80-90% volume
📝 Text: Large, bold text overlay with hook statement
💡 Tip: Use sound effects (whoosh, pop) on transitions

00:20 - 00:45 | INTRO SECTION
✂️ Edit Style: Smooth, branded intro animation
🎨 Effects: Lower thirds with your name/channel
🎵 Music: Intro jingle, then background music at 30% volume
📝 Text: Title card, subscribe reminder
💡 Tip: Show brief preview clips of what's coming

00:45 - 04:30 | MAIN CONTENT
✂️ Edit Style: Varies by section (see below)
🎨 Effects: Pattern interrupts every 30-45 seconds
🎵 Music: Consistent background track, 20-30% volume
📝 Text: Key points as text overlays
💡 Tip: Use these pattern interrupts:
   - Jump cuts to remove pauses
   - Quick zoom transitions
   - B-roll overlays (50% opacity showing process)
   - Graphics/animations for statistics
   - Camera angle changes
   - Screen recordings with cursor highlights

SECTION BREAKDOWN:
• Every 60 seconds: Change camera angle or insert B-roll
• Every 30 seconds: Add visual element (text, graphic, or zoom)
• Every 15 seconds: Jump cut to maintain pace
• Use J-cuts and L-cuts for smooth audio transitions

04:30 - 04:55 | CALL TO ACTION
✂️ Edit Style: Direct to camera, minimal cuts
🎨 Effects: Animated subscribe button, bell icon
🎵 Music: Slight increase in volume (40%)
📝 Text: "LIKE | SUBSCRIBE | COMMENT" graphics
💡 Tip: Add clickable elements (cards, end screens)

04:55 - 05:20 | OUTRO
✂️ Edit Style: Montage of best moments
🎨 Effects: Outro animation, social media handles
🎵 Music: Outro track or fade out
📝 Text: "Thanks for watching! See you next time!"
💡 Tip: Add end screen with video recommendations

===== COLOR GRADING =====
${tone === 'energetic' ? '• Boost saturation by 10-15%\n• Increase contrast\n• Vibrant, punchy look' : ''}
${tone === 'calm' ? '• Soft, muted colors\n• Gentle contrast\n• Warm color temperature' : ''}
${tone === 'humorous' ? '• Bright, playful colors\n• High saturation\n• Fun, vibrant aesthetic' : ''}
${tone === 'inspirational' ? '• Cinematic color grade\n• Slight vignette\n• Golden hour tones' : ''}
${tone === 'casual' ? '• Natural colors\n• Minimal grading\n• Authentic look' : ''}

===== AUDIO MIXING =====
□ Dialogue: -12dB to -6dB (clear and prominent)
□ Music: -30dB to -20dB (background, not competing)
□ Sound Effects: -18dB to -12dB (noticeable but not jarring)
□ Apply noise reduction to dialogue track
□ Add subtle compression for consistent volume
□ Use EQ to remove low-end rumble (high-pass filter at 80Hz)

===== ADVANCED EDITING TECHNIQUES =====
1. JUMP CUTS: Remove all pauses, "ums," and mistakes
2. MATCH CUTS: Transition between scenes with similar composition
3. ZOOM PUNCHES: 5-10% zoom on key words for emphasis
4. B-ROLL OVERLAYS: Layer footage over talking head (60-70% opacity)
5. SPEED RAMPS: Slow-mo for important moments, speed up for transitions
6. ANIMATED CAPTIONS: Full subtitles for accessibility and engagement
7. GRAPHICS PACK: Lower thirds, call-outs, progress bars
8. TRANSITIONS: Use cuts mostly, occasional creative transitions

===== RETENTION HOOKS (Algorithm Boost) =====
• First 30 seconds: Must be captivating (most critical)
• Pattern interrupts every 30-45 seconds
• Visual variety: Change something on screen constantly
• Tease what's coming: "But wait until you see what happens next..."
• Loop structures: Reference back to the hook

===== THUMBNAIL & TITLE TIPS =====
Thumbnail:
- High contrast, bright colors
- Your face with exaggerated expression
- 3-5 words MAX in large text
- Clear subject in focus

Title:
- Front-load keywords
- Create curiosity gap
- Use numbers if applicable
- Keep under 60 characters

===== EXPORT SETTINGS =====
Format: MP4 (H.264)
Resolution: 1920x1080 (1080p) or 3840x2160 (4K)
Frame Rate: Match source (24fps or 60fps)
Bitrate: 15-20 Mbps for 1080p, 35-45 Mbps for 4K
Audio: AAC, 320kbps, 48kHz

===== FINAL CHECKLIST =====
□ Watch entire video for mistakes
□ Check audio levels throughout
□ Verify all graphics/text are visible
□ Add YouTube end screens (last 20 seconds)
□ Add cards at strategic points
□ Upload custom thumbnail
□ Write engaging description with timestamps
□ Add relevant tags (10-15 tags)
□ Set to "Not Made for Kids" if applicable
□ Create playlist and add video
□ Schedule or publish

===== PRO TIPS FOR VIRAL POTENTIAL =====
✓ First frame should be visually striking
✓ Include pattern interrupt in first 3 seconds
✓ Never have more than 3 seconds of static footage
✓ Add captions/subtitles for accessibility
✓ Use trending sounds/music (royalty-free)
✓ Create open loop at start, close at end
✓ End with strong CTA and next video tease

REMEMBER: Good editing is invisible. The viewer should be engaged with content, not distracted by effects!`;
}
