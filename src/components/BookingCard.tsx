import { Booking, BookingStatus } from '@/types/booking';
import { useAuth } from '@/hooks/useAuth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Calendar, MapPin, Clock, Check, X } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface BookingCardProps {
  booking: Booking;
  onUpdateStatus: (bookingId: string, status: BookingStatus) => Promise<void>;
}

const statusConfig: Record<BookingStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  pending: { label: 'Menunggu', variant: 'secondary' },
  accepted: { label: 'Diterima', variant: 'default' },
  rejected: { label: 'Ditolak', variant: 'destructive' },
  completed: { label: 'Selesai', variant: 'outline' },
  cancelled: { label: 'Dibatalkan', variant: 'destructive' },
};

export function BookingCard({ booking, onUpdateStatus }: BookingCardProps) {
  const { profile } = useAuth();
  const isWorker = profile?.role === 'worker';
  const isClient = profile?.role === 'client';

  const otherParty = isWorker ? booking.client : booking.worker;
  const statusInfo = statusConfig[booking.status];

  const handleAccept = () => onUpdateStatus(booking.id, 'accepted');
  const handleReject = () => onUpdateStatus(booking.id, 'rejected');
  const handleComplete = () => onUpdateStatus(booking.id, 'completed');
  const handleCancel = () => onUpdateStatus(booking.id, 'cancelled');

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={otherParty?.avatar_url || ''} alt={otherParty?.name} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {otherParty?.name?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold">{otherParty?.name}</h3>
                {isClient && booking.worker?.profession && (
                  <p className="text-sm text-muted-foreground">{booking.worker.profession}</p>
                )}
              </div>
              <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
            </div>

            <div className="mt-3 space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>
                  {format(new Date(booking.booking_date), 'EEEE, d MMMM yyyy', { locale: id })}
                </span>
              </div>
              
              {booking.location && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="truncate">{booking.location}</span>
                </div>
              )}
              
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>
                  Dibuat {format(new Date(booking.created_at), 'd MMM yyyy, HH:mm', { locale: id })}
                </span>
              </div>
            </div>

            {booking.description && (
              <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                {booking.description}
              </p>
            )}

            {isClient && booking.worker?.daily_rate && (
              <p className="mt-2 font-semibold text-primary">
                Rp {booking.worker.daily_rate.toLocaleString('id-ID')}/hari
              </p>
            )}
          </div>
        </div>
      </CardContent>

      {/* Action buttons based on role and status */}
      <CardFooter className="border-t pt-4">
        {isWorker && booking.status === 'pending' && (
          <div className="flex gap-2 w-full">
            <Button onClick={handleAccept} className="flex-1" size="sm">
              <Check className="mr-2 h-4 w-4" />
              Terima
            </Button>
            <Button onClick={handleReject} variant="destructive" className="flex-1" size="sm">
              <X className="mr-2 h-4 w-4" />
              Tolak
            </Button>
          </div>
        )}

        {isWorker && booking.status === 'accepted' && (
          <Button onClick={handleComplete} className="w-full" size="sm">
            <Check className="mr-2 h-4 w-4" />
            Tandai Selesai
          </Button>
        )}

        {isClient && booking.status === 'pending' && (
          <Button onClick={handleCancel} variant="outline" className="w-full" size="sm">
            <X className="mr-2 h-4 w-4" />
            Batalkan
          </Button>
        )}

        {(booking.status === 'completed' || booking.status === 'rejected' || booking.status === 'cancelled') && (
          <p className="text-sm text-muted-foreground w-full text-center">
            Tidak ada aksi tersedia
          </p>
        )}
      </CardFooter>
    </Card>
  );
}
