# Project Roadmap

## Implemented Features
- [x] **Authentication Flow**: Login, Register, Logout (Redux state management).
- [x] **My Recipes View**: Displaying recipes from Redux state.
- [x] **Posted Recipes View**: Fetching and displaying user recipes from the API.
- [x] **Recipe Details**: Viewing recipe ingredients and cooking method.
- [x] **Add Recipe UI**: Form for creating recipes (currently implemented with local Redux state only).

## To Be Implemented / Pending Tasks

### 1. Recipe Management (CRUD)
- [ ] **Edit Recipe Logic**: 
    - Implement `onEdit` function in `RecipePage`.
    - Create/Reuse a form to update recipe details.
    - Connect to API/Redux to update the recipe.
- [ ] **Delete Recipe Logic**:
    - Implement `onDelete` function in `RecipePage`.
    - Add confirmation dialog.
    - Connect to API/Redux to delete the recipe.
- [ ] **Save Recipe Persistence**:
    - Enable API integration in `AddRecipePage` (currently commented out).
    - Ensure recipes are saved to the user's permanent list in the backend, not just local session state.

### 2. My Account Page Polish
- [ ] **UI Improvements**: Enhance the visual design of the profile page.
- [ ] **Additional Info**: Potentially add "Member since" or recipe counts.

### 3. General Improvements
- [ ] **Code Cleaning**: Refactor code, remove unused comments (like the commented-out mutation code in AddRecipePage), and ensure consistent styling.

### 4. New Requirements
- [ ] **Search Functionality**:
    - [ ] Create search bar UI.
    - [ ] Filter recipes by name/ingredients (Local or API side).
- [ ] **Recipe Privacy (Public/Private)**:
    - [ ] Add `isPublic` toggle in Add/Edit flow.
    - [ ] Filter lists based on privacy status.
- [ ] **Environment Variables**:
    - [ ] Setup `.env` support (e.g., `react-native-dotenv`).
    - [ ] Replace hardcoded API URLs with env variables.
