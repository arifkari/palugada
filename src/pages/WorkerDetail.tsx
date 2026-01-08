import { useParams, Link, useNavigate } from 'react-router-dom';
import { useWorker } from '@/hooks/useWorkers';
import { useAuth } from '@/hooks/useAuth';
import { Header } from '@/components/Header';
import { BookingForm } from '@/components/BookingForm';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  ArrowLeft, 
  MapPin, 
  Star, 
  Clock, 
  Award, 
  CheckCircle2,
  MessageCircle,
  Briefcase
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const WorkerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { worker, loading, error } = useWorker(id);
  const { user } = useAuth();
  const { toast } = useToast();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleChat = () => {
    if (!user) {
      toast({
        title: 'Silakan login terlebih dahulu',
        description: 'Anda perlu login untuk menghubungi pekerja.',
      });
      navigate('/auth');
      return;
    }
    
    toast({
      title: 'Fitur dalam pengembangan',
      description: 'Fitur chat akan segera tersedia!',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container px-4 py-6 max-w-3xl">
          <Skeleton className="h-6 w-24 mb-6" />
          <div className="space-y-6">
            <div className="flex gap-6">
              <Skeleton className="h-32 w-32 rounded-full" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-5 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-32 w-full" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !worker) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container px-4 py-6">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </Link>
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold mb-2">Pekerja tidak ditemukan</h2>
            <p className="text-muted-foreground mb-4">{error || 'Data pekerja tidak tersedia.'}</p>
            <Button asChild>
              <Link to="/">Kembali ke Beranda</Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container px-4 py-6 max-w-3xl">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Daftar
        </Link>

        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Avatar */}
              <Avatar className="h-28 w-28 ring-4 ring-background shadow-lg mx-auto sm:mx-0">
                <AvatarImage src={worker.avatar_url || undefined} alt={worker.name} />
                <AvatarFallback className="bg-primary/10 text-primary text-3xl font-semibold">
                  {getInitials(worker.name)}
                </AvatarFallback>
              </Avatar>

              {/* Info */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h1 className="text-2xl font-bold">{worker.name}</h1>
                    <p className="text-lg text-muted-foreground">{worker.profession}</p>
                  </div>
                  
                  {worker.is_available ? (
                    <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100 self-center sm:self-start">
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      Tersedia
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="self-center sm:self-start">
                      Tidak Tersedia
                    </Badge>
                  )}
                </div>

                {/* Quick Stats */}
                <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-4">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {worker.location}
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-600 font-medium">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {worker.rating.toFixed(1)}
                  </span>
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {worker.experience_years} tahun pengalaman
                  </span>
                </div>

                {/* Badges */}
                <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                  {worker.rating >= 4.8 && (
                    <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100">
                      <Award className="mr-1 h-3 w-3" />
                      Top Rated
                    </Badge>
                  )}
                  {worker.experience_years >= 10 && (
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100">
                      <Briefcase className="mr-1 h-3 w-3" />
                      Bersertifikat
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        {worker.description && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="font-semibold mb-3">Tentang</h2>
              <p className="text-muted-foreground leading-relaxed">{worker.description}</p>
            </CardContent>
          </Card>
        )}

        {/* Skills */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <h2 className="font-semibold mb-3">Keahlian</h2>
            <div className="flex flex-wrap gap-2">
              {worker.skills?.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm py-1.5 px-3">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pricing & CTA */}
        <Card className="sticky bottom-4">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Tarif per hari</p>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(worker.daily_rate)}
                </p>
              </div>
              
              <div className="flex gap-3 w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  className="flex-1 sm:flex-none"
                  onClick={handleChat}
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat
                </Button>
                {worker.is_available && (
                  <div className="flex-1 sm:flex-none">
                    <BookingForm worker={worker} />
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default WorkerDetail;
