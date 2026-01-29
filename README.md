# Recipe Organizer Project

A comprehensive full-stack application designed to help users manage their recipes efficiently. This project features a robust backend API and a responsive mobile frontend, offering a seamless experience for organizing and accessing culinary collections.

## Features

- **User Authentication**: Secure Login and Registration functionality to keep user data private.
- **Recipe Management**: distinct features to Create, View, Update, and Delete recipes.
- **Offline Support**: Robust local storage integration ensuring recipes are accessible even without an internet connection, synchronizing data when online.
- **Responsive UI**: A polished user interface that adapts to user preferences.

## UI/UX & Styling

- **Design System**: Built with a centralized color palette (`colors.js`) ensuring consistency across the application.
- **Theming**: Fully supports **Light** and **Dark** modes, automatically adapting to the user's system preferences or manual assignment.
- **Visuals**: Clean, modern aesthetics with intuitive navigation and responsive layout design.

## Tech Stack

### Backend
- **Framework**: C# .NET 9.0 Web API

### Frontend
- **Framework**: React Native (JavaScript)
- **State Management**: Redux Toolkit, Redux Persist
- **Data Fetching**: React Query (TanStack Query), Axios
- **Navigation**: React Navigation (Stack & Bottom Tabs)

## Team Size

**1**

## Installation Guide

Follow these steps to set up the project locally.

### Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (LTS recommended)
- [.NET 9.0 SDK](https://dotnet.microsoft.com/download)
- [Android Studio](https://developer.android.com/studio) or [Xcode](https://developer.apple.com/xcode/) (for iOS)

### Backend Setup

1.  Navigate to the API directory:
    ```bash
    cd API
    ```
2.  Restore dependencies:
    ```bash
    dotnet restore
    ```
3.  Run the application:
    ```bash
    dotnet run
    ```
    The API should now be running (typically at `http://localhost:5000` or similar, check console output).

### Frontend Setup

1.  Open a new terminal and navigate to the mobile app directory:
    ```bash
    cd RecipeOrganizerApp
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the Metro Bundler:
    ```bash
    npm start
    ```
4.  Run the application on your emulator/device:
    - For Android:
      ```bash
      npm run android
      ```
    - For iOS (macOS only):
      ```bash
      npm run ios
      ```
