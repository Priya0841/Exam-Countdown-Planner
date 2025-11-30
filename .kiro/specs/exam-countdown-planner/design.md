# Design Document

## Overview

The Exam Countdown Planner is a client-side single-page application built with vanilla HTML, CSS, and JavaScript. The application uses browser LocalStorage for data persistence and implements a reactive UI pattern to automatically update countdowns and urgency indicators. The design prioritizes simplicity, performance, and maintainability while providing an intuitive user experience.

## Architecture

The application follows a simple Model-View-Controller (MVC) pattern:

- **Model**: Exam data structure and LocalStorage management
- **View**: DOM manipulation and rendering logic
- **Controller**: Event handlers and business logic coordination

### Technology Stack

- **HTML5**: Semantic markup for structure
- **CSS3**: Styling with CSS custom properties for theming
- **Vanilla JavaScript (ES6+)**: Core application logic
- **LocalStorage API**: Client-side data persistence
- **Date API**: Countdown calculations

### Application Flow

```
User Input → Validation → Update Model → Save to LocalStorage → Re-render View
                ↓
         Update Countdown Timer (every minute)
                ↓
         Recalculate Urgency Levels → Update View
```

## Components and Interfaces

### 1. Exam Model

```javascript
interface Exam {
  id: string;           // Unique identifier (timestamp-based)
  name: string;         // Exam name
  date: string;         // ISO date string (YYYY-MM-DD)
  timestamp: number;    // Creation timestamp
}
```

### 2. Storage Manager

Handles all LocalStorage operations:

```javascript
class StorageManager {
  saveExams(exams: Exam[]): void
  loadExams(): Exam[]
  saveTheme(theme: string): void
  loadTheme(): string
}
```

### 3. Exam Manager

Core business logic for exam operations:

```javascript
class ExamManager {
  addExam(name: string, date: string): boolean
  deleteExam(id: string): void
  getExams(): Exam[]
  calculateDaysRemaining(examDate: string): number
  getUrgencyLevel(daysRemaining: number): string
  sortExamsByDate(): void
}
```

### 4. UI Controller

Manages DOM interactions and rendering:

```javascript
class UIController {
  renderExamList(exams: Exam[]): void
  renderExamCard(exam: Exam): HTMLElement
  clearInputs(): void
  showError(message: string): void
  updateCountdowns(): void
  toggleTheme(): void
}
```

## Data Models

### Exam Entry

- **id**: Generated using `Date.now()` for uniqueness
- **name**: String, 1-100 characters, trimmed
- **date**: ISO 8601 date string (YYYY-MM-DD)
- **timestamp**: Unix timestamp for creation time

### Urgency Levels

- **green**: daysRemaining > 10
- **yellow**: 3 ≤ daysRemaining ≤ 10
- **red**: daysRemaining < 3

### Theme State

- **light**: Default theme
- **dark**: Alternative theme
- Stored as string in LocalStorage key: `exam-planner-theme`

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Input validation consistency
*For any* exam name and date input, the validation function should accept the input if and only if the name is non-empty (after trimming whitespace) and the date is today or in the future.
**Validates: Requirements 1.1, 1.3, 1.4**

### Property 2: Adding exam increases list size
*For any* valid exam entry and current exam list, adding the exam should increase the list size by exactly 1 and the new exam should be present in the list.
**Validates: Requirements 1.2**

### Property 3: Input clearing after addition
*For any* UI state where input fields contain values, successfully adding an exam should result in both input fields being empty.
**Validates: Requirements 1.5**

### Property 4: Countdown calculation accuracy
*For any* exam date and current date, the calculated days remaining should equal the mathematical difference in days between the two dates.
**Validates: Requirements 2.1, 5.4**

### Property 5: Countdown updates with date changes
*For any* exam and two different current dates, if the second date is later than the first, the days remaining should decrease by the difference in days.
**Validates: Requirements 2.2**

### Property 6: Urgency level determination
*For any* number of days remaining, the urgency level should be: green if days > 10, yellow if 3 ≤ days ≤ 10, and red if days < 3.
**Validates: Requirements 3.1, 3.2, 3.3**

### Property 7: Delete removes exam from list
*For any* exam list and exam ID in that list, deleting the exam should remove it from the list and decrease the list size by exactly 1.
**Validates: Requirements 4.1**

### Property 8: LocalStorage persistence round-trip
*For any* list of exams, saving to LocalStorage then loading should produce an equivalent list with the same exam data.
**Validates: Requirements 5.1, 5.3**

### Property 9: Delete removes from storage
*For any* exam in LocalStorage, deleting it should result in that exam no longer being present in LocalStorage.
**Validates: Requirements 5.2**

### Property 10: Exam list sorting by date
*For any* list of exams, the displayed list should be sorted in ascending order by exam date (nearest exam first).
**Validates: Requirements 7.1**

### Property 11: Theme persistence round-trip
*For any* theme setting (light or dark), saving the theme then reloading should restore the same theme setting.
**Validates: Requirements 8.3**

### Property 12: Export includes all exam data
*For any* exam list, the exported output should contain all exam names, dates, and urgency indicators from the list.
**Validates: Requirements 9.2**

## Error Handling

### Input Validation Errors

- **Empty exam name**: Display inline error message "Exam name cannot be empty"
- **Past date selected**: Display inline error message "Exam date must be today or in the future"
- **Invalid date format**: Prevent submission, rely on HTML5 date input validation

### Storage Errors

- **LocalStorage unavailable**: Gracefully degrade to session-only mode, display warning banner
- **LocalStorage quota exceeded**: Display error message, suggest deleting old exams
- **Corrupted data**: Clear corrupted data, start fresh, log error to console

### Export Errors

- **Export library unavailable**: Display error message, disable export button
- **Export generation fails**: Display error message with retry option

## Testing Strategy

### Unit Testing

The application will use **Vitest** as the testing framework for both unit tests and property-based tests.

#### Unit Test Coverage

- **Validation functions**: Test specific examples of valid/invalid inputs
- **Date calculations**: Test edge cases (today, tomorrow, leap years)
- **Urgency level mapping**: Test boundary values (exactly 3 days, exactly 10 days)
- **Storage operations**: Test save/load with mock LocalStorage
- **Theme toggling**: Test theme state transitions

#### Property-Based Testing

The application will use **fast-check** library for property-based testing in JavaScript.

**Configuration**:
- Each property test will run a minimum of 100 iterations
- Tests will use smart generators that constrain inputs to valid ranges
- Each property test will include a comment tag referencing the design document

**Property Test Coverage**:
- **Property 1**: Generate random strings (including whitespace) and dates, verify validation logic
- **Property 2**: Generate random valid exams, verify list operations
- **Property 3**: Test UI state clearing with various input combinations
- **Property 4**: Generate random date pairs, verify countdown math
- **Property 5**: Generate exam and date sequences, verify countdown updates
- **Property 6**: Generate random day values, verify urgency mapping
- **Property 7**: Generate exam lists and IDs, verify deletion
- **Property 8**: Generate exam lists, verify storage round-trip
- **Property 9**: Generate exams, verify deletion from storage
- **Property 10**: Generate unsorted exam lists, verify sorting
- **Property 11**: Generate theme values, verify persistence
- **Property 12**: Generate exam lists, verify export completeness

**Test Tagging Format**:
```javascript
// Feature: exam-countdown-planner, Property 1: Input validation consistency
```

### Integration Testing

- **Add-to-display flow**: Add exam → verify in DOM → verify in LocalStorage
- **Delete flow**: Delete exam → verify removed from DOM → verify removed from LocalStorage
- **Theme persistence**: Toggle theme → reload → verify theme restored
- **Countdown updates**: Mock time passage → verify all countdowns update

### Manual Testing Checklist

- Responsive design on mobile, tablet, desktop
- Dark mode visual contrast and readability
- Export functionality produces correct output
- Accessibility (keyboard navigation, screen readers)

## UI/UX Design

### Layout Structure

```
┌─────────────────────────────────────┐
│  Header (Title + Theme Toggle)      │
├─────────────────────────────────────┤
│  Input Form (Name + Date + Add Btn) │
├─────────────────────────────────────┤
│  Exam Cards (Sorted by Date)        │
│  ┌───────────────────────────────┐  │
│  │ [Color Bar] Exam Name         │  │
│  │ Date: YYYY-MM-DD              │  │
│  │ Days Remaining: X days        │  │
│  │                      [Delete] │  │
│  └───────────────────────────────┘  │
├─────────────────────────────────────┤
│  Export Button (Bottom)             │
└─────────────────────────────────────┘
```

### Color Scheme

**Light Mode**:
- Background: #f5f5f5
- Card background: #ffffff
- Text: #333333
- Green urgency: #4caf50
- Yellow urgency: #ffc107
- Red urgency: #f44336

**Dark Mode**:
- Background: #1a1a1a
- Card background: #2d2d2d
- Text: #e0e0e0
- Green urgency: #66bb6a
- Yellow urgency: #ffca28
- Red urgency: #ef5350

### Responsive Breakpoints

- **Mobile**: < 600px (single column, full-width cards)
- **Tablet**: 600px - 900px (single column, max-width cards)
- **Desktop**: > 900px (centered layout, max-width 800px)

## Performance Considerations

- **Countdown updates**: Use `setInterval` with 60-second intervals (not every second)
- **LocalStorage**: Debounce writes if implementing auto-save features
- **DOM updates**: Use document fragments for batch rendering
- **Export**: Generate exports on-demand, not pre-cached

## Security Considerations

- **XSS Prevention**: Sanitize exam names before rendering to DOM
- **LocalStorage limits**: Validate data size before storage operations
- **Date validation**: Use Date API validation to prevent invalid dates

## Future Enhancements

- Notification system for upcoming exams
- Study time tracking per exam
- Calendar integration
- Multi-user support with cloud sync
- Exam categories/subjects
- Study material attachments
