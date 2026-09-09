import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import {
  LayoutDashboard,
  FileText,
  WalletCards,
  UserRound,
  ClipboardList,
  ShieldCheck,
} from 'lucide-react';
import SignOut from '@/components/SignOut';
import PortalSidebar from '@/components/PortalSidebar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile, user } = await requireUser();
  const safeProfile = profile ?? {
    full_name: user.user_metadata?.full_name || user.user_metadata?.name || 'Member',
    email: user.email || '',
    role: 'member',
  };

  return (
    <div className="portal">
      <PortalSidebar>
        <Link className="brand" href="/dashboard">
          <span className="brand-mark">HG</span>
          <span>Harbor Grant Network</span>
        </Link>

        <div className="side-user">
          <b>{safeProfile.full_name || 'Member'}</b>
          <span>{safeProfile.email}</span>
        </div>

        <nav className="side-nav">
          <Link href="/dashboard"><LayoutDashboard size={17}/>Overview</Link>
          <Link href="/dashboard/profile"><UserRound size={17}/>Profile</Link>
          <Link href="/dashboard/withdrawals"><WalletCards size={17}/>Payment requests</Link>
          <Link href="/dashboard/documents"><FileText size={17}/>Documents</Link>
          <Link href="/dashboard/request-delivery"><ClipboardList size={17}/>Documentation delivery</Link>
          <Link href="/auth/change-password"><ShieldCheck size={17}/>Password</Link>
          {safeProfile.role === 'admin' && <Link href="/admin"><ShieldCheck size={17}/>Admin</Link>}
        </nav>

        <SignOut />
      </PortalSidebar>

      <main className="portal-main">{children}</main>
    </div>
  );
}
