import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="view" id="v-soon">
      <div className="page-hero"><div className="wrap"><div className="crumbs"><Link href="/">Home</Link> › Not found</div><h1>Page not found</h1></div></div>
      <div className="wrap page-body">
        <section className="card soon">
          <div className="ico"><Icon name="search" size={40} /></div>
          <h2>We couldn’t find that page</h2>
          <p>The link may be out of date. Use the menu above, or go back to the homepage.</p>
          <Link className="btn" href="/">Back to home</Link>
        </section>
      </div>
    </section>
  );
}
