# Chatbot Application Blueprint

## Overview

This document outlines the design and implementation of a floating chatbot application built with Angular. The chatbot is designed to be easily integrated into any web application, providing a persistent and interactive communication channel with users.

## Project Structure

The project is organized into the following parts:

1.  **`myapp`**: The original host application for the chatbot.
2.  **`chatbot`**: An Angular library that encapsulates the chatbot's functionality and UI.
3.  **`example-app`**: A standalone Angular application that demonstrates how to integrate and use the `chatbot` library.

## Style and Design

The chatbot features a modern and intuitive design, with a floating action button (FAB) that expands into a full chat window. The UI is clean and minimalist, with a focus on user experience.

*   **Color Palette**:
    *   Primary: `#007bff` (a vibrant blue)
    *   Background: `#f8f9fa` (a light gray)
    *   User Messages: `#007bff` (blue with white text)
    *   Bot Messages: `#e9ecef` (light gray with dark text)
*   **Typography**: A clean and readable sans-serif font.
*   **Animations**: The chat window slides in and out with a smooth animation. A typing indicator provides visual feedback when the bot is responding.

## Features

*   **Floating Chat Widget**: The chatbot is always accessible via a floating button, without interrupting the main application flow.
*   **Interactive Conversations**: Users can send and receive messages in real-time.
*   **Echo Bot**: The chatbot currently echoes the user's message, simulating a conversation.
*   **Typing Indicator**: A visual indicator shows when the bot is preparing a response.
*   **Automatic Scrolling**: The chat window automatically scrolls to the latest message.

## Example Application (`example-app`)

To provide a clear and practical demonstration of the `chatbot` library, a separate `example-app` has been created. This application showcases how to:

1.  **Install the Chatbot**: Although the `chatbot` is a local library in this project, this example demonstrates the import and usage as if it were an external package.
2.  **Integrate the Component**: The `ChatbotComponent` is imported into the `example-app`'s main component.
3.  **Render the Chatbot**: The `<lib-chatbot>` tag is added to the application's template to render the chatbot.

This example serves as a guide for developers who want to use the `chatbot` library in their own Angular projects.

## Implementation Details

*   **Angular Version**: The application is built with the latest version of Angular, leveraging modern features like standalone components and signals.
*   **Standalone Components**: All components are standalone, promoting a modular and maintainable architecture.
*   **Signals for State Management**: The chatbot's state (e.g., open/closed state, messages) is managed using Angular signals.
*   **`OnPush` Change Detection**: All components use `OnPush` change detection for optimal performance.
