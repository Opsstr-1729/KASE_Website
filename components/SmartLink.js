import Link from 'next/link';
import { extProps, isExternal } from '@/lib/util';

/**
 * Renders a Next.js Link for internal paths, a normal <a> for outside sites,
 * or – when there is no URL yet – a button that shows a "coming soon" note.
 */
export default function SmartLink({ href, className, children, pending, ...rest }) {
  if (!href) {
    return (
      <button type="button" className={className} data-pending={pending || 'This link'} {...rest}>
        {children}
      </button>
    );
  }
  if (isExternal(href) || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return <a href={href} className={className} {...extProps(href)} {...rest}>{children}</a>;
  }
  return <Link href={href} className={className} {...rest}>{children}</Link>;
}
