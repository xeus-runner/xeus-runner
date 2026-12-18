# Node.js using JavaScript

This is the quickest way to try `xeus-runner` in Node.js. You install `xeus-runner` as an npm
dependency and write a single JavaScript file that is run directly by `node`, with nothing to build.

Only text output from the kernel is supported in Node.js currently, but this will be improved in
future.

## Create the project

In a new empty directory, create a `package.json` file and install `xeus-runner`:

```bash
npm init -y
npm install @xeus-runner/xeus-runner@VERSION
```

## Create the JavaScript file

Create a file called `main.mjs` containing:

```js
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

## Run it

```bash
node main.mjs
```

The first time you do this it takes a little while to download the kernel and packages. When it is finished you
will see the output of the Python `print` calls.

## Notes

- The file extension is `.mjs` so that `node` treats it as an ES module, which is needed for the
  `import` statement and the top-level `await`.
- Nothing is logged whilst the kernel is being created. To log to a file, import `FileLogger` and
  pass `logger: new FileLogger({ filename: 'xeus-runner.log' })` to the `XeusKernel` constructor.
- To write the kernel output directly to the terminal instead of returning it from `execute`, pass a
  [`TerminalMessageHandler`](../api/classes/TerminalMessageHandler) as the `messageHandler`.
