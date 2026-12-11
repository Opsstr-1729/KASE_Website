import Link from 'next/link';

export default function PageHero({ title, parent, intro, children }) {
  return (
    <div className="page-hero">
      <div className="wrap">
        <div className="crumbs"><Link href="/">Home</Link>{' › '}{parent || title}</div>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </div>
  );
}

/** Renders trusted HTML from the database (admin-edited content). */
export function Html({ html, className, as: Tag = 'div', ...rest }) {
  return <Tag className={className} data-html="" dangerouslySetInnerHTML={{ __html: html || '' }} {...rest} />;
}
