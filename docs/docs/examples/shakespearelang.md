import LiveExample from '@site/src/components/LiveExample';

# Shakespearelang

Run a Shakespearelang kernel in the browser to print the alphabet, and show the output in the `target` element.

<LiveExample name="shakespearelang">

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
      type: 'shakespearelang',
      messageHandler: new DOMMessageHandler({ targetElement: 'target', progressElement: 'progress' }),
      worker: true
    });
    const code = `
The Alphabet.

Romeo, a letter.
Juliet, a counter.

                    Act I: The alphabet.

                    Scene I: Setting the stage.

[Enter Romeo and Juliet]

Juliet:
 You are as big as a big big big big big big cat.

Romeo:
 You are as big as the sum of a big big big big cat and the sum of a big big big cat and a big cat.

                    Scene II: Speaking each letter.

Juliet:
 You are as good as the sum of yourself and a cat. Speak your mind!

Romeo:
 You are as good as the difference between yourself and a cat.
 Are you better than nothing?

Juliet:
 If so, let us return to scene II.

Romeo:
 You are as big as the sum of a big big big cat and a big cat. Speak your mind!

[Exeunt]`;
    kernel.execute({ code });
  </script>
</body>
</html>
```

</LiveExample>
