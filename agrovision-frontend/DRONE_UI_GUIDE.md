# 🎨 Drone Analysis UI - Visual Guide

## 🖼️ Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│  NAVBAR: AgroVision | Home | Disease | Drone Analysis | ... │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   🛸 Drone Field Analysis                    │
│     Upload drone imagery for AI-powered field analysis      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      UPLOAD CARD                            │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              🛸                                        │ │
│  │    Click to upload or drag and drop                  │ │
│  │        PNG or JPG (MAX. 15MB)                        │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                              │
│  [IMAGE PREVIEW - if uploaded]                              │
│                                                              │
│  ┌─────────────────┬─────────────────┐                     │
│  │ Latitude        │ Longitude       │                     │
│  │ [12.9716]       │ [77.5946]       │                     │
│  ├─────────────────┼─────────────────┤                     │
│  │ Crop Type       │ Field Area (ha) │                     │
│  │ [Wheat ▼]       │ [2.5]           │                     │
│  └─────────────────┴─────────────────┘                     │
│                                                              │
│  ┌───────────────────────────────────────────────────────┐ │
│  │           🚀 Analyze Field                            │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                              │
│  ⏱️ This may take 10-30 seconds                            │
│  AI is segmenting your field using SAM model...            │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Results Display

```
┌─────────────────────────────────────────────────────────────┐
│  📊 Analysis Results              [🔄 Analyze Another Field]│
│  ────────────────────────────────────────────────────────── │
│  Crop: Wheat  |  Area: 2.5 ha  |  Location: 12.97, 77.59   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  🎨 Segmented Image                    [Show Original]      │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                                                        │ │
│  │           [SEGMENTED DRONE IMAGE]                     │ │
│  │                                                        │ │
│  └───────────────────────────────────────────────────────┘ │
│  Detected 142 segments using SAM model                      │
└─────────────────────────────────────────────────────────────┘

┌──────────┬──────────┬──────────┬──────────┬──────────┬──────────┐
│   🌱     │   🌾     │   🍂     │   🏜️    │   💧     │   🔲     │
│ Healthy  │  Mature  │   Dry    │   Soil   │  Water   │  Other   │
│  45.2%   │  28.3%   │  12.1%   │   8.4%   │   4.5%   │   1.5%   │
│  GREEN   │  YELLOW  │  ORANGE  │  BROWN   │   BLUE   │   GRAY   │
└──────────┴──────────┴──────────┴──────────┴──────────┴──────────┘

┌─────────────────────────────────────────────────────────────┐
│                  🤖 AI Analysis Report                       │
│  ────────────────────────────────────────────────────────── │
│                                                              │
│  ╔════════════════════════════════════════════════════════╗ │
│  ║   Overall Crop Health Score                            ║ │
│  ║                                                         ║ │
│  ║              78/100                                     ║ │
│  ║   ████████████████████░░░░░░░░░░                       ║ │
│  ╚════════════════════════════════════════════════════════╝ │
│                                                              │
│  📋 Overview                                            [▼] │
│  ┌────────────────────────────────────────────────────────┐│
│  │ Your field shows good overall health with 73.5%       ││
│  │ healthy and mature crops. Some areas require...       ││
│  └────────────────────────────────────────────────────────┘│
│                                                              │
│  🌱 Crop Health Analysis                                [▼] │
│  🌾 Harvest Readiness                                   [▶] │
│  💧 Water Management                                    [▶] │
│  🏜️ Soil Health                                         [▶] │
│                                                              │
│  ⚠️ Stress Indicators                                   [▶] │
│  ┌────────────────────────────────────────────────────────┐│
│  │ ⚠️ Drought stress in 12.1% of field                  ││
│  │ ⚠️ Nutrient deficiency in southeast corner           ││
│  │ ⚠️ Possible pest activity in northern section        ││
│  └────────────────────────────────────────────────────────┘│
│                                                              │
│  💡 Recommendations                                     [▼] │
│  ┌────────────────────────────────────────────────────────┐│
│  │ ✓ Increase irrigation in dry areas                    ││
│  │ ✓ Apply nitrogen-rich fertilizer                      ││
│  │ ✓ Monitor for pest presence                           ││
│  └────────────────────────────────────────────────────────┘│
│                                                              │
│  🚨 Priority Actions                                    [▼] │
│  ┌────────────────────────────────────────────────────────┐│
│  │ 1. Immediate irrigation for stressed areas            ││
│  │ 2. Apply foliar spray within 48 hours                 ││
│  │ 3. Schedule harvest in 2-3 weeks                      ││
│  └────────────────────────────────────────────────────────┘│
│                                                              │
│  📈 Estimated Yield Impact                              [▶] │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Color Palette

### Segmentation Cards

```
┌────────────┐  ┌────────────┐  ┌────────────┐
│ bg-green   │  │ bg-yellow  │  │ bg-orange  │
│ -100       │  │ -100       │  │ -100       │
│ text-green │  │ text-yellow│  │ text-orange│
│ -800       │  │ -800       │  │ -800       │
│  HEALTHY   │  │   MATURE   │  │     DRY    │
└────────────┘  └────────────┘  └────────────┘

┌────────────┐  ┌────────────┐  ┌────────────┐
│ bg-amber   │  │ bg-blue    │  │ bg-gray    │
│ -100       │  │ -100       │  │ -100       │
│ text-amber │  │ text-blue  │  │ text-gray  │
│ -800       │  │ -800       │  │ -800       │
│    SOIL    │  │   WATER    │  │   OTHER    │
└────────────┘  └────────────┘  └────────────┘
```

### Health Score Colors

```
80-100: ███████████████ GREEN  (#10B981) - Excellent
60-79:  ███████████████ YELLOW (#F59E0B) - Good
40-59:  ███████████████ ORANGE (#F97316) - Fair
0-39:   ███████████████ RED    (#EF4444) - Poor
```

### Report Section Backgrounds

```
Overview:           bg-slate-50
Recommendations:    bg-green-50  with ✓ green-600
Stress Indicators:  bg-red-50    with ⚠️ red-600
Priority Actions:   bg-orange-50 with numbered orange-600
Yield Impact:       bg-purple-50 with purple-200 border
```

## 🔄 Interactive Elements

### Image Toggle Button

```
[Show Original]  →  Click  →  [Show Segmented]
```

### Collapsible Sections

```
▼ Section Title (Expanded)
  └─ Content visible

▶ Section Title (Collapsed)
```

### Loading State

```
[Analyzing Field...]
   ⟳ (spinning)
```

## 📱 Responsive Breakpoints

### Mobile (< 768px)

```
Segmentation Cards: 2 columns (3 rows)
Metadata Grid:      1 column
```

### Tablet (768px - 1024px)

```
Segmentation Cards: 3 columns (2 rows)
Metadata Grid:      2 columns
```

### Desktop (> 1024px)

```
Segmentation Cards: 6 columns (1 row)
Metadata Grid:      2 columns
Max Width:          1152px (max-w-6xl)
```

## 🎭 Animations

### Framer Motion Effects

```javascript
// Page load
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
duration: 0.6s

// Cards appear
scale: 0.9 → 1.0
duration: 0.3s

// Loading button
scale: [1, 1.02, 1]
repeat: Infinity

// Spinner
rotate: 360°
repeat: Infinity

// Collapsible sections
height: 0 → auto
opacity: 0 → 1
duration: 0.3s

// Image toggle
opacity: 0 → 1
scale: 0.95 → 1.0
duration: 0.3s
```

## 🧩 Component Hierarchy

```
DroneAnalysis (Page)
├── Navbar
├── Upload Section
│   ├── Drag & Drop Zone
│   ├── Image Preview
│   ├── Metadata Form
│   │   ├── Latitude Input
│   │   ├── Longitude Input
│   │   ├── Crop Type Dropdown
│   │   └── Area Input
│   ├── Analyze Button
│   └── Loading Indicator
│
└── DroneResultCard (Component)
    ├── Header + Metadata
    ├── Image Toggle Section
    │   └── Toggled Image Display
    ├── Segmentation Cards (6)
    └── AI Report Sections
        ├── Health Score
        ├── CollapsibleSection (Overview)
        ├── CollapsibleSection (Crop Health)
        ├── CollapsibleSection (Harvest)
        ├── CollapsibleSection (Water)
        ├── CollapsibleSection (Soil)
        ├── CollapsibleSection (Stress)
        ├── CollapsibleSection (Recommendations)
        ├── CollapsibleSection (Priorities)
        └── CollapsibleSection (Yield)
```

## 📐 Spacing System

```
Container Padding:  p-6 to p-8 (1.5rem to 2rem)
Section Gaps:       space-y-4 to space-y-6
Card Rounded:       rounded-xl (0.75rem)
Border Width:       border-2
Shadow:             shadow-lg
Backdrop Blur:      backdrop-blur-xl
```

## ✨ Special Features

### Drag & Drop Visual Feedback

- Default: `border-slate-300`
- Hover: `hover:border-green-600`
- Active drag: `border-green-600 bg-green-50`

### File Validation Messages

- Invalid type: Alert modal
- Too large: Alert modal
- Success: Preview displays

### Error Handling

- 502: "Flask service unavailable..."
- 400: Display error.response.data.error
- 401: Auto-redirect to /login

### List Item Styling

- Stress: Red flag ⚠️ on red-50 background
- Recommendations: Green checkmark ✓ on green-50
- Priorities: Numbered orange border-l-4

---

**Design System**: Tailwind CSS + Framer Motion  
**Theme**: AgroVision Consistent  
**Status**: ✅ Production Ready
