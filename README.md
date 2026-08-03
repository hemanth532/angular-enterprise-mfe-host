# Angular Enterprise MFE Host

This host application is part of the Angular Enterprise Microfrontend sample. It loads the remote product catalog from `http://localhost:4200/remoteEntry.js` and serves the host UI on port `4201`.

## Development server

To start the host application in development mode, run:

```bash
npm start
```

Then open your browser to `http://localhost:4201/`.

> Note: The remote product catalog app must also be running on `http://localhost:4200/` for the host catalog route to load successfully.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
npm run ng -- generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
npm run ng -- generate --help
```

## Building

To build the project, run:

```bash
npm run build
```

This will compile your project and store the build artifacts in the `dist/` directory.

## Running unit tests

To execute unit tests, run:

```bash
npm test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
