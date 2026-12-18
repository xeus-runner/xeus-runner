import LiveExample from '@site/src/components/LiveExample';

# SQLite

Run an SQLite kernel in the browser to create and query a table of planets, and show the output in the `target` element.

<LiveExample name="sqlite">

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
      type: 'sqlite',
      messageHandler: new DOMMessageHandler({ targetElement: 'target', progressElement: 'progress' }),
      worker: true
    });

    let code = `%CREATE planets.db`;
    kernel.execute({ code });

    code = `SELECT sqlite_version()`;
    kernel.execute({ code });

    code = `CREATE TABLE planets (name TEXT, type TEXT, radius_km REAL)`;
    kernel.execute({ code });

    code = `
INSERT INTO planets VALUES
  ('Mercury', 'rock', 2440), ('Venus', 'rock', 6052), ('Earth', 'rock', 6371),
  ('Mars', 'rock', 3390), ('Jupiter', 'gas', 69911), ('Saturn', 'gas', 58232),
  ('Uranus', 'ice', 25362), ('Neptune', 'ice', 24622)`;
    kernel.execute({ code });

    code = `SELECT name, radius_km FROM planets ORDER BY radius_km DESC LIMIT 3`;
    kernel.execute({ code });

    code = `
SELECT type, COUNT(*) AS count, ROUND(AVG(radius_km)) AS mean_radius_km
  FROM planets GROUP BY type ORDER BY mean_radius_km`;
    kernel.execute({ code });
  </script>
</body>
</html>
```

</LiveExample>
