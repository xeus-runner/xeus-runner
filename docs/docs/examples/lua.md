import LiveExample from '@site/src/components/LiveExample';

# Lua

Run a Lua kernel in the browser to compute Fibonacci numbers and sort a table, and show the output in the `target` element.

<LiveExample name="lua">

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
      type: 'lua',
      messageHandler: new DOMMessageHandler({ targetElement: 'target', progressElement: 'progress' }),
      worker: true
    });
    let code = `print("Lua: " .. _VERSION)`;
    kernel.execute({ code });

    code = `
memo = {1, 1}
function fib(n)
  if not memo[n] then
    memo[n] = fib(n - 1) + fib(n - 2)
  end
  return memo[n]
end

for n = 10, 50, 10 do
  print(string.format("fib(%d) = %d", n, fib(n)))
end`;
    kernel.execute({ code });
  </script>
</body>
</html>
```

</LiveExample>
