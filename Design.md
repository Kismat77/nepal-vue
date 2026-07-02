# NepalVue — Design Reference

Figma: https://www.figma.com/design/MIVLHE3QP2aYpqENclreFR/NepalVue?node-id=14175-8821&m=dev

Canvas: `Landing Page` (14175:8821) — 1440 × 6780px

---

## Page Structure

| #   | Section                 | Figma Frame | Y offset | Height |
| --- | ----------------------- | ----------- | -------- | ------ |
| 1   | Top Utility Bar         | 14175:9393  | 0        | 98     |
| 2   | Hero                    | 14175:8846  | 98       | 558    |
| 3   | Destinations / Journeys | 14175:8884  | 656      | 464    |
| 4   | Seasonal / When to Go   | 14175:8910  | 1120     | 940    |
| 5   | Blog Articles           | 14175:8956  | 2060     | 478    |
| 6   | Where By Month          | 14175:9000  | 2538     | 565    |
| 7   | Season Comparison       | 14175:9073  | 3103     | 997    |
| 8   | Trips & Tours           | 14175:9106  | 4100     | 635    |
| 9   | Instagram / UGC         | 14175:9127  | 4735     | 636    |
| 10  | Travel Essentials       | 14175:9201  | 5371     | 578    |
| 11  | Newsletter              | 14175:9259  | 5949     | 341    |
| 12  | Footer                  | 14175:9269  | 6290     | 491    |

---

## Section Details

### 1. Top Utility Bar (`Frame 25` — 14175:9393)

1440 × 98px. Two rows.

**Row 1** (1440 × 33px): currency + language selectors, right-aligned.

- Currency: "USD" label + `CaretDown` icon
- Language: flag icon + "EN" label + `CaretDown` icon

**Row 2** (1440 × 65px): `Nav` component instance (14175:9407).

---

### 2. Hero Section (14175:8846)

1440 × 558px. Centered content column.

**Content column**: 768px wide, centered within 1280px container (80px margin each side).

- **Title**: Large display heading — "Explore Nepal — where to go, and who'll take you there"
  - Size: 644 × 118px
- **Search field** (14175:8851): 434 × 52px
  - Placeholder: "Search Field"
  - Search button (14175:8853): 40 × 40px, `MagnifyingGlass` icon

**Category Container** (14175:8857) — y: 314 within hero, 1280 × 164px:

- **Category Header** (14175:8858): 2 tabs side by side
  - Tab 1: "Category Title" (83px) + active indicator (83 × 3px underline)
  - Tab 2: "Category Title" (57px) + indicator
- **Image Grid** (14175:8865): 7 image containers, each ~169 × 120px, 16px gap
- **Next button** (14175:8880): 48 × 48px, `CaretRight` icon

---

### 3. Destinations / Journeys Section (14175:8884)

1440 × 464px.

- **Section heading** (14175:8886): full 1280px width, 48px tall
- **Tab Container** (14175:8887): 2 tabs + "View All" `Button` instance (right-aligned, 88px)
  - Tab 1: 75px, Tab 2: 84px, gap: 24px
- **Image List** (14175:8896): 5 image containers (237 × 220px each, 24px gap) + `CaretRight` button

Contains `Journey` component instance (14175:8901) at position 3.

---

### 4. Seasonal / When-to-Go Section (14175:8910)

1440 × 940px.

- **Section heading** (14175:8913): 335 × 48px
- **Subtitle**: "Select a month to see which destinations are at their best"
- **"View All" Button**: right-aligned

**Image Slider** (14175:8917): 1280 × 700px, 2 columns:

- Left: single image (628 × 700px)
- Right: 2-column grid (628 × 700px total)
  - Top-left: 302 × 299px
  - Bottom-left: 302 × 377px
  - Top-right: 302 × 418px
  - Bottom-right: 302 × 258px

---

### 5. Blog / Articles Section (14175:8956)

1440 × 478px.

- **Section heading**: 621 × 48px
- **Subtitle** + **"View All"** button

**4-column BlogCard grid** (14175:8963): 1280 × 302px, cards 302 × 302px, 24px gap.

**BlogCard anatomy:**

```
BlogImage (302 × 180px, rounded-rectangle)
Content (302 × 106px, y: 196)
  Tag pill (height: 26px, padding: 10px h)
  Title (302 × 38px, 2 lines)
  Footer
    Clock icon (16 × 16px)
    Read Time label
```

---

### 6. Where By Month Section (14175:9000)

1440 × 565px.

- **Section heading**: 413 × 48px
- **Subtitle**: "Select a month to see which destinations are at their best"

**Month Filter** (14175:9009): 1280px wide row, 2 items:

- **Month List** (14175:9010): 12 `MonthItem` frames, ~20–32px each, total 561px
  - Each item: month label + 3px underline indicator
- **"View All Destinations" Button** (14175:9047): 131 × 17px, right-aligned

**Destination Cards** (14175:9048): 4 cards × 303.5 × 268px, 22px gap.

---

### 7. Season Comparison Section (14175:9073)

1440 × 997px.

- **Section heading**: 620 × 48px
- **Subtitle**: "The same valley is unforgettable in October and in..."

**Image Comparison Box** (14175:9079): 1280 × 640px.

- Left photo: "Pokhara Photo 1" (1280 × 834px, cropped)
- Right photo: "Cloudy Off-Season Photo" (636 × 834px)
- Divider line at x: 640
- `ArrowsOutSimple` icon (68 × 68px) centered on divider

**3 Feature Points** (14175:9085): horizontal row, 385px each.

- CalendarBlank icon → "From rhino safaris in Chitwan to high passes in Mustang..."
- Clock icon → "'Spring' covers February to May. We tell you which months..."
- Section Icon → "Dashain crowds or empty trails — we flag both so you..."

---

### 8. Trips & Tours Section (14175:9106)

1440 × 635px.

- **Section heading** + **2 tabs** + **"View All"** button
- **4-column TripCard grid**: 1280 × 390px, cards 302 × 390px, 24px gap

**TripCard anatomy** (`Trips` component — 14175:9123):

```
Frame 50 (302 × 180px)
  BlogImage (302 × 180px, rounded-rectangle)
  Tags slot — Region label

Content (302 × 210px)
  Frame 52
    Title (270px)
    Difficulty slot — e.g. "Challenging"
  Amenities slot — waypoint chips (e.g. Lukla, Namche, Tengboche, Kala Patthar, EBC)
  Price slot
    "From" label
    "$1,300" price
    Book Button (120 × 41px)
```

---

### 9. Instagram / UGC Section (14175:9127)

1440 × 636px.

- **Handle**: `InstagramLogo` icon (20px) + "@nepalvue"
- **CTA**: "Tag #NepalVue to be featured."
- **"View All"** button (right-aligned)

**5 Instagram photos** (14175:9140): 1280 × 370px row, cards 236.8 × 370px, 24px gap.

Each card:

```
Photo (236.8 × 333px, rounded-rectangle)
Stats row (y: 349, 190px wide)
  Heart icon + count (e.g. 3,980 / 7,310 / 6,540 / 4,215 / 8,120)
  ChatCircle icon + count
  Repeat icon + count
```

---

### 10. Travel Essentials Section (14175:9201)

1440 × 578px.

- **Section heading**: 361 × 48px
- **Subtitle**: "The same valley is unforgettable in October and..."

**5-column info cards** (14175:9208): 1280 × 313px, cards 236.8 × 313px, 24px gap.

| Card | Icon        | Subtitle                   |
| ---- | ----------- | -------------------------- |
| 1    | FileText    | Visa info                  |
| 2    | ShieldCheck | Safety / Insurance         |
| 3    | Bus         | Getting around / Transport |
| 4    | Heartbeat   | Health                     |
| 5    | WifiHigh    | Connectivity               |

Each card anatomy:

```
Icon container (36 × 36px, x:25 y:25)
Heading 3 (Subtitle, x:25 y:73)
Paragraph (186.8px wide, x:25 y:102, max 147px tall)
Line divider (y: 262)
CTA link Button (x:25 y:274)
```

---

### 11. Newsletter Section (14175:9259)

1440 × 341px. Centered 580px column.

- **Title**: "Nepal, in your inbox" (361 × 48px, centered)
- **Subtitle**: "Hidden trails, festivals, and the stories behind the hills."
- **Email Input** (434 × 57px): placeholder "Your email address" + **Subscribe** button (123 × 41px)
- **Disclaimer**: "No spam, ever. Unsubscribe any time."

---

### 12. Site Footer (14175:9269)

1440 × 491px. 80px side margins.

**Top row** (1280 × 98px):

- `Logo` instance (191 × 40px, left)
- Tagline: "Your guide to where to go and what to do in Nepal..." (320px)
- Social buttons (right, 128 × 36px): Instagram, X/Twitter, YouTube

**Divider line** (y: 123)

**Link columns** (6 columns × 185px, y: 147, 205px tall):
| Col | Section Label |
|-----|--------------|
| 1 | Destinations (6 links) |
| 2 | Trips (6 links) |
| 3 | Travel (6 links) |
| 4 | Info (6 links) |
| 5 | Community (6 links) |
| 6 | Company (5 links) |

**Divider line** (y: 377)

**Legal bar** (y: 401, 1280 × 18px):

- Copyright text (left)
- 3 legal links: Privacy Policy / Terms of Service / Cookie Settings (right)

---

## Component Inventory

| Component       | Type     | Figma ID   | Notes                     |
| --------------- | -------- | ---------- | ------------------------- |
| `Nav`           | Instance | 14175:9407 | Full navigation bar       |
| `Logo`          | Instance | 14175:9274 | Brand logo                |
| `Button`        | Instance | Various    | Multiple variants         |
| `Journey`       | Instance | 14175:8901 | Journey card              |
| `Trips`         | Instance | 14175:9123 | Trip card with slots      |
| `BlogCard`      | Frame    | 14175:8964 | Article card              |
| `Tab`           | Frame    | 14175:8889 | Tab with active indicator |
| `MonthItem`     | Frame    | 14175:9011 | Month selector item       |
| `InstagramCard` | Frame    | 14175:9141 | UGC photo card            |
| `EssentialCard` | Frame    | 14175:9209 | Info card with icon       |

---

## Icon Library

Phosphor Icons. All icons from design:

**Navigation**: `CaretDown` `CaretRight` `MagnifyingGlass`
**Time/Date**: `Clock` `CalendarBlank`
**Travel**: `Bus` `ArrowsOutSimple`
**Health/Safety**: `Heartbeat` `ShieldCheck`
**Info**: `FileText` `WifiHigh`
**Social**: `Heart` `ChatCircle` `Repeat` `InstagramLogo` `YoutubeLogo`

---

## Layout System

| Token                        | Value   |
| ---------------------------- | ------- |
| Viewport design width        | 1440px  |
| Content max-width            | 1280px  |
| Side margin                  | 80px    |
| Standard section padding-top | 64–65px |
| Standard card gap            | 24px    |
| Image grid gap               | 16px    |
| 4-col card width             | 302px   |
| 5-col card width             | 236.8px |
| 4-col destination width      | 303.5px |
