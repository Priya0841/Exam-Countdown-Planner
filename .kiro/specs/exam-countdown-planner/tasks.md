# Implementation Plan

- [x] 1. Set up project structure and HTML foundation





  - Create index.html with semantic structure (header, form, exam list container, export button)
  - Add meta tags for responsive design and character encoding
  - Include date input with HTML5 validation
  - Link CSS and JavaScript files
  - _Requirements: 1.1, 6.1, 6.3_

- [x] 2. Implement core data model and storage layer


  - [x] 2.1 Create Exam interface/class with id, name, date, and timestamp properties


    - Define data structure for exam entries
    - Implement exam creation with unique ID generation
    - _Requirements: 1.2_
  
  - [x] 2.2 Implement StorageManager class for LocalStorage operations


    - Write saveExams() method to persist exam array
    - Write loadExams() method to retrieve exam array
    - Write saveTheme() and loadTheme() methods
    - Add error handling for storage unavailability
    - _Requirements: 5.1, 5.2, 5.3, 8.3_
  
  - [ ]* 2.3 Write property test for LocalStorage round-trip
    - **Property 8: LocalStorage persistence round-trip**
    - **Validates: Requirements 5.1, 5.3**
  
  - [ ]* 2.4 Write property test for theme persistence
    - **Property 11: Theme persistence round-trip**
    - **Validates: Requirements 8.3**

- [x] 3. Implement exam business logic


  - [x] 3.1 Create ExamManager class with core operations


    - Implement addExam() with validation logic
    - Implement deleteExam() method
    - Implement getExams() method
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 4.1_
  
  - [x] 3.2 Implement date calculation functions


    - Write calculateDaysRemaining() using Date API
    - Handle edge cases (today, past dates)
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  
  - [x] 3.3 Implement urgency level calculation


    - Write getUrgencyLevel() based on days remaining
    - Map days to color codes (green/yellow/red)
    - _Requirements: 3.1, 3.2, 3.3_
  
  - [x] 3.4 Implement exam sorting by date


    - Write sortExamsByDate() method
    - Sort in ascending order (nearest first)
    - _Requirements: 7.1_
  
  - [ ]* 3.5 Write property test for input validation
    - **Property 1: Input validation consistency**
    - **Validates: Requirements 1.1, 1.3, 1.4**
  
  - [ ]* 3.6 Write property test for adding exams
    - **Property 2: Adding exam increases list size**
    - **Validates: Requirements 1.2**
  
  - [ ]* 3.7 Write property test for countdown calculation
    - **Property 4: Countdown calculation accuracy**
    - **Validates: Requirements 2.1, 5.4**
  
  - [ ]* 3.8 Write property test for countdown updates
    - **Property 5: Countdown updates with date changes**
    - **Validates: Requirements 2.2**
  
  - [ ]* 3.9 Write property test for urgency levels
    - **Property 6: Urgency level determination**
    - **Validates: Requirements 3.1, 3.2, 3.3**
  
  - [ ]* 3.10 Write property test for delete operation
    - **Property 7: Delete removes exam from list**
    - **Validates: Requirements 4.1**
  
  - [ ]* 3.11 Write property test for storage deletion
    - **Property 9: Delete removes from storage**
    - **Validates: Requirements 5.2**
  
  - [ ]* 3.12 Write property test for exam sorting
    - **Property 10: Exam list sorting by date**
    - **Validates: Requirements 7.1**

- [x] 4. Implement UI controller and rendering


  - [x] 4.1 Create UIController class for DOM manipulation


    - Implement renderExamList() to display all exams
    - Implement renderExamCard() for individual exam display
    - Apply urgency colors to exam cards
    - _Requirements: 2.1, 3.1, 3.2, 3.3_
  
  - [x] 4.2 Implement form handling and input clearing


    - Add event listener for form submission
    - Implement clearInputs() method
    - Implement showError() for validation messages
    - _Requirements: 1.1, 1.3, 1.4, 1.5_
  
  - [x] 4.3 Implement delete functionality


    - Add delete button to each exam card
    - Wire delete button to ExamManager.deleteExam()
    - Re-render list after deletion
    - Show empty state when no exams exist
    - _Requirements: 4.1, 4.2, 4.3_
  
  - [x] 4.4 Implement automatic countdown updates


    - Set up setInterval to update countdowns every 60 seconds
    - Call updateCountdowns() to refresh all displayed values
    - _Requirements: 2.2, 3.4_
  
  - [ ]* 4.5 Write property test for input clearing
    - **Property 3: Input clearing after addition**
    - **Validates: Requirements 1.5**

- [x] 5. Implement styling and responsive design


  - [x] 5.1 Create base CSS with layout structure


    - Style header, form, and exam list container
    - Implement card-based design for exams
    - Add urgency color bars to cards
    - _Requirements: 3.1, 3.2, 3.3_
  
  - [x] 5.2 Implement responsive breakpoints


    - Add media queries for mobile (< 600px)
    - Add media queries for tablet (600-900px)
    - Add media queries for desktop (> 900px)
    - Ensure touch-friendly button sizes on mobile
    - _Requirements: 6.1, 6.2, 6.3_
  
  - [x] 5.3 Create light and dark theme styles


    - Define CSS custom properties for colors
    - Create light theme color scheme
    - Create dark theme color scheme
    - Ensure urgency colors have proper contrast in both themes
    - _Requirements: 8.1, 8.2, 8.4_

- [x] 6. Implement theme toggle functionality


  - [x] 6.1 Add theme toggle button to header

    - Create toggle UI element (button or switch)
    - Add icon or label for current theme
    - _Requirements: 8.1, 8.2_
  
  - [x] 6.2 Implement theme switching logic


    - Write toggleTheme() method in UIController
    - Update CSS classes or custom properties on toggle
    - Save theme preference to LocalStorage
    - Load saved theme on application start
    - _Requirements: 8.1, 8.2, 8.3_

- [x] 7. Implement export functionality


  - [x] 7.1 Add export button to UI

    - Create export button in footer or header
    - Style button consistently with design
    - _Requirements: 9.1_
  
  - [x] 7.2 Implement export logic using html2canvas or similar library


    - Integrate export library (html2canvas for image, jsPDF for PDF)
    - Capture exam list container as image
    - Provide download functionality
    - Handle export errors gracefully
    - _Requirements: 9.1, 9.2, 9.3_
  
  - [ ]* 7.3 Write property test for export completeness
    - **Property 12: Export includes all exam data**
    - **Validates: Requirements 9.2**

- [x] 8. Wire everything together and initialize application


  - [x] 8.1 Create main application initialization


    - Instantiate ExamManager, StorageManager, and UIController
    - Load saved exams from LocalStorage on startup
    - Load saved theme preference
    - Render initial exam list
    - Start countdown update interval
    - _Requirements: 5.3, 5.4, 8.3_
  
  - [x] 8.2 Add event listeners for all user interactions


    - Wire form submission to addExam
    - Wire delete buttons to deleteExam
    - Wire theme toggle to toggleTheme
    - Wire export button to export function
    - _Requirements: 1.2, 4.1, 8.1, 8.2, 9.1_

- [x] 9. Final checkpoint - Ensure all tests pass



  - Ensure all tests pass, ask the user if questions arise.
