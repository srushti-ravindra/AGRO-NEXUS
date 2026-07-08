# How to Verify Web Scraping is Working 🔍

## 📍 Where is Scraping Data Stored?

### **Answer: NOWHERE (In-Memory Only)**

```
┌─────────────┐
│ API Request │
└──────┬──────┘
       │
       ▼
┌─────────────────────────┐
│ scrapeGovernmentSchemes │ ← Fetches from websites
└──────┬──────────────────┘
       │
       ▼
┌────────────────┐
│ Parse HTML ($) │ ← Extracts data with cheerio
└──────┬─────────┘
       │
       ▼
┌─────────────────┐
│ Return schemes  │ ← Sends to frontend
└──────┬──────────┘
       │
       ▼
┌────────────────────┐
│ Data DISCARDED ❌  │ ← NOT saved to DB/files
└────────────────────┘
```

### Why No Database?

- ✅ Always fresh data
- ✅ Simpler implementation
- ✅ No cache expiration needed
- ✅ Government schemes rarely change

**Each API call = Fresh scraping attempt**

---

## 🧪 3 Ways to Verify Scraping is Working

### Method 1: Backend Console Logs (Easiest)

**What to Look For:**

When you make an API request, your backend terminal will show:

```bash
🔍 Scraping government schemes...
✅ Successfully scraped PM-KISAN with live data
✅ Successfully scraped PMFBY with live data
✅ Successfully scraped e-NAM with live data
✅ Successfully scraped Soil Health Card with live data
✅ Successfully scraped 4 live schemes from web
⚠️  0 schemes using fallback data (scraping failed)

📊 SCRAPED DATA PREVIEW:
   1. PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)
      Description: Direct income support of ₹6000 per year to all landholding farmer fa...
      Scraped at: 2025-12-04T12:45:30.123Z
   2. PMFBY (Pradhan Mantri Fasal Bima Yojana)
      Description: Crop insurance scheme providing financial support in case of crop fai...
      Scraped at: 2025-12-04T12:45:31.456Z

✅ Total 16 schemes available
```

**If Scraping Fails:**

```bash
❌ Failed to scrape PM-KISAN: timeout of 10000ms exceeded
❌ Failed to scrape PMFBY: getaddrinfo ENOTFOUND pmfby.gov.in
⚠️  4 schemes using fallback data (scraping failed)
```

---

### Method 2: New Debug Endpoint (Best for Testing)

**Test the Scraping Status:**

```http
GET http://localhost:3000/api/farmer/scraping-status
```

**No authentication required!** This is a public debug endpoint.

**Example Response:**

```json
{
  "success": true,
  "timestamp": "2025-12-04T12:45:30.123Z",
  "summary": {
    "total_schemes": 16,
    "successfully_scraped": 4,
    "using_fallback": 12,
    "scraping_success_rate": "25%"
  },
  "scraped_data": [
    {
      "scheme_name": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      "scraped_at": "2025-12-04T12:45:30.123Z",
      "description_preview": "Direct income support of ₹6000 per year to all landholding farmer families across the country...",
      "source": "https://pmkisan.gov.in/"
    },
    {
      "scheme_name": "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
      "scraped_at": "2025-12-04T12:45:31.456Z",
      "description_preview": "Crop insurance scheme providing financial support in case of crop failure due to natural cal...",
      "source": "https://pmfby.gov.in/"
    }
  ],
  "fallback_data": [
    {
      "scheme_name": "Soil Health Card Scheme",
      "reason": "Scraping failed or timeout"
    },
    {
      "scheme_name": "Pradhan Mantri Krishi Sinchai Yojana (PMKSY)",
      "reason": "Scraping failed or timeout"
    }
  ],
  "recommendations": [
    "Check backend console logs for detailed scraping errors",
    "Verify internet connectivity to government websites",
    "Some sites may use JavaScript rendering (need Puppeteer)",
    "Government sites may have anti-bot protection"
  ]
}
```

---

### Method 3: Check API Response Fields

**When you call the recommendation endpoint:**

```http
POST http://localhost:3000/api/farmer/get-scheme-recommendations
Authorization: Bearer <your-token>

Body:
{
  "cropType": "Rice",
  "area": 2.5,
  "state": "Punjab"
}
```

**Look for these indicators in each scheme:**

```json
{
  "success": true,
  "matching_schemes": [
    {
      "scheme_name": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      "description": "Direct income support...", // ← Real extracted text
      "scraped": true, // ← TRUE = Live data, FALSE = Fallback
      "scraped_at": "2025-12-04T12:45:30.123Z" // ← Timestamp when scraped
    }
  ]
}
```

**Key Indicators:**

| Field               | Value | Meaning                          |
| ------------------- | ----- | -------------------------------- |
| `scraped: true`     | ✅    | Real data extracted from website |
| `scraped: false`    | ❌    | Using fallback hardcoded data    |
| `scraped_at` exists | ✅    | Fresh data with timestamp        |
| No `scraped_at`     | ❌    | Old hardcoded data               |

---

## 🚀 Quick Test Commands

### Test 1: Check Scraping Status (No Auth)

```bash
curl http://localhost:3000/api/farmer/scraping-status
```

### Test 2: Get All Schemes (With Auth)

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
     http://localhost:3000/api/farmer/all-schemes
```

### Test 3: Get Recommendations (With Auth)

```bash
curl -X POST http://localhost:3000/api/farmer/get-scheme-recommendations \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -d '{"cropType":"Rice","area":2.5,"state":"Punjab"}'
```

---

## 📊 Understanding Success Rates

### Expected Results:

| Scraper     | Success Rate | Why?                            |
| ----------- | ------------ | ------------------------------- |
| PM-KISAN    | 60-80%       | ✅ Has meta description tags    |
| PMFBY       | 60-80%       | ✅ Has meta description tags    |
| e-NAM       | 40-60%       | ⚠️ May use JavaScript rendering |
| Soil Health | 40-60%       | ⚠️ May use JavaScript rendering |

### Why Not 100%?

1. **JavaScript-Rendered Content** - Cheerio can't execute JS
2. **Network Timeouts** - 10 second limit
3. **Site Structure Changes** - HTML updates break selectors
4. **Anti-Bot Protection** - Some sites block scrapers
5. **Server Downtime** - Government sites may be temporarily down

---

## 🔍 Detailed Scraping Flow

### What Happens During Scraping:

```javascript
1. axios.get("https://pmkisan.gov.in/")
   ↓ [Fetches HTML - 2-5 seconds]

2. cheerio.load(response.data)
   ↓ [Parses HTML into $ object]

3. $('meta[name="description"]').attr("content")
   ↓ [Try selector 1: Meta tag]

4. $(".about-scheme").first().text().trim()
   ↓ [Try selector 2: About section]

5. $("p").filter(...).first().text().trim()
   ↓ [Try selector 3: Paragraph with keywords]

6. description.substring(0, 300).trim()
   ↓ [Clean and limit text]

7. Return { scraped: true, scraped_at: "..." }
   ↓ [Success!]

8. If ANY step fails → Return fallback data
   ↓ [Graceful degradation]
```

---

## 🐛 Troubleshooting

### Issue: All schemes show `"scraped": false`

**Possible Causes:**

1. ❌ No internet connection
2. ❌ Firewall blocking requests
3. ❌ Government sites are down
4. ❌ Timeout too short (10s)

**Solution:**

- Check backend console for error messages
- Test URL manually in browser: `https://pmkisan.gov.in/`
- Increase timeout in code (currently 10000ms)

### Issue: Only some schemes scraped successfully

**This is NORMAL!** Different sites have different:

- HTML structures
- Anti-bot protection
- JavaScript dependencies
- Server response times

**Expected behavior:** 40-80% success rate with fallback for rest

### Issue: Can't see console logs

**Make sure backend server is running:**

```bash
cd agrovision-backend
npm run dev
```

Watch the terminal for logs.

---

## 📝 Data Flow Summary

```
┌──────────────┐
│ Frontend     │ (User clicks "Find Schemes")
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ POST /api... │ (API request)
└──────┬───────┘
       │
       ▼
┌──────────────────────────┐
│ Controller               │
│ - Validates input        │
│ - Calls service          │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Service (THIS RUNS NOW)  │
│ - scrapePMKisan()       │ ← axios + cheerio
│ - scrapePMFBY()         │ ← axios + cheerio
│ - scrapeENAM()          │ ← axios + cheerio
│ - scrapeSoilHealthCard()│ ← axios + cheerio
│ - getHardcodedSchemes() │ ← fallback
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Matching Algorithm       │
│ - Score schemes          │
│ - Filter by profile      │
│ - Sort by priority       │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Response JSON            │
│ - matching_schemes[]     │
│ - total_matches          │
│ - farmer_profile_summary │
└──────┬───────────────────┘
       │
       ▼
┌──────────────┐
│ Frontend     │ (Displays results)
└──────────────┘

DATA DISCARDED ❌ (No DB save)
```

---

## ✅ Success Indicators Checklist

- [ ] Backend console shows "✅ Successfully scraped X schemes from web"
- [ ] `/scraping-status` endpoint shows `successfully_scraped > 0`
- [ ] Response has `"scraped": true` for some schemes
- [ ] Response has `"scraped_at"` timestamps
- [ ] Description text differs from hardcoded fallback
- [ ] Console shows "📊 SCRAPED DATA PREVIEW" section

---

## 🎯 Quick Answer to Your Question

### Where is scraping data stored?

**NOWHERE - It's ephemeral (in-memory only)**

### How to ensure it's scraping?

1. **Check backend console logs** (easiest)
2. **Call `/api/farmer/scraping-status`** (most detailed)
3. **Look for `scraped: true` and `scraped_at` fields** in responses

### Why no database?

- Always fresh data
- Simpler code
- Government schemes don't change frequently
- If website is down, fallback works instantly

---

**Test Now:** Visit `http://localhost:3000/api/farmer/scraping-status` in your browser!
