import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useBookings } from '@/hooks/useBookings';
import { BookingCard } from '@/components/BookingCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Calendar, Loader2, ClipboardList } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { BookingStatus } from '@/types/booking';

const Bookings = () => {
  const navigate = useNavigate();
  const { user, profile, loading: authLoading } = useAuth();
  const { bookings, loading, updateBookingStatus } = useBookings();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  const handleUpdateStatus = async (bookingId: string, status: BookingStatus) => {
    try {
      await updateBookingStatus(bookingId, status);
      toast({
        title: 'Berhasil',
        description: `Status booking berhasil diperbarui`,
      });
    } catch (error) {
      console.error('Update error:', error);
      toast({
        title: 'Gagal',
        description: 'Tidak dapat memperbarui status booking',
        variant: 'destructive',
      });
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const activeBookings = bookings.filter(b => b.status === 'accepted');
  const historyBookings = bookings.filter(b => 
    ['completed', 'rejected', 'cancelled'].includes(b.status)
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </Link>
          <h1 className="font-semibold">
            {profile?.role === 'worker' ? 'Pesanan Masuk' : 'Booking Saya'}
          </h1>
          <div className="w-20" />
        </div>
      </header>

      {/* Main */}
      <main className="container max-w-2xl py-6 px-4">
        {bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <ClipboardList className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold">Belum ada booking</h2>
            <p className="text-muted-foreground mt-1">
              {profile?.role === 'worker' 
                ? 'Anda belum menerima pesanan dari klien'
                : 'Anda belum melakukan booking pekerja'}
            </p>
            {profile?.role === 'client' && (
              <Button asChild className="mt-4">
                <Link to="/">
                  <Calendar className="mr-2 h-4 w-4" />
                  Cari Pekerja
                </Link>
              </Button>
            )}
          </div>
        ) : (
          <Tabs defaultValue="pending" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pending" className="relative">
                Menunggu
                {pendingBookings.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {pendingBookings.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="active">Aktif</TabsTrigger>
              <TabsTrigger value="history">Riwayat</TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4">
              {pendingBookings.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Tidak ada booking menunggu
                </p>
              ) : (
                pendingBookings.map(booking => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))
              )}
            </TabsContent>

            <TabsContent value="active" className="space-y-4">
              {activeBookings.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Tidak ada booking aktif
                </p>
              ) : (
                activeBookings.map(booking => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))
              )}
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              {historyBookings.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Belum ada riwayat booking
                </p>
              ) : (
                historyBookings.map(booking => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))
              )}
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
};

export default Bookings;
