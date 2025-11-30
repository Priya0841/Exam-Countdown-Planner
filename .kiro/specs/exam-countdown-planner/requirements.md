# Requirements Document

## Introduction

The Exam Countdown Planner is a single-page web application designed to help students track upcoming exams through visual countdowns and urgency indicators. The system provides an intuitive interface for managing multiple exams with automatic color-coded urgency levels based on time remaining.

## Glossary

- **Exam Entry**: A record containing an exam name and scheduled date
- **Countdown Timer**: A display showing the number of days remaining until an exam date
- **Urgency Level**: A color-coded visual indicator representing how soon an exam is approaching
- **Web Application**: The browser-based user interface and underlying system
- **Local Storage**: Browser-based persistent storage mechanism for saving exam data
- **Exam List**: The collection of all exam entries displayed to the user

## Requirements

### Requirement 1

**User Story:** As a student, I want to add new exams with names and dates, so that I can track all my upcoming assessments in one place.

#### Acceptance Criteria

1. WHEN a user enters an exam name and selects a date, THE Web Application SHALL validate that both fields contain valid data
2. WHEN a user submits a valid exam entry, THE Web Application SHALL add the exam to the Exam List
3. WHEN a user submits an exam entry with an empty name, THE Web Application SHALL reject the submission and maintain the current state
4. WHEN a user submits an exam entry with a past date, THE Web Application SHALL reject the submission and display an error message
5. WHEN an exam is successfully added, THE Web Application SHALL clear the input fields for the next entry

### Requirement 2

**User Story:** As a student, I want to see how many days remain until each exam, so that I can prioritize my study schedule.

#### Acceptance Criteria

1. WHEN the Exam List is displayed, THE Web Application SHALL show the number of days remaining for each exam
2. WHEN the current date changes, THE Web Application SHALL update all countdown values automatically
3. WHEN an exam date is today, THE Web Application SHALL display "Today" instead of "0 days"
4. WHEN an exam date has passed, THE Web Application SHALL display "Exam Passed" or remove the entry

### Requirement 3

**User Story:** As a student, I want exams to be color-coded by urgency, so that I can quickly identify which exams need immediate attention.

#### Acceptance Criteria

1. WHEN an exam has more than 10 days remaining, THE Web Application SHALL display the exam with a green urgency indicator
2. WHEN an exam has between 3 and 10 days remaining (inclusive), THE Web Application SHALL display the exam with a yellow urgency indicator
3. WHEN an exam has fewer than 3 days remaining, THE Web Application SHALL display the exam with a red urgency indicator
4. WHEN the days remaining changes and crosses an urgency threshold, THE Web Application SHALL update the urgency color immediately

### Requirement 4

**User Story:** As a student, I want to delete exams from my list, so that I can remove completed or cancelled assessments.

#### Acceptance Criteria

1. WHEN a user clicks the delete button for an exam, THE Web Application SHALL remove that exam from the Exam List
2. WHEN an exam is deleted, THE Web Application SHALL update the display immediately without page refresh
3. WHEN the last exam is deleted, THE Web Application SHALL display an empty state message

### Requirement 5

**User Story:** As a student, I want my exams to persist after closing the browser, so that I don't lose my data between sessions.

#### Acceptance Criteria

1. WHEN a user adds an exam, THE Web Application SHALL save the exam to Local Storage immediately
2. WHEN a user deletes an exam, THE Web Application SHALL remove the exam from Local Storage immediately
3. WHEN the Web Application loads, THE Web Application SHALL retrieve all saved exams from Local Storage
4. WHEN Local Storage contains exam data, THE Web Application SHALL display all saved exams with correct countdown values

### Requirement 6

**User Story:** As a student, I want the application to work on different devices, so that I can check my exam schedule on my phone, tablet, or computer.

#### Acceptance Criteria

1. WHEN the Web Application is accessed on any screen size, THE Web Application SHALL display all content in a readable format
2. WHEN the viewport width changes, THE Web Application SHALL adjust the layout to maintain usability
3. WHEN accessed on mobile devices, THE Web Application SHALL provide touch-friendly interactive elements

### Requirement 7

**User Story:** As a student, I want to sort or filter my exams by date, so that I can focus on the most urgent ones first.

#### Acceptance Criteria

1. WHEN multiple exams exist in the Exam List, THE Web Application SHALL display them sorted by date with the nearest exam first
2. WHEN a new exam is added, THE Web Application SHALL insert it in the correct chronological position

### Requirement 8

**User Story:** As a student, I want to toggle between light and dark modes, so that I can use the application comfortably in different lighting conditions.

#### Acceptance Criteria

1. WHEN a user clicks the dark mode toggle, THE Web Application SHALL switch the color scheme to dark mode
2. WHEN a user clicks the light mode toggle, THE Web Application SHALL switch the color scheme to light mode
3. WHEN the Web Application loads, THE Web Application SHALL remember the user's previous theme preference
4. WHEN the theme changes, THE Web Application SHALL maintain urgency color visibility and contrast

### Requirement 9

**User Story:** As a student, I want to export my exam schedule, so that I can share it or keep a backup.

#### Acceptance Criteria

1. WHEN a user clicks the export button, THE Web Application SHALL generate a visual representation of the current Exam List
2. WHEN exporting, THE Web Application SHALL include all exam names, dates, and urgency indicators
3. WHERE the export feature is enabled, THE Web Application SHALL provide options for PDF or image format
