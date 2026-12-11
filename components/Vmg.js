import Tabs from './Tabs';

/** Vision / Mission / Goal switcher on a teal card. */
export default function Vmg({ vmg, prefix, ...rest }) {
  const items = Object.entries(vmg || {}).map(([k, v]) => ({
    id: `${prefix}-${k.toLowerCase()}`, label: k, content: <><h3>{k}</h3><p>{v}</p></>,
  }));
  if (!items.length) return null;
  return <Tabs items={items} label="Vision, mission and goal" className="vmg" data-reveal="" {...rest} />;
}
