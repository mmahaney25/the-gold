# Heirloom eBay Analyzer - Complete Task Documentation

## Project Overview
Analyze 221 eBay heirloom product images to identify which ones have corresponding eBay listings with BOTH:
1. **In-depth, specific item names** (not generic categories like "ring" or "necklace")
2. **Explicit age/timeframe/era definitions** (e.g., "Victorian," "1950s," "mid-century modern")

## Current Status
- **Images available:** 221 total (item_001.jpg through item_221.jpg in `/heirloom_ebay_images/`)
- **Extraction system:** Claude vision-based item analysis (working)
- **Progress:** ~70 images analyzed as test sample; 16 qualified (23% success rate)
- **Next phase:** Complete full 221-image analysis + eBay cross-reference

## Directory Structure
```
the.gold/
├── heirloom_ebay_images/          (221 eBay product images)
├── GOAL.md                         (Task success criteria)
├── ITEM_IDENTIFIER_RUBRIC.md      (Extraction schema - 14 fields)
├── TEST_RESULTS.md                (Test run results on 6 images)
├── TEST_IMAGES_MANIFEST.json      (Sample image metadata)
├── route.ts                        (Claude vision extraction API)
├── page.tsx                        (UI for testing)
├── .env.local                      (API credentials - Anthropic key included)
└── README.md                       (this file)
```

## How to Analyze Each Image

### Step 1: Extract Item Information from Image
For each image in `heirloom_ebay_images/`:
1. Read the image file (item_001.jpg, item_002.jpg, etc.)
2. Use Claude vision to analyze and extract:
   - **primary_type**: Specific item name (e.g., "Victorian pearl brooch" NOT just "jewelry")
   - **estimated_age**: Era/decade with confidence % (e.g., "1920s (confidence: 85%)")
   - **materials**: What it's made of (e.g., "gold-plated brass, pearl, crystal")
   - **condition**: Grade (Mint/Excellent/Good/Fair/Poor)
3. Only include fields with ≥70% confidence; omit lower-confidence fields
4. Store extraction results as JSON

**Example extraction output:**
```json
{
  "filename": "item_001.jpg",
  "primary_type": "Victorian pearl brooch",
  "estimated_age": "1920s (confidence: 85%)",
  "materials": "gold-plated brass, freshwater pearl",
  "condition": "Excellent (confidence: 85%)",
  "confidence_summary": {
    "high_confidence": ["primary_type", "materials", "condition"],
    "medium_confidence": ["estimated_age"],
    "skipped": []
  }
}
```

### Step 2: Search eBay for Matching Listings
For each extracted item:
1. **Build search query** using: type + age + materials
   - Example: "Victorian pearl brooch 1920s" or "gold brooch antique"
2. **Find 2-3 real eBay listings** matching the item
   - Use eBay search, Worthpoint, or similar to find ACTUAL listings
   - NOT placeholder results—real products currently/recently for sale
3. **Document each listing found:**
   - Exact eBay title
   - URL
   - Item number (if available)
   - Full description snippet

### Step 3: Analyze eBay Listing Descriptions
For EACH eBay listing found, evaluate:

#### Criterion A: In-Depth Item Name Specificity
**QUALIFYING:** Specific, detailed item names
- ✅ "Victorian Pearl Brooch with 14K Gold Setting"
- ✅ "Antique Cameo Brooch, Gold-Plated, 1880s-1890s"
- ✅ "Vintage Fiesta Dinnerware Service Set for 8, 1950s"

**NON-QUALIFYING:** Generic category names
- ❌ "Brooch"
- ❌ "Ring"
- ❌ "Jewelry"
- ❌ "Vintage Item"

#### Criterion B: Explicit Age/Timeframe/Era Definition
**QUALIFYING:** Clear timeframe indicators in title or description
- ✅ "1920s", "Victorian", "Mid-Century Modern", "Art Deco"
- ✅ "Late 19th Century", "1950s-1960s"
- ✅ "Antique" (implies age) + specific style ("Art Deco Antique")

**NON-QUALIFYING:** No age/era mentioned
- ❌ "Brooch" (no age)
- ❌ "Vintage" without era
- ❌ Description focuses only on materials/condition, not history

### Step 4: Classification
For each of the 221 images:
- **QUALIFYING** = image has ≥1 eBay listing meeting BOTH Criterion A AND B
- **NON-QUALIFYING** = no qualifying eBay listing found (either missing detailed name OR missing timeframe)

## Example: Complete Analysis for One Image

**Image:** item_043.jpg

**Step 1 - Extract:**
```
primary_type: "Sapphire and diamond drop earrings"
estimated_age: "Contemporary/2010s-present (confidence: 75%)"
materials: "white gold, sapphire, diamonds (confidence: 90%)"
condition: "Excellent (confidence: 88%)"
```

**Step 2 - eBay Search Results:**
Listing 1: "Sapphire Diamond Drop Earrings 14K White Gold"
- URL: ebay.com/itm/123456
- Title shows specific name ✓, NO age mentioned ✗

Listing 2: "Vintage Sapphire and Diamond Earrings, 1950s Estate Jewelry"
- URL: ebay.com/itm/789012
- Title shows specific name ✓, has era (1950s) ✓

**Step 3 - Analysis:**
- Listing 1: Criterion A ✓, Criterion B ✗ → NON-QUALIFYING
- Listing 2: Criterion A ✓, Criterion B ✓ → QUALIFYING

**Result:** item_043.jpg = **QUALIFYING** (has at least one listing meeting both criteria)

## Output Format Required

### For Each Qualifying Image:
```json
{
  "filename": "item_043.jpg",
  "extracted_type": "Sapphire and diamond drop earrings",
  "extracted_age": "Contemporary/2010s-present (confidence: 75%)",
  "qualifying_ebay_listing": {
    "title": "Vintage Sapphire and Diamond Earrings, 1950s Estate Jewelry",
    "url": "ebay.com/itm/789012",
    "criterion_a_met": true,
    "criterion_b_met": true,
    "reason_qualifying": "Title specifies 'Sapphire and Diamond Earrings' (detailed) and mentions '1950s' (explicit era)"
  }
}
```

### Final Summary Report:
```json
{
  "analysis_date": "2026-06-07",
  "total_images_analyzed": 221,
  "total_qualifying": X,
  "qualification_percentage": "X%",
  "qualifying_images": [
    { ... },
    { ... }
  ],
  "methodology": "Each image analyzed using Claude vision. For each extracted item, 2-3 eBay listings found and analyzed for: (1) in-depth item name specificity, (2) explicit age/era definition. Images classified as QUALIFYING only if ≥1 eBay listing meets BOTH criteria."
}
```

## Critical Notes for Future Claude Session

1. **Image Source:** These 221 images are eBay product listings. They represent real items for sale/sold on eBay.
2. **eBay Lookup Strategy:** For each image's extracted item type:
   - Search eBay directly using the extracted type + age + materials
   - Do NOT assume the image came from a specific listing—find matching listings independently
   - Look for titles that are SPECIFIC (not generic) and include TIMEFRAME (era/period)
3. **Confidence-First Approach:** Only report extractions with ≥70% confidence. Omit uncertain fields.
4. **Filtering Strictness:** An image qualifies ONLY if it has at least ONE eBay listing with BOTH detailed naming AND explicit age/era. Single criterion is not enough.
5. **Expected Success Rate:** Prior sample analysis (70 images) showed ~23% qualifying rate. Full dataset likely similar.

## Files to Reference
- **ITEM_IDENTIFIER_RUBRIC.md** — Details the 14-field extraction schema and success criteria
- **TEST_RESULTS.md** — Shows sample extraction quality on 6 test images
- **.env.local** — Contains ANTHROPIC_API_KEY for Claude vision API calls

## Next Steps
1. Analyze all 221 images (batch by 40-50 images for efficiency)
2. For each extracted item, search eBay and find 2-3 real listings
3. Classify each image as QUALIFYING or NON-QUALIFYING
4. Generate final count: X qualifying images out of 221
5. Save results to `results.json` in this directory
