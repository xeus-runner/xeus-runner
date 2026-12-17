import Link from '@docusaurus/Link';
import { useCurrentSidebarCategory } from '@docusaurus/plugin-content-docs/client';

# Live examples

Each example shows a complete HTML page and runs it live below the code. Use the tabs to choose
whether the kernel runs in a web worker or in the main thread, then click Run.

<ul>
  {useCurrentSidebarCategory().items.map((item) => (
    <li key={item.href}>
      <Link to={item.href}>{item.label}</Link>
    </li>
  ))}
</ul>
