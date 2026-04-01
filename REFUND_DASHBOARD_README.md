# Joinnus Refund Management Dashboard

A production-ready fintech dashboard for managing refund operations with real-time status tracking, timeout handling, and asynchronous flow monitoring.

---

## 🎨 Design System

### Color Palette

#### Primary
- **Neon Green**: `#17C3A5` - Main brand color for CTAs, accents, and success states

#### Background
- **Dark Black**: `#0B0B0F` - Main background
- **Dark Gray**: `#14141A` - Secondary surfaces
- **Card Background**: `#1A1A22` - Card containers

#### Text
- **Primary**: `#FFFFFF` - Main text
- **Secondary**: `#A0A0B0` - Muted text, labels

#### Semantic Status Colors
- **Success (RESOLVED)**: `#22C55E`
- **Error (REJECTED)**: `#EF4444`
- **Warning (TIMEOUT)**: `#F59E0B`
- **Info (PROCESSING)**: `#3B82F6`
- **Pending**: `#6B7280`
- **In Process**: `#A855F7`

### Typography

- **Font Family**: System default (inherits from browser)
- **Font Weights**:
  - Normal: 400
  - Medium: 500
  - Semibold: 600
  - Bold: 700

### Spacing Scale
- **Base unit**: 4px
- **Scale**: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80

### Border Radius
- **Small**: 8px
- **Medium**: 12px
- **Large**: 16px
- **Pill**: 9999px

### Shadows
- **Soft**: `0 1px 3px rgba(0, 0, 0, 0.12)`
- **Medium**: `0 4px 6px rgba(0, 0, 0, 0.1)`
- **Large**: `0 10px 15px rgba(0, 0, 0, 0.1)`
- **Brand Glow**: `0 0 20px rgba(23, 195, 165, 0.2)`

---

## 🧩 Components

### Status Badges
Colored badges with animated pulse indicators showing refund status:
- **PENDING**: Gray with pulse
- **PENDING_TIMEOUT**: Orange with pulse
- **REGISTERED**: Blue with pulse
- **IN_PROCESS**: Purple with pulse
- **RESOLVED**: Green with pulse
- **REJECTED**: Red with pulse

### Timeout Banner
Displays when a refund is in timeout state with:
- Warning icon
- Auto-refresh indicator
- Clear messaging about validation status

### Loading States
- **Spinner**: Animated loading indicator in brand color
- **Overlay**: Full-screen loading with message
- **Inline**: Small spinners for buttons

### Buttons
- **Primary**: Neon green background, dark text
- **Secondary**: Dark background with border
- **Hover**: Brightness increase, scale transform, shadow
- **Active**: Scale down (0.95)
- **Disabled**: 50% opacity, no pointer events

### Cards
- Dark background (`#1A1A22`)
- Border with 10% white opacity
- 16px border radius
- Hover state with brand color border
- Smooth transitions

### Forms
- **Inputs**: Dark background with subtle border
- **Focus**: Brand color ring
- **Labels**: Medium weight, light gray
- **Validation**: Inline error messages

### Tables
- Alternating row hover states
- Sticky headers
- Responsive overflow scroll
- Action buttons appear on row hover

---

## ⚙️ Features

### 1. Refund Creation
- Form validation
- Prevent duplicate submissions
- Loading states during submission
- Timeout handling with user feedback
- Success/error notifications

### 2. Refund List
- Real-time status updates
- Auto-refresh for active refunds (5s interval)
- Statistics cards (Total, Pending, Resolved)
- Search and filter capabilities
- Sortable columns

### 3. Refund Detail View
- Complete refund information
- Interactive timeline
- Payment metadata
- Auto-polling for status updates
- Breadcrumb navigation

### 4. Status Timeline
- Visual progression tracker
- Timestamped events
- Status descriptions
- Icon indicators
- Color-coded by status

### 5. Auto-Polling
- Automatic refresh every 5 seconds
- Only for active refunds
- Stops when terminal state reached (RESOLVED/REJECTED)
- Visual indicators for auto-refresh

---

## 🔄 Refund Lifecycle

```
PENDING → REGISTERED → IN_PROCESS → RESOLVED
                                  ↘ REJECTED

Special State:
PENDING_TIMEOUT (requires validation)
```

### Status Descriptions

- **PENDING**: Initial state, request received
- **PENDING_TIMEOUT**: Processing timeout, validating status
- **REGISTERED**: Confirmed in system
- **IN_PROCESS**: Being processed by payment provider
- **RESOLVED**: Successfully completed
- **REJECTED**: Failed or rejected

---

## 🎯 UX Patterns

### Timeout Handling
When a refund creation times out:
1. Show warning banner
2. Set status to `PENDING_TIMEOUT`
3. Enable auto-polling
4. Display "validating status" message
5. Update UI when validation completes

### Loading States
- Disable buttons during submission
- Show spinner in button
- Display loading overlay for page loads
- Inline spinners for async operations

### Error Handling
- Toast notifications for errors
- Inline validation messages
- Retry capabilities
- Clear error descriptions

### Success Feedback
- Toast notifications for success
- Visual status changes
- Smooth transitions
- Confirmation messages

---

## 🚀 Technical Stack

- **React 18.3.1**: UI framework
- **TypeScript**: Type safety
- **Tailwind CSS 4**: Styling
- **React Router 7**: Navigation
- **TanStack Query**: Data fetching & caching
- **Axios**: HTTP client
- **date-fns**: Date formatting
- **Sonner**: Toast notifications
- **Lucide React**: Icons

---

## 📱 Responsive Design

- **Mobile**: < 768px - Stacked layout
- **Tablet**: 768px - 1024px - 2-column grid
- **Desktop**: > 1024px - Full layout with sidebar

---

## ♿ Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus indicators
- Screen reader support
- Color contrast compliance (WCAG AA)

---

## 🎨 Figma-Ready Structure

### Components
- ✅ Button variants (Primary, Secondary, Disabled)
- ✅ Input fields (Text, Number, Textarea)
- ✅ Status badges (All states)
- ✅ Cards (Default, Hover, Active)
- ✅ Modal dialogs
- ✅ Navigation bar
- ✅ Tables (Headers, Rows, Cells)
- ✅ Timeline components

### Auto-Layout
- Flexbox-based layouts
- Gap spacing
- Padding/margin consistency
- Responsive breakpoints

### Design Tokens
All colors, spacing, typography, and radius values are defined as CSS variables for easy theme updates.

---

## 🔮 Future Enhancements

- [ ] Bulk refund operations
- [ ] Advanced filtering and search
- [ ] Export to CSV/PDF
- [ ] Email notifications
- [ ] Refund analytics dashboard
- [ ] Multi-currency support
- [ ] Role-based permissions
- [ ] Refund reversal capability

---

## 📄 License

This is a production-ready UI implementation for the Joinnus brand.
