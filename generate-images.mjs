// Run: node generate-images.mjs
// Generates all Royal Pressure Washing site images via Gemini (nano banana) API
// Saves to public/images/ so Vite can serve them

import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, 'public', 'images');
if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

const API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyD716ArAWzOuy4OwWWtUKULCvRLneRxzuc';
const MODEL = 'gemini-3.1-flash-image-preview';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

const ONLY = process.argv.slice(2); // optional: only generate named files

const images = [
  // Hero background — wide cinematic
  {
    file: 'hero-bg.jpg',
    prompt:
      "Cinematic professional photograph of a Central Florida home exterior being pressure washed. Crystal clean white driveway and pristine stucco siding glowing in golden hour light, palm trees framing the edge, royal blue sky, dramatic contrast, a high-pressure water spray visible in mid-arc with light catching the droplets. Wide landscape composition, ultra high resolution, photorealistic, no text, no watermarks, no logos."
  },

  // "About" editorial image — tall portrait orientation
  {
    file: 'about.jpg',
    prompt:
      "Editorial portrait-style photograph of a professional pressure washing technician in a clean branded uniform working on a two-story suburban Florida home exterior. He holds a commercial surface cleaner wand, focused expression. Soft directional light, lush green landscaping, crisp architectural detail, shallow depth of field. Vertical 3:4 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },

  // SERVICE CARD IMAGES — six, matching Royal services
  {
    file: 'service-roof-cleaning.jpg',
    prompt:
      "Professional photograph of a residential asphalt-shingle roof during a soft-wash cleaning. Half of the roof is bright and freshly cleaned, the other half shows dark algae streaks creating a dramatic before-after contrast on a single roof. Clear blue sky, Central Florida suburban setting, palm trees in background. Photorealistic, ultra high resolution, wide composition, no text, no watermarks, no logos."
  },
  {
    file: 'service-driveway-cleaning.jpg',
    prompt:
      "Professional photograph of a large concrete driveway being pressure washed with a surface cleaner. One half is bright white spotless concrete, the other half is dark, stained, and dirty — a dramatic cleaning contrast. A beautiful Florida home in the background, sunny day, green lawn and palms. Photorealistic, ultra high resolution, wide composition, no text, no watermarks."
  },
  {
    file: 'service-patio-deck.jpg',
    prompt:
      "Professional photograph of a gorgeous backyard travertine patio and wooden deck freshly pressure washed. Spotless stone, crisp grain on the deck boards, a glowing pool in the background, outdoor furniture, sunny Florida afternoon. Photorealistic, ultra high resolution, wide composition, no text, no watermarks, no logos."
  },
  {
    file: 'service-sidewalk.jpg',
    prompt:
      "Professional photograph of a residential sidewalk and paver walkway being pressure washed in Central Florida. Half the concrete is pristine white, the other half darkened with dirt and moss, showing a dramatic split-clean contrast. Manicured lawn, trimmed hedges, sunny day. Photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'service-house-wash.jpg',
    prompt:
      "Professional photograph of a technician soft-washing the white stucco siding of a two-story Florida home with low-pressure equipment. One visible section of siding is noticeably cleaner than the untreated area, showing a clear before-after contrast. Bright sunny day, palm trees, royal-blue sky. Photorealistic, ultra high resolution, wide composition, no text, no watermarks, no logos."
  },
  {
    file: 'service-fence.jpg',
    prompt:
      "Professional photograph of a wooden privacy fence being pressure washed. One panel is freshly cleaned — bright, rich natural wood — next to weathered, grey, mossy panels, showing a striking contrast. Green Florida lawn in the foreground, sunny day. Photorealistic, ultra high resolution, no text, no watermarks."
  },

  // SERVICE DETAIL IMAGES — larger editorial
  {
    file: 'detail-house-wash.jpg',
    prompt:
      "Editorial photograph of a pristine two-story Florida home with sparkling clean white stucco siding and dark accent trim right after a soft wash. Manicured tropical landscaping, palm trees, glowing afternoon light, royal-blue sky. Photorealistic, ultra high resolution, wide cinematic composition, no text, no watermarks."
  },
  {
    file: 'detail-roof.jpg',
    prompt:
      "Editorial photograph of a residential roof after a professional soft wash treatment. Crisp, clean shingles with no black streaks or algae, detailed texture, a nearby dormer, lush green trees, bright sky. Slight aerial angle, photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'detail-driveway.jpg',
    prompt:
      "Editorial photograph of a long concrete driveway beautifully pressure washed to a bright clean finish leading up to a Florida home. Defined expansion joints, crisp edges against green grass, elegant landscaping, golden hour light. Photorealistic, ultra high resolution, wide composition, no text, no watermarks."
  },
  {
    file: 'detail-patio.jpg',
    prompt:
      "Editorial photograph of a high-end backyard patio and pool deck, spotless travertine pavers gleaming, turquoise pool water, outdoor lounge furniture, palm trees, sunset light. Photorealistic, ultra high resolution, wide cinematic composition, no text, no watermarks."
  },
  {
    file: 'detail-commercial.jpg',
    prompt:
      "Editorial photograph of a small commercial storefront or office building in Central Florida being pressure washed — clean facade, clean parking lot curb, bright glass windows, a technician with a commercial wand in frame. Morning light, photorealistic, ultra high resolution, wide composition, no text, no watermarks, no visible brand logos on the building."
  },

  // BEFORE / AFTER PAIRS for the gallery
  {
    file: 'ba-driveway-before.jpg',
    prompt:
      "Professional photograph of a residential concrete driveway, very dirty — dark gray with algae, mildew streaks, tire marks and oil stains — no cleaning yet. Sunny Florida day. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks, no logos."
  },
  {
    file: 'ba-driveway-after.jpg',
    prompt:
      "Professional photograph of the exact same residential concrete driveway, now completely clean — bright fresh light gray, uniform color, no stains, crisp edges against the green lawn. Matching angle, framing, and lighting as a before photo. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'ba-house-before.jpg',
    prompt:
      "Professional photograph of a Florida single-story home with dirty, mildew-streaked stucco siding and a roof covered in black algae streaks. Green lawn, palm trees, sunny day. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'ba-house-after.jpg',
    prompt:
      "Professional photograph of the exact same Florida single-story home after a full exterior soft wash — bright clean white stucco, no streaks, fresh-looking roof, same palm trees and landscaping. Matching angle, framing, and lighting as its before photo. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'ba-roof-before.jpg',
    prompt:
      "Professional photograph of a residential asphalt shingle roof covered in black algae streaks running down the slope. Suburban Florida home angle, bright sky. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks, no logos."
  },
  {
    file: 'ba-roof-after.jpg',
    prompt:
      "Professional photograph of the same residential asphalt shingle roof after a professional soft wash — uniform clean dark charcoal shingles, no streaks, crisp lines. Matching angle, framing, and lighting as a before photo. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'ba-patio-before.jpg',
    prompt:
      "Professional photograph of a backyard travertine patio covered in green algae, black mildew, and dirt buildup between the stones. Outdoor furniture visible. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'ba-patio-after.jpg',
    prompt:
      "Professional photograph of the same backyard travertine patio, now completely cleaned — warm bright stone, crisp joint lines, no staining. Matching angle, framing, and lighting. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'ba-fence-before.jpg',
    prompt:
      "Professional photograph of a weathered wooden privacy fence, grey, mossy, mildew-stained. Green lawn in foreground, sunny Florida day. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },
  {
    file: 'ba-fence-after.jpg',
    prompt:
      "Professional photograph of the same wooden privacy fence, now freshly pressure washed — rich warm natural wood grain, uniform color, no moss, no staining. Matching angle, framing, and lighting. Square 1:1 composition, photorealistic, ultra high resolution, no text, no watermarks."
  },
];

async function generateImage({ file, prompt }) {
  const outPath = join(OUT_DIR, file);
  if (existsSync(outPath)) {
    console.log(`  • skip (exists) ${file}`);
    return true;
  }
  process.stdout.write(`  ⟳ ${file} ... `);

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['IMAGE', 'TEXT'],
        imageConfig: { imageSize: '1K' },
      },
    }),
  });

  let data;
  try {
    data = await res.json();
  } catch (e) {
    console.log(`✗ parse error`);
    return false;
  }

  if (!res.ok) {
    console.log(`✗ ${res.status} ${data?.error?.message || ''}`);
    return false;
  }

  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const imgPart = parts.find((p) => p.inlineData);
  if (!imgPart) {
    const textPart = parts.find((p) => p.text);
    console.log(`✗ no image${textPart ? ` — ${textPart.text.slice(0, 80)}` : ''}`);
    return false;
  }

  const buf = Buffer.from(imgPart.inlineData.data, 'base64');
  writeFileSync(outPath, buf);
  console.log(`✓ ${Math.round(buf.length / 1024)} KB`);
  return true;
}

const targets = ONLY.length ? images.filter((i) => ONLY.includes(i.file)) : images;

console.log(`=== Royal Pressure Washing — generating ${targets.length} images via ${MODEL} ===\n`);

let ok = 0;
let fail = 0;
for (const img of targets) {
  const success = await generateImage(img);
  if (success) ok++; else fail++;
  await new Promise((r) => setTimeout(r, 2200));
}

console.log(`\n=== Done — ${ok} generated, ${fail} failed ===`);
