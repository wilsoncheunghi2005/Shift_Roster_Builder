Shift Roster Builder

A web-based application designed for managers to create and oversee weekly staff schedules efficiently. This project focuses on intuitive data entry, conflict detection, and schedule portability.
Features
Core Functionality

    Employee Management: Add, edit, and remove employees with associated roles.

    Shift Assignment: Assign staff to specific time slots across the 7-day week.

    Weekly Roster Grid: A clear, matrix-based view of the entire week.

    Conflict Detection: Real-time validation to prevent overlapping shifts and enforce a 5-day consecutive work limit.

    Hours Summary: Automated calculation of total weekly hours per employee.

Stretch Goals Implemented

    CSV Export: Generate a portable CSV file of the current roster with a unique timestamp.

    Print-Friendly: Dedicated print styles to hide UI controls and produce clean, physical copies of the roster.

    Mobile-Responsive: Optimized layout with touch-friendly horizontal scrolling for the roster grid.

Setup Instructions

    Prerequisites: Ensure you have Node.js installed.

    Install Dependencies:
    Bash

    npm install

    Run the Application:
    Bash

    npm run dev

    Access the App: Open the provided localhost URL in your browser.

Design Decisions

    Architecture: Built using React + Vite for a fast development experience and efficient state management.

    State Management: The application uses a "lifted state" pattern in App.jsx, ensuring that EmployeeManager, ShiftAssignment, and RosterGrid are always in sync.

    Logic Layer: Core business rules (like consecutive day tracking) are abstracted into src/utils/shiftUtils.js, separating data manipulation from the UI components.

    Responsiveness: I implemented a table-responsive-wrapper that enables smooth, native-feeling horizontal swiping on mobile devices, ensuring the 7-day schedule remains readable without breaking the layout.

    • Conflict Detection: Real-time validation to prevent overlapping shifts and flag 6+ consecutive workdays (5-day limit).

Additional Features

• CSV Export: Generate a portable CSV file of the current roster with a unique timestamp.
• Print-Friendly: Dedicated print styles to hide UI controls and produce clean, physical copies of the roster.
• Mobile-Responsive: Optimized layout with touch-friendly horizontal scrolling for the roster grid.










