# CounterApp

CounterApp is my first Angular practice project. It is a small counter application that helped me understand how Angular connects component data, template interpolation, and button click events.

## Features

- Shows the current counter value.
- Increases the value with an `Increment` button.
- Decreases the value with a `decrement` button.
- Resets the value to `0` with a `Reset` button.

## What I Practiced

- Creating an Angular app with Angular CLI.
- Editing the root component.
- Displaying component data in the HTML template with interpolation.
- Handling button clicks with Angular event binding.
- Updating component state from TypeScript methods.
- Running the app locally during development.

## Tech Stack

- Angular
- TypeScript
- HTML
- CSS
- npm

This project was generated with Angular CLI version `21.2.11`.

## Project Structure

```text
CounterApp/
+-- src/
|   +-- app/
|   |   +-- app.ts
|   |   +-- app.html
|   |   +-- app.css
|   +-- main.ts
|   +-- styles.css
+-- angular.json
+-- package.json
+-- README.md
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Open the app in the browser:

```text
http://localhost:4200/
```

## Available Scripts

```bash
npm start
```

Runs the app locally with Angular CLI.

```bash
npm run build
```

Builds the app for production.

```bash
npm test
```

Runs the test suite.

## Main Code

The counter logic is in:

```text
src/app/app.ts
```

The UI is in:

```text
src/app/app.html
```

The component has one number variable, `num`, and three methods:

- `increment()` adds `1`.
- `decrement()` subtracts `1`.
- `reset()` sets the value back to `0`.

## Learning Note

This is a beginner project, but it covers an important Angular idea: the template reacts when component data changes. Clicking a button calls a TypeScript method, the method updates `num`, and Angular refreshes the value shown on the page.
