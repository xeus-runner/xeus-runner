# Browser using a local copy

Instead of importing the prebuilt `xeus-runner` bundle from a CDN, you can serve your own copy of it
alongside your HTML file. There is still nothing to build, but you do need `npm` to obtain the
bundle and a web server to serve the files.

## Obtain the bundle

The prebuilt bundle for browsers is the `dist_web` directory of the `xeus-runner` npm package. In a
new empty directory, install the package, copy `dist_web` out of it, and delete the other files:

```bash
npm init -y
npm install @xeus-runner/xeus-runner@VERSION
cp -r node_modules/@xeus-runner/xeus-runner/dist_web .
rm -r node_modules package.json package-lock.json
```

## Create the HTML file

In the same directory create a file called `index.html` containing:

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
  <script type="module">
    import { DOMMessageHandler, XeusKernel } from './dist_web/xeus-runner.js';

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
  </script>
</body>
</html>
```

This:

- Imports `XeusKernel` and `DOMMessageHandler` from your local copy of the `xeus-runner` bundle.
- Creates a Python kernel with `matplotlib` installed, that runs in a web worker.
- Uses a [`DOMMessageHandler`](../api/classes/DOMMessageHandler) to add whatever the kernel returns
  to the `<div>` with the ID `target`.
- Executes some Python code to display a line plot in the web page.

## Run it

Serve the directory using a web server, for example:

```bash
npx static-handler --port 8000 .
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
- Only `index.html` and the `dist_web` directory need to be served, as the `dist_web` directory is
  self-contained.
- The files in `dist_web` must be kept together in the same directory, as `xeus-runner.js` loads the
  web worker bundles and `unpack.wasm` from the directory that it is in.
- The `.js.map` files in `dist_web` are source maps that are only used for debugging.
