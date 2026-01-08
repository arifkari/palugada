import { Link } from 'react-router-dom';
import { Profile } from '@/types/profile';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MapPin, Star, Award, CheckCircle2 } from 'lucide-react';

interface WorkerCardProps {
  worker: Profile;
}

export function WorkerCard({ worker }: WorkerCardProps) {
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

  return (
    <Link to={`/worker/${worker.id}`}>
      <Card className="group h-full cursor-pointer transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5">
        <CardContent className="p-4">
          <div className="flex gap-4">
            {/* Avatar */}
            <Avatar className="h-16 w-16 ring-2 ring-background shadow-sm">
              <AvatarImage src={worker.avatar_url || undefined} alt={worker.name} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {getInitials(worker.name)}
              </AvatarFallback>
            </Avatar>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {worker.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{worker.profession}</p>
                </div>
                
                {/* Availability Badge */}
                {worker.is_available ? (
                  <Badge variant="secondary" className="shrink-0 bg-green-100 text-green-700 border-green-200">
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                    Tersedia
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="shrink-0">
                    Tidak Tersedia
                  </Badge>
                )}
              </div>

              {/* Location & Rating */}
              <div className="mt-2 flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {worker.location}
                </span>
                <span className="flex items-center gap-1 text-amber-600 font-medium">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {worker.rating.toFixed(1)}
                </span>
              </div>

              {/* Skills */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {worker.skills?.slice(0, 3).map((skill) => (
                  <Badge key={skill} variant="outline" className="text-xs font-normal">
                    {skill}
                  </Badge>
                ))}
                {(worker.skills?.length || 0) > 3 && (
                  <Badge variant="outline" className="text-xs font-normal">
                    +{worker.skills!.length - 3}
                  </Badge>
                )}
              </div>

              {/* Rate & Badges */}
              <div className="mt-3 flex items-center justify-between">
                <p className="font-semibold text-primary">
                  {formatCurrency(worker.daily_rate)}
                  <span className="text-xs font-normal text-muted-foreground">/hari</span>
                </p>
                
                {worker.rating >= 4.8 && (
                  <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100">
                    <Award className="mr-1 h-3 w-3" />
                    Top Rated
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
