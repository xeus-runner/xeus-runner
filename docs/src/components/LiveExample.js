import useBaseUrl from '@docusaurus/useBaseUrl';
import CodeBlock from '@theme/CodeBlock';
import TabItem from '@theme/TabItem';
import Tabs from '@theme/Tabs';

// Show the child html code block and its runnable live page in web worker and main thread tabs.
export default function LiveExample({ name, children }) {
  const src = useBaseUrl(`/live/${name}.html`);
  const code = children.props.children.props.children;
  const tab = (label, worker) => (
    <TabItem value={label} label={label}>
      <CodeBlock language="html">
        {worker ? code : code.replace('worker: true', 'worker: false')}
      </CodeBlock>
      <iframe
        title={label}
        src={worker ? src : `${src}?main`}
        style={{ width: '100%', border: 'none' }}
      />
    </TabItem>
  );
  return (
    <Tabs lazy>
      {tab('Web worker', true)}
      {tab('Main thread', false)}
    </Tabs>
  );
}
