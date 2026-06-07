import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';

export const maxDuration = 60;

// SnapAppraise API Integration
async function valuateWithSnapAppraise(imagePath: string): Promise<{ source: string; value: number } | null> {
  try {
    const apiKey = process.env.SNAPAPPRAISE_API_KEY;
    if (!apiKey) {
      console.log('SnapAppraise API key not configured');
      return null;
    }

    const fileBuffer = fs.readFileSync(imagePath);
    const formData = new FormData();
    formData.append('image', fileBuffer, path.basename(imagePath));

    const response = await axios.post(
      'https://api.snapappraise.com/valuate',
      formData,
      {
        headers: {
          ...formData.getHeaders(),
          'Authorization': `Bearer ${apiKey}`,
        },
        timeout: 30000,
      }
    );

    const estimate = response.data?.estimate || response.data?.value;
    if (estimate) {
      return { source: 'SnapAppraise', value: Number(estimate) };
    }
    return null;
  } catch (error) {
    console.error('SnapAppraise error:', error);
    return null;
  }
}

// WhatItIs.AI API Integration
async function valuateWithWhatItIs(imagePath: string): Promise<{ source: string; value: number } | null> {
  try {
    const apiKey = process.env.WHATITIS_API_KEY;
    if (!apiKey) {
      console.log('WhatItIs.AI API key not configured');
      return null;
    }

    const fileBuffer = fs.readFileSync(imagePath);
    const formData = new FormData();
    formData.append('image', fileBuffer, path.basename(imagePath));

    const response = await axios.post(
      'https://api.whatitis.ai/valuate',
      formData,
      {
        headers: {
          ...formData.getHeaders(),
          'X-API-Key': apiKey,
        },
        timeout: 30000,
      }
    );

    const estimate = response.data?.valuation?.estimate || response.data?.value;
    if (estimate) {
      return { source: 'WhatItIs.AI', value: Number(estimate) };
    }
    return null;
  } catch (error) {
    console.error('WhatItIs.AI error:', error);
    return null;
  }
}

// eBay Comps Lookup using eBay API
async function estimateFromEBayComps(itemName: string): Promise<{ source: string; value: number } | null> {
  try {
    const ebayToken = process.env.EBAY_AUTH_TOKEN;
    if (!ebayToken) {
      console.log('eBay auth token not configured');
      return null;
    }

    // Search for similar sold items on eBay
    const response = await axios.get(
      'https://api.ebay.com/buy/browse/v1/item_summary/search',
      {
        params: {
          q: itemName,
          filter: 'buyingOptions:{AUCTION}',
          sort: '-endDate',
          limit: 10,
        },
        headers: {
          'Authorization': `Bearer ${ebayToken}`,
          'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US',
        },
        timeout: 30000,
      }
    );

    const items = response.data?.itemSummaries || [];
    if (items.length > 0) {
      const prices = items
        .filter((item: any) => item.itemWebUrl && item.price?.value)
        .map((item: any) => parseFloat(item.price.value));

      if (prices.length > 0) {
        const average = prices.reduce((a: number, b: number) => a + b, 0) / prices.length;
        return { source: 'eBay Comps', value: average };
      }
    }
    return null;
  } catch (error) {
    console.error('eBay comps error:', error);
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('photos') as File[];

    if (!files.length) {
      return NextResponse.json(
        { error: 'Missing photos' },
        { status: 400 }
      );
    }

    // Save uploaded files temporarily
    const tempDir = path.join(process.cwd(), 'public', 'temp');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const imagePaths: string[] = [];
    for (const file of files) {
      const buffer = await file.arrayBuffer();
      const tempPath = path.join(tempDir, `${Date.now()}-${file.name}`);
      fs.writeFileSync(tempPath, Buffer.from(buffer));
      imagePaths.push(tempPath);
    }

    // Extract item information from the first image using Claude vision
    let extractedItem = { primary_type: 'Unknown Item', estimated_age: '', materials: '', condition: '' };
    try {
      const imageBuffer = fs.readFileSync(imagePaths[0]);
      const base64Image = imageBuffer.toString('base64');

      const extractionResponse = await axios.post(
        'https://api.anthropic.com/v1/messages',
        {
          model: 'claude-opus-4-1-20250805',
          max_tokens: 512,
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'image',
                  source: {
                    type: 'base64',
                    media_type: 'image/jpeg',
                    data: base64Image,
                  },
                },
                {
                  type: 'text',
                  text: `Analyze this item and extract information with confidence levels. Return JSON:
{
  "primary_type": "specific item name with confidence %",
  "estimated_age": "era with confidence % or null if <70%",
  "materials": "materials with confidence % or null if <70%",
  "condition": "grade (Mint/Excellent/Good/Fair/Poor) with confidence % or null if <70%"
}
Include confidence % even for lower confidence fields. ONLY return the JSON, no other text.`,
                },
              ],
            },
          ],
        },
        {
          headers: {
            'x-api-key': process.env.ANTHROPIC_API_KEY || '',
            'anthropic-version': '2023-06-01',
          },
        }
      );

      const jsonText = extractionResponse.data.content[0]?.text || '{}';
      const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        extractedItem = JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Claude extraction error:', error);
    }

    // Use extracted item name for eBay comps lookup
    const itemNameForComps = extractedItem.primary_type || 'item';

    // Call valuation services in parallel
    const [snapAppraiseResult, whatItIsResult, ebayCompsResult] = await Promise.all([
      valuateWithSnapAppraise(imagePaths[0]),
      valuateWithWhatItIs(imagePaths[0]),
      estimateFromEBayComps(itemNameForComps),
    ]);

    // Aggregate results
    const sources = [snapAppraiseResult, whatItIsResult, ebayCompsResult].filter(Boolean) as Array<{
      source: string;
      value: number;
    }>;

    const validValues = sources.map((s) => s.value).filter(Boolean);
    const averageEstimate = validValues.length > 0
      ? validValues.reduce((a: number, b: number) => a + b, 0) / validValues.length
      : 0;

    // Cleanup temp files
    imagePaths.forEach((p) => {
      try {
        fs.unlinkSync(p);
      } catch (e) {
        /* ignore */
      }
    });

    return NextResponse.json({
      itemName: extractedItem.primary_type || 'Unknown Item',
      extracted: extractedItem,
      averageEstimate,
      sources,
      photoCount: files.length,
    });
  } catch (error) {
    console.error('Valuation error:', error);
    return NextResponse.json(
      { error: 'Failed to process valuations' },
      { status: 500 }
    );
  }
}
