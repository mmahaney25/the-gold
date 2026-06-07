# Item Identifier Evaluation Rubric

## Extraction Success Criteria

### Tier 1: Core Fields (MUST extract)
- **Item Name/Type**: Specific enough to search eBay (e.g., "Victorian pearl brooch" not just "jewelry")
- **Estimated Age**: Within ±20 years of actual/stated age
- **Materials**: Correct primary material(s)
- **Condition Grade**: Matches actual condition (Mint/Excellent/Good/Fair/Poor)

### Tier 2: Confidence Threshold
Only include additional fields if **confidence ≥ 90%** in the extraction. Fields include:
- Style/Period
- Maker/Brand
- Dimensions
- Notable Features
- Authenticity Marks
- Rarity Assessment

All other fields optional if confidence lower.

---

## Verification Success Criteria

### Match Quality Score
For each extracted item, sub-agent must find ≥1 similar eBay listing where:

| Field | Match Required | Tolerance |
|-------|---|---|
| Item Type | Exact | "Ring" = "ring"; "brooch" ≠ "pin" |
| Age/Era | Match | ±20 years acceptable |
| Materials | Match | "Sterling silver" ≈ "925 silver" |
| Condition | Match | Grade must align (±1 grade acceptable) |
| Maker (if extracted) | Match or similar style | "Unknown maker" acceptable |

### Scoring per Item
- **✅ Verified**: 4/4 core fields match eBay listing
- **⚠️ Partial**: 3/4 core fields match
- **❌ Failed**: <3/4 fields match

### Overall Success (10 items)
- **Goal**: ≥8/10 items Verified (80%+)
- **Accept**: ≥6/10 items Verified (60%+)
- **Retry**: <6/10 items Verified

---

## Test Data: 10 Diverse Items (Stock Photos)

Will include across these categories:
1. **Jewelry** (2): Ring, brooch/necklace
2. **Furniture** (2): Chair, dresser/table
3. **Ceramics** (1): Vase or plate
4. **Art/Glass** (1): Painting or decorative glass
5. **Collectibles** (2): Figurine, clock or watch
6. **Textiles** (1): Rug or vintage textile
7. **Miscellaneous** (1): Another item type

Each with varying difficulty:
- Obvious items (clear age, materials)
- Items with maker's marks visible
- Items with ambiguous age/condition

---

## Extraction Output Format (JSON)

```json
{
  "item_id": "test_001",
  "primary_type": "Victorian pearl brooch",
  "estimated_age": "1880s (confidence: 85%)",
  "materials": "Gold-plated brass with freshwater pearls (confidence: 88%)",
  "condition": "Good (confidence: 82%)",
  "style_period": "Victorian (confidence: 90%)",
  "dimensions": "2 inches wide (confidence: 75%)",
  "notable_features": "Hand-painted enamel work on petals (confidence: 78%)",
  "authenticity_marks": "None visible (confidence: 92%)",
  "detailed_description": "...",
  "extraction_summary": {
    "high_confidence_fields": ["primary_type", "materials", "condition"],
    "medium_confidence_fields": ["estimated_age", "style_period"],
    "low_confidence_fields": ["dimensions"],
    "skipped_fields": ["maker_brand", "rarity_assessment"]
  }
}
```

---

## Verification Output Format

```json
{
  "item_id": "test_001",
  "verification_result": "VERIFIED",
  "ebay_match_found": "Victorian pearl brooch (Item #123456789)",
  "ebay_url": "https://...",
  "field_matches": {
    "primary_type": "✅ Match (brooch = brooch)",
    "estimated_age": "✅ Match (1880s per listing)",
    "materials": "⚠️ Partial (pearls match, gold-plated uncertain)",
    "condition": "✅ Match (Good)"
  },
  "verification_confidence": "85%",
  "notes": "Found 3 similar Victorian brooches; age and materials align well"
}
```

---

## Phase Gates

- ✅ **Phase 1**: Rubric defined (you are here)
- ⏳ **Phase 2**: 10 test images sourced
- ⏳ **Phase 3**: Extraction pipeline built & tested
- ⏳ **Phase 4**: Verification loop built & tested
- ⏳ **Phase 5**: Run full 10-item test suite & report results
