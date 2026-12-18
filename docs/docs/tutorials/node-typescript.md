# Node.js using TypeScript

If you are writing a TypeScript project that runs in Node.js, you can install `xeus-runner` as an
npm dependency and import it in the usual way. This tutorial compiles the TypeScript to JavaScript
using `tsc`, and runs the JavaScript using `node`.

You will create three files in a new empty directory: `package.json`, `tsconfig.json` and `main.ts`.

Only text output from the kernel is supported in Node.js currently, but this will be improved in
future.

## Create the project

Create a file called `package.json` containing:

```json
{
  "name": "xeus-runner-tutorial",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc",
    "start": "node dist/main.js"
  }
}
```

Then install `xeus-runner`, and the packages needed to compile the TypeScript as development
dependencies:

```bash
npm install @xeus-runner/xeus-runner@VERSION
npm install --save-dev typescript @types/node
```

Create a file called `tsconfig.json` containing:

```json
{
  "compilerOptions": {
    "module": "esnext",
    "moduleResolution": "bundler",
    "target": "esnext",
    "rootDir": ".",
    "outDir": "dist",
    "strict": true,
    "skipLibCheck": true,
    "types": ["node"]
  },
  "include": ["main.ts"]
}
```

## Create the TypeScript file

Create a file called `main.ts` containing:

```ts
import { XeusKernel } from '@xeus-runner/xeus-runner';

const kernel = new XeusKernel({
  type: 'python',
  packages: ['numpy'],
  worker: true
});

const code = `
import numpy as np

x = np.array([1.5, 2.0, 3.5, 5.0, 4.5, 2.5, 6.0, 3.0, 5.5, 4.0])
print('Mean:', x.mean())
print('Standard deviation:', x.std())`;
const { stdout } = await kernel.execute({ code });
console.log(stdout);

kernel.dispose();
```

This:

- Imports `XeusKernel` from the `xeus-runner` npm package.
- Creates a Python kernel with `numpy` installed, that runs in a worker thread.
- Executes some Python code and waits for it to finish. No `messageHandler` is specified so the
  default [`TextMessageHandler`](../api/classes/TextMessageHandler) is used, and whatever the
  kernel writes to `stdout` is returned from the `execute` call.
- Prints the returned `stdout` to the terminal.
- Disposes of the kernel so that `node` can exit.

## Build and run it

Compile `main.ts` to `dist/main.js` using:

```bash
npm run build
```

Then run it using:

```bash
npm run start
```

The first time you do this it takes a little while to download the kernel and packages. When it is finished you
will see the output of the Python `print` calls.

## Notes

- `"type": "module"` in `package.json` is needed so that `node` treats `dist/main.js` as an ES
  module, which is needed for the `import` statement and the top-level `await`.
- `xeus-runner` is not bundled into `dist/main.js`, it is loaded from `node_modules` at runtime.
- Nothing is logged whilst the kernel is being created. To log to a file, import `FileLogger` and
  pass `logger: new FileLogger({ filename: 'xeus-runner.log' })` to the `XeusKernel` constructor.
- To write the kernel output directly to the terminal instead of returning it from `execute`, pass a
  [`TerminalMessageHandler`](../api/classes/TerminalMessageHandler) as the `messageHandler`.
