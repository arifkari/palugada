import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useBookings } from '@/hooks/useBookings';
import { Profile } from '@/types/profile';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Calendar, Loader2, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface BookingFormProps {
  worker: Profile;
}

export function BookingForm({ worker }: BookingFormProps) {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { createBooking } = useBookings();
  const { toast } = useToast();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      navigate('/auth');
      return;
    }

    if (!bookingDate) {
      toast({
        title: 'Error',
        description: 'Pilih tanggal booking',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    try {
      await createBooking(worker.id, bookingDate, description, location);
      
      toast({
        title: 'Berhasil',
        description: 'Permintaan booking telah dikirim ke pekerja',
      });
      
      setOpen(false);
      setBookingDate('');
      setDescription('');
      setLocation('');
    } catch (error) {
      console.error('Booking error:', error);
      toast({
        title: 'Gagal',
        description: 'Tidak dapat membuat booking. Silakan coba lagi.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen && !user) {
      navigate('/auth');
      return;
    }
    setOpen(isOpen);
  };

  // Workers can't book other workers
  if (profile?.role === 'worker') {
    return null;
  }

  const minDate = format(new Date(), 'yyyy-MM-dd');

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full">
          <Calendar className="mr-2 h-5 w-5" />
          Booking Sekarang
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Booking {worker.name}</DialogTitle>
            <DialogDescription>
              {worker.profession} • Rp {worker.daily_rate?.toLocaleString('id-ID')}/hari
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="booking-date">Tanggal Pekerjaan *</Label>
              <Input
                id="booking-date"
                type="date"
                min={minDate}
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Lokasi Pekerjaan</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="location"
                  placeholder="Alamat lengkap lokasi"
                  className="pl-10"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi Pekerjaan</Label>
              <Textarea
                id="description"
                placeholder="Jelaskan pekerjaan yang dibutuhkan..."
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Kirim Booking
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
