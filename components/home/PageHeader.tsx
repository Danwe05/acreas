import Link from 'next/link';

interface Breadcrumb {
  label: string;
  href: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs: Breadcrumb[];
}

export default function PageHeader({ title, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2>{title}</h2>
          </div>
          <div className="col-12">
            {breadcrumbs.map((crumb, index) => (
              <Link key={index} href={crumb.href}>
                {crumb.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}