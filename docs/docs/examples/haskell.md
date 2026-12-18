import LiveExample from '@site/src/components/LiveExample';

# Haskell

Run a Haskell kernel in the browser to compute primes and Fibonacci numbers, and show the output in the `target` element.

<LiveExample name="haskell">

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
      type: 'haskell',
      messageHandler: new DOMMessageHandler({ targetElement: 'target', progressElement: 'progress' }),
      worker: true
    });
    let code = `
import System.Info
import Data.Version`;
    kernel.execute({ code });

    code = `putStrLn ("Haskell: " ++ compilerName ++ " " ++ showVersion compilerVersion)`;
    kernel.execute({ code });

    code = `
primes :: [Int]
primes = sieve [2..]

sieve :: [Int] -> [Int]
sieve (p:xs) = p : sieve [x | x <- xs, mod x p /= 0]

take 15 primes`;
    kernel.execute({ code });

    code = `
fibs :: [Integer]
fibs = 0 : 1 : zipWith (+) fibs (tail fibs)

fibs !! 100`;
    kernel.execute({ code });
  </script>
</body>
</html>
```

</LiveExample>
