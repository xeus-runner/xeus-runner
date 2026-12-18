# Node.js using a local copy

Instead of importing `xeus-runner` from `node_modules`, you can import the prebuilt `xeus-runner`
bundle for Node.js from a directory of your choice. The bundle is self-contained, so this is useful
if you want to run a JavaScript file somewhere that does not have a `node_modules` directory.

Only text output from the kernel is supported in Node.js currently, but this will be improved in
future.

## Obtain the bundle

The prebuilt bundle for Node.js is the `dist_node` directory of the `xeus-runner` npm package. In a
new empty directory, install the package, copy `dist_node` out of it, and delete the other files:

```bash
npm init -y
npm install @xeus-runner/xeus-runner@VERSION
cp -r node_modules/@xeus-runner/xeus-runner/dist_node .
rm -r node_modules package.json package-lock.json
```

## Create the JavaScript file

In the same directory create a file called `main.mjs` containing:

```js
import { XeusKernel } from './dist_node/xeus-runner.js';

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

- Imports `XeusKernel` from your local copy of the `xeus-runner` bundle.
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

- Only `main.mjs` and the `dist_node` directory are needed to run this, as the `dist_node` directory
  is self-contained.
- The files in `dist_node` must be kept together in the same directory, as `xeus-runner.js` loads
  the worker bundle and `unpack.wasm` from the directory that it is in.
- The `.js.map` files in `dist_node` are source maps that are only used for debugging.
- The file extension is `.mjs` so that `node` treats it as an ES module, which is needed for the
  `import` statement and the top-level `await`.
