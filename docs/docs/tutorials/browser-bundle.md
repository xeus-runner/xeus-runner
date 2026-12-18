# Browser building your own bundle

If you are writing a TypeScript or JavaScript project that is bundled for the browser, you can
install `xeus-runner` as an npm dependency and import it in the usual way. This tutorial uses
TypeScript and the [esbuild](https://esbuild.github.io/) bundler.

You will create four files in a new empty directory: `package.json`, `index.html`, `main.ts` and
`build.mjs`.

## Create the project

Create a file called `package.json` containing:

```json
{
  "name": "xeus-runner-tutorial",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "node build.mjs",
    "serve": "npx static-handler --port 8000 dist/"
  }
}
```

Then install `xeus-runner`, and the packages needed to build the bundle as development
dependencies:

```bash
npm install @xeus-runner/xeus-runner@VERSION
npm install --save-dev esbuild path-browserify
```

## Create the HTML file

Create a file called `index.html` containing:

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    .xr-code, .xr-stdout, .xr-stderr { font-family: monospace; white-space: pre; }
  </style>
</head>
<body>
  <div id="target"></div>
  <script type="module" src="main.js"></script>
</body>
</html>
```

## Create the TypeScript file

Create a file called `main.ts` containing:

```ts
import { DOMMessageHandler, XeusKernel } from '@xeus-runner/xeus-runner';

const kernel = new XeusKernel({
  type: 'python',
  packages: ['matplotlib'],
  messageHandler: new DOMMessageHandler({ targetElement: 'target' }),
  worker: true
});

const code = `
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 3, 2, 4])
ax.set_title('Matplotlib line plot');`;
kernel.execute({ code });
```

This:

- Imports `XeusKernel` and `DOMMessageHandler` from the `xeus-runner` npm package.
- Creates a Python kernel with `matplotlib` installed, that runs in a web worker.
- Uses a [`DOMMessageHandler`](../api/classes/DOMMessageHandler) to add whatever the kernel returns
  to the `<div>` with the ID `target`.
- Executes some Python code to display a line plot in the web page.

## Create the build script

Create a file called `build.mjs` containing:

```js
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';

const outdir = 'dist';

await build({
  entryPoints: ['main.ts'],
  outdir,
  bundle: true,
  format: 'esm',
  loader: { '.wasm': 'empty' },
  alias: { path: 'path-browserify' },
  external: ['node:*', 'fs', 'crypto'],
});

copyFileSync('index.html', join(outdir, 'index.html'));

const xeusRunnerDir = 'node_modules/@xeus-runner/xeus-runner/dist_web';
for (const file of ['coincident_web_worker_impl.js', 'comlink_web_worker_impl.js', 'unpack.wasm']) {
  copyFileSync(join(xeusRunnerDir, file), join(outdir, file));
}
```

This:

- Bundles `main.ts` and everything that it imports, including `xeus-runner`, into `dist/main.js`.
  The `loader`, `alias` and `external` options are needed to bundle `xeus-runner` for the browser.
- Copies `index.html` into `dist`.
- Copies the prebuilt web worker bundles and `unpack.wasm` from the `xeus-runner` npm package into
  `dist`, as these are loaded at runtime from the directory that `main.js` is in.

## Build and run it

Build the bundle using:

```bash
npm run build
```

Then serve the `dist` directory using:

```bash
npm run serve
```

and open http://localhost:8000/ in a web browser.

The first time you do this it takes a little while to download the kernel and packages. When it
is finished you will see the Python code followed by the plot.

## Notes

- The `<style>` block is needed as `DOMMessageHandler` does not apply any styling itself. It adds
  CSS classes such as `xr-code`, `xr-stdout`, `xr-stderr` and `xr-image` to the elements that it
  creates, which you can use to style the output however you like. For a fuller example see the
  [`example.css`](https://github.com/xeus-runner/xeus-runner/blob/main/examples/assets_web/example.css)
  file used by the examples in the `xeus-runner` repository.
- `esbuild` converts the TypeScript to JavaScript but does not check the types. To check them,
  install `typescript` and run `tsc --noEmit`.
- To use JavaScript instead of TypeScript, rename `main.ts` to `main.js` and change the
  `entryPoints` in `build.mjs` to match.
- If you serve `unpack.wasm` from somewhere other than the directory that `main.js` is in, pass the
  `untarjsBaseUrl` option to the `XeusKernel` constructor.
