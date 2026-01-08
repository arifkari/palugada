import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { HardHat, LogOut, User, Settings, ClipboardList } from 'lucide-react';

export function Header() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <HardHat className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">Palu Gada</span>
        </Link>

        <nav className="flex items-center gap-2">
          {user ? (
            <>
              <div className="hidden items-center gap-2 sm:flex">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {profile?.name || user.email}
                </span>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/bookings">
                  <ClipboardList className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Booking</span>
                </Link>
              </Button>
              {profile?.role === 'worker' && (
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/profile">
                    <Settings className="mr-2 h-4 w-4" />
                    <span className="hidden sm:inline">Profil</span>
                  </Link>
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Keluar</span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/auth">Masuk</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/auth?tab=signup">Daftar</Link>
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
