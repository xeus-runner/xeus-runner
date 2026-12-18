import LiveExample from '@site/src/components/LiveExample';

# Octave

Run an Octave kernel in the browser to solve a linear system, and show the output in the `target` element.

<LiveExample name="octave">

```html live
<!DOCTYPE html>
<html>
<body>
  <span id="progress"></span>
  <div id="target"></div>
  <script type="module">
    import { DOMMessageHandler, XeusKernel }
      from 'https://cdn.jsdelivr.net/npm/@xeus-runner/xeus-runner@VERSION/dist_web/xeus-runner.js';

    const kernel = new XeusKernel({
      type: 'octave',
      messageHandler: new DOMMessageHandler({ targetElement: 'target', progressElement: 'progress' }),
      worker: true
    });
    let code = `
disp(["Octave: ", version()])
disp(["Platform: ", computer()])`;
    kernel.execute({ code });

    code = `
A = magic(3)
b = [1; 2; 3]
x = inv(A) * b`;
    kernel.execute({ code });
  </script>
</body>
</html>
```

</LiveExample>
