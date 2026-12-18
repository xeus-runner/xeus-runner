import Link from '@docusaurus/Link';
import { useCurrentSidebarCategory } from '@docusaurus/plugin-content-docs/client';

# Tutorials

Each tutorial is a simple but complete example of one of the ways that `xeus-runner` can be
installed and run, either in a web browser or in Node.js.

<ul>
  {useCurrentSidebarCategory().items.map((item) => (
    <li key={item.href}>
      <Link to={item.href}>{item.label}</Link>
    </li>
  ))}
</ul>
