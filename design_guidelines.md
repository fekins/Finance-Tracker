# Family Tracker App - Design Guidelines

## Brand Identity

**Purpose**: Help families stay connected and safe by sharing locations, check-ins, and status updates in real-time.

**Aesthetic Direction**: Soft & Approachable - Warm, colorful gradients with peach as the hero color. Friendly, reassuring, and human. The app should feel like a digital hug, not surveillance software.

**Memorable Element**: Colorful gradient backgrounds that subtly shift between screens, creating a warm, alive feeling throughout the app.

## Navigation Architecture

**Root Navigation**: Tab Bar (4 tabs + floating action button)

**Tabs**:
1. **Map** - Real-time family member locations
2. **Family** - Member profiles and status
3. **Center FAB** - Quick check-in action
4. **Places** - Saved locations and safety zones
5. **Profile** - User settings and preferences

**Modal Screens**: Add Member, Edit Place, Location Details, Check-in Success

## Screen-by-Screen Specifications

### 1. Map Screen (Tab 1)
- **Header**: Transparent, left: hamburger menu (drawer trigger), right: notification bell icon
- **Layout**: Full-screen map with member avatars as markers
- **Floating Elements**: 
  - Member cards carousel at bottom (swipeable horizontally)
  - "Center on me" FAB in bottom-right (above tab bar)
- **Safe Area**: Top inset = headerHeight + Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl + 80 (for carousel)

### 2. Family Screen (Tab 2)
- **Header**: Default, title "Family", right: add member icon
- **Layout**: Scrollable list of family member cards
- **Content**: Each card shows avatar, name, last seen time, battery level, current status
- **Empty State**: "No family members yet" illustration with "Add Member" button
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

### 3. Check-In FAB (Center)
- **Action**: Opens check-in modal with preset messages ("I'm safe", "Need pickup", custom)
- **Modal**: Half-sheet with message options, sends to all family members
- **Success**: Shows checkmark animation, auto-dismisses

### 4. Places Screen (Tab 3)
- **Header**: Default, title "Places", right: add place icon
- **Layout**: Scrollable grid of saved place cards (2 columns)
- **Content**: Each card shows place icon, name, address snippet, notification toggle
- **Empty State**: "No saved places" illustration with "Add Place" button
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

### 5. Profile Screen (Tab 4)
- **Header**: Transparent
- **Background**: Peach gradient
- **Layout**: Scrollable
- **Sections**:
  - Avatar + name at top (editable)
  - Status selector (Available, Busy, Emergency SOS)
  - Settings list: Notifications, Privacy, Location Accuracy, Help
  - Danger zone: Log Out (with confirmation)
- **Safe Area**: Top inset = insets.top + Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

### 6. Member Details Screen (Modal from Map)
- **Header**: Custom, left: close, title: member name
- **Layout**: Scrollable
- **Content**: Large avatar, status, battery, location history timeline, action buttons (Call, Message, Get Directions)
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = insets.bottom + Spacing.xl

## Color Palette

**Primary**: #FF9B7D (Warm Peach) - Used for accents, CTAs, active states
**Primary Dark**: #E6826A (Darker Peach) - Used for pressed states

**Gradients**:
- Peach Gradient: #FFB299 → #FF9B7D (Profile background, success states)
- Coral Gradient: #FFAD9F → #FFE0D9 (Map screen subtle overlay)
- Lavender Gradient: #E3C5FF → #F5E8FF (Places screen accent)
- Mint Gradient: #A8E6CF → #D4F1E8 (Family screen accent)

**Background**: #FFFBF7 (Warm off-white)
**Surface**: #FFFFFF (Cards, modals)
**Text Primary**: #2D2D2D
**Text Secondary**: #7A7A7A

**Semantic**:
- Success: #4CAF50
- Warning: #FF9800
- Emergency: #E53935
- Offline: #9E9E9E

## Typography

**Font**: Nunito (Google Font) - friendly, rounded, approachable
**Fallback**: System sans-serif

**Type Scale**:
- Hero: 32pt, Bold (Screen titles on colorful backgrounds)
- H1: 24pt, Bold (Screen titles)
- H2: 18pt, Semibold (Section headers)
- Body: 16pt, Regular (Main content)
- Caption: 14pt, Regular (Timestamps, metadata)
- Small: 12pt, Regular (Labels, helper text)

## Visual Design

- **Cards**: 16pt corner radius, subtle shadow (shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.08, shadowRadius: 4)
- **FAB**: 56pt diameter, peach gradient background, white icon, drop shadow (shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2)
- **Avatar Markers**: Circular with white border (3pt), colorful status ring (4pt thick) around perimeter
- **Buttons**: 12pt corner radius, press feedback with opacity 0.7
- **Status Indicators**: 8pt diameter dot with glow effect

## Assets to Generate

1. **icon.png** - App icon featuring a family of abstract circular shapes connected by thin lines, peach gradient background
2. **splash-icon.png** - Simplified version of app icon for splash screen
3. **empty-family.png** - Illustration of connected circles forming a family constellation, peach/coral tones - USED ON: Family tab empty state
4. **empty-places.png** - Illustration of a home with location pin, soft lavender tones - USED ON: Places tab empty state
5. **check-in-success.png** - Checkmark inside radiating circle, peach gradient - USED ON: Check-in success modal
6. **avatar-default-1.png** - Preset avatar option: abstract peach gradient circle
7. **avatar-default-2.png** - Preset avatar option: abstract coral gradient square
8. **avatar-default-3.png** - Preset avatar option: abstract mint gradient triangle

All assets should use soft, organic shapes with subtle gradients. Avoid sharp edges and harsh contrasts.