# Browser using a CDN

This is the quickest way to try `xeus-runner` as there is nothing to install or build. You write a
single HTML file that imports the prebuilt `xeus-runner` bundle from a CDN, and open it in a
browser.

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
  <script type="module">
    import { DOMMessageHandler, XeusKernel }
      from 'https://cdn.jsdelivr.net/npm/@xeus-runner/xeus-runner@VERSION/dist_web/xeus-runner.js';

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

- Imports `XeusKernel` and `DOMMessageHandler` from the `xeus-runner` bundle on the
  [jsDelivr](https://www.jsdelivr.com/) CDN.
- Creates a Python kernel with `matplotlib` installed, that runs in a web worker.
- Uses a [`DOMMessageHandler`](../api/classes/DOMMessageHandler) to add whatever the kernel returns
  to the `<div>` with the ID `target`.
- Executes some Python code to display a line plot in the web page.

## Run it

Open `index.html` from your file system in a web browser. You do not need a web server.

The first time you do this it takes a little while to download the kernel and packages. When it
is finished you will see the Python code followed by the plot.

## Notes

- The `<style>` block is needed as `DOMMessageHandler` does not apply any styling itself. It adds
  CSS classes such as `xr-code`, `xr-stdout`, `xr-stderr` and `xr-image` to the elements that it
  creates, which you can use to style the output however you like. For a fuller example see the
  [`example.css`](https://github.com/xeus-runner/xeus-runner/blob/main/examples/assets_web/example.css)
  file used by the examples in the `xeus-runner` repository.
- The `xeus-runner` version is pinned in the CDN URL. This is recommended as the API is not yet
  stable.
- You can use the [unpkg](https://unpkg.com/) CDN instead by changing the import URL to:

  ```js
  'https://unpkg.com/@xeus-runner/xeus-runner@VERSION/dist_web/xeus-runner.js'
  ```

- The JavaScript can be moved to a separate file that is loaded using
  `<script type="module" src="main.js"></script>`, but then you need to serve the files using a web
  server as browsers do not load module scripts from local files.
