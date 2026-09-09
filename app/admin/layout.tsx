import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import {
  LayoutDashboard,
  Users,
  WalletCards,
  FilePenLine,
  ClipboardList,
  Settings,
  ArrowLeft,
} from 'lucide-react';
import SignOut from '@/components/SignOut';
import PortalSidebar from '@/components/PortalSidebar';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="portal">
      <PortalSidebar className="admin-side">
        <Link className="brand" href="/admin">
          <span className="brand-mark">HG</span>
          <span>Admin Console</span>
        </Link>

        <nav className="side-nav">
          <Link href="/admin"><LayoutDashboard size={17}/>Overview</Link>
          <Link href="/admin/users"><Users size={17}/>Users</Link>
          <Link href="/admin/grants"><WalletCards size={17}/>Grants</Link>
          <Link href="/admin/payment-methods"><WalletCards size={17}/>Payment methods</Link>
          <Link href="/admin/content"><FilePenLine size={17}/>Website content</Link>
          <Link href="/admin/documents"><FilePenLine size={17}/>Documents</Link>
          <Link href="/admin/requests"><ClipboardList size={17}/>Requests</Link>
          <Link href="/admin/settings"><Settings size={17}/>Settings</Link>
        </nav>

        <Link href="/" className="side-logout"><ArrowLeft size={17}/>Public website</Link>
        <SignOut />
      </PortalSidebar>

      <main className="portal-main">{children}</main>
    </div>
  );
}
