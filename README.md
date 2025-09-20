# Airtable Timeline Assignment

A modern, interactive timeline visualization component built with React, TypeScript, and Vite. This project transforms timeline data into a compact, space-efficient horizontal lane layout where items are intelligently arranged to minimize vertical space usage.

## 🚀 Project Overview

This timeline component arranges items in horizontal lanes using a smart lane assignment algorithm. Items that don't overlap chronologically can share the same lane, creating a compact and readable visualization. The component includes interactive features like zooming, inline editing, and persistent user preferences.

## Developer Note
Hello Airtable Devs who are reviewing this code! This was such a fun challenge! Let me detail my thought process: For the first 15 minutes, I read the instructions multiple times to ensure I understood the requirements. Then I created a simple solution in 30 minutes using only React, no CSS, just to validate that my approach works. After that, I set up the project using Vite, TypeScript, Tailwind CSS, Zod, and React Icons. I then spent the next 2 hours polishing the code and adding small features (like localStorage sync and the ability to edit lanes). I'd love to write more detailed documentation about the whole process, but since I have only 10 minutes remaining, I'll leave that for a future opportunity.

IMPORTANT: 
→ Did you use AI? Sure! But only for repetitive/boilerplate tasks, such as creating this README, reorganizing the code as I instructed, and creating the header and footer, which are outside the project scope but are nice to have. 
→ Did you "VibeCode" it? Not at all! This is my only chance to show you my code and my abilities. The use of AI here was only to allow me to deliver fast and focus on what really matters: the problem, the solution, and the design decisions.

## 🛠️ Technology Stack

**Note:** This project was modernized from the original starter code to use:
- **Vite** instead of traditional Node.js server
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** for styling
- **Zod** for runtime schema validation
- **React 19** with modern hooks

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- Yarn or npm

### Getting Started

1. **Clone the repository**
   ```bash
   git clone git@github.com:gustavomaltez/airtable-timeline-assignment.git
   cd airtable-timeline-assignment
   ```

2. **Install dependencies**
   ```bash
   yarn install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   yarn dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the app

### Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn format` - Format code with Prettier
- `yarn format:check` - Check code formatting

## ✨ Features Implemented

### Core Requirements ✅
- **Timeline Visualization**: Horizontal lane layout for timeline items
- **Smart Lane Assignment**: Compact arrangement using the provided lane assignment algorithm
- **Date Handling**: Supports YYYY-MM-DD date format
- **Space-Efficient Layout**: Items that don't overlap share lanes

### Enhanced Features ✅
- **🔍 Zoom Functionality**: Zoom in/out with mouse controls or keyboard shortcuts (Ctrl+/-, Ctrl+0)
- **✏️ Inline Editing**: Click any timeline item to edit its name directly
- **💾 Persistent Storage**: Zoom level and timeline data persist between sessions
- **🎨 Color-Coded Items**: Each timeline item displays with its designated color
- **📱 Responsive Design**: Adapts to different screen sizes
- **⌨️ Keyboard Shortcuts**: Intuitive controls for power users

### Technical Architecture ✅
- **Event-Driven State Management**: Custom TimelineDataManager to manage timeline data
- **React Hooks**: Custom `useLanes()` hook for reactive data management
- **TypeScript**: Full type safety with proper interfaces and validation
- **Zod Schemas**: Runtime validation for timeline data
- **Professional UI**: Clean, modern interface with proper accessibility

## 🔄 Data Flow Architecture

```
Timeline Data ──► TimelineDataManager ──► useLanes Hook ──► React Components
     ▲                    │                                        │
     │                    ▼                                        │
Local Storage ◄── Database Layer ◄─── Event System ◄──────────────┘
```

## 🎯 What's Missing / Future Enhancements

### Not Implemented
- **Drag & Drop**: Ability to drag items to change start/end dates
- **Multi-day Item Spanning**: Visual representation of items spanning multiple days
- **Timeline Navigation**: Scroll to specific dates or time periods
- **Item Deletion**: Remove timeline items
- **Bulk Operations**: Select and modify multiple items

### Potential Improvements
- **Performance**: Virtualization for large datasets
- **Accessibility**: Enhanced screen reader support
- **Advanced Filtering**: Filter by date ranges, categories, or custom criteria

## 📝 Implementation Decisions

### Design Inspiration
I took inspiration from Airtable's own timeline view and color palette, studying how they present chronological data in a clean, professional manner. I also drew inspiration from popular project management tools like Gantt charts in Asana and Linear's roadmap views, focusing on how they handle overlapping items and maintain visual clarity. The compact lane assignment approach was inspired by how modern IDEs handle code folding and how swimming lane diagrams optimize vertical space usage.

### Technical Choices
I chose TypeScript over JavaScript because, with limited time, I couldn't afford to waste minutes debugging type-related issues. TypeScript's compile-time validation catches errors early and provides excellent IntelliSense. I selected Tailwind CSS for rapid styling without writing custom CSS from scratch, allowing me to focus on functionality rather than styling details. The event-driven architecture with TimelineDataManager was chosen to create a clean separation of concerns and make the data flow predictable and testable. Zod provides runtime validation that complements TypeScript's compile-time checks, ensuring data integrity throughout the application.

## 🧪 Testing Strategy

### Testing Approach
If I had more time, I would implement a comprehensive testing strategy:

**Unit Tests**: Test the lane assignment algorithm with various edge cases (overlapping dates, single-day events, gaps between items). Test the TimelineDataManager's event system and data persistence logic.

**Integration Tests**: Test user interactions like clicking to edit lane names, zoom controls, and keyboard shortcuts. Verify that state changes properly propagate through the event system.

**Visual Regression Tests**: Use tools like Chromatic or Percy to catch visual changes in the timeline rendering, especially important for layout algorithms.

**Performance Tests**: Test with large datasets (1000+ timeline items) to ensure the component remains responsive. Measure rendering times and memory usage.

**Accessibility Testing**: Ensure keyboard navigation works properly, screen readers can interpret the timeline structure, and color contrast meets WCAG guidelines.

### Current Testing Considerations
- **Manual Testing**: Interactive features tested through development
- **Type Safety**: TypeScript provides compile-time validation
- **Schema Validation**: Zod ensures runtime data integrity
- **Browser Testing**: Verified across modern browsers

## 🎨 What I Like About This Implementation

### Implementation Highlights
I'm particularly proud of several aspects of this implementation:

**Clean Architecture**: The event-driven TimelineDataManager creates a clear separation between data management and UI components, making the code maintainable and testable.

**User Experience**: The inline editing feature with escape/enter key handling feels natural and intuitive. The zoom functionality with both UI controls and keyboard shortcuts caters to different user preferences.

**Performance Considerations**: Using stable keys for React components prevents unnecessary re-renders, and the useMemo hook optimizes expensive lane assignment calculations.

**Type Safety**: Full TypeScript coverage with Zod validation creates a robust system that catches errors both at compile-time and runtime.

**Persistence**: The localStorage integration with proper error handling ensures user preferences are maintained across sessions without breaking the app if localStorage is unavailable.

## 🔄 What I Would Change

### Improvements for Next Time
If I were to approach this project again, I would make several changes:

**Component Architecture**: I'd break down components into smaller, more focused pieces. For example, separate the zoom controls into their own component and create reusable UI primitives.

**Testing from the Start**: I'd implement tests alongside development rather than after, following a TDD approach to ensure better code coverage and design.

**Drag & Drop Priority**: I'd prioritize implementing drag-and-drop functionality earlier, as it's a highly valuable user experience feature for timeline management.

**Performance Optimization**: I'd implement virtualization from the beginning to handle large datasets efficiently, even if not immediately necessary.

**Accessibility First**: I'd start with accessibility requirements in mind, ensuring keyboard navigation and screen reader support are built in rather than added later.

**State Management**: For a larger application, I might consider using Zustand or Redux Toolkit for more complex state management needs.

## 📊 Sample Data

The timeline component renders sample data from `src/data/lanes.ts`, which includes various timeline items with different:
- Start and end dates
- Colors for visual distinction
- Names and descriptions
- Overlapping and non-overlapping date ranges

## 📄 License

This project is created as part of the Airtable technical assignment.

---

*Built with ❤️ using React, TypeScript, and Vite*
