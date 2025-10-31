import type { User } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Heart, Coins, User as UserIcon, Star, BarChart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProfilePanelProps = {
  user: User;
};

export default function ProfilePanel({ user }: ProfilePanelProps) {
  const healthPercentage = (user.currentHealth / user.maxHealth) * 100;
  const xpPercentage = (user.xp / user.xpToNextLevel) * 100;
  const avatarImage = PlaceHolderImages.find(img => img.id === 'adventurer-avatar');

  return (
    <Card>
      <CardHeader className="flex flex-row items-center space-x-4 pb-4">
        <Avatar className="h-16 w-16">
          {avatarImage && <AvatarImage src={avatarImage.imageUrl} data-ai-hint={avatarImage.imageHint} />}
          <AvatarFallback>
            <UserIcon className="h-8 w-8" />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-xl font-bold">{user.name}</CardTitle>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
             <Star className="w-4 h-4 text-yellow-500" />
             <span>Level {user.level}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium flex items-center"><Heart className="w-4 h-4 mr-2 text-destructive" /> Health</span>
              <span className="text-sm text-muted-foreground">{user.currentHealth} / {user.maxHealth}</span>
            </div>
            <Progress value={healthPercentage} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium flex items-center"><BarChart className="w-4 h-4 mr-2 text-green-500" /> Experience</span>
              <span className="text-sm text-muted-foreground">{user.xp} / {user.xpToNextLevel}</span>
            </div>
            <Progress value={xpPercentage} className="h-2 bg-green-500/20 [&>*]:bg-green-500" />
          </div>
          <div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium flex items-center"><Coins className="w-4 h-4 mr-2 text-primary" /> Money</span>
              <span className="text-lg font-bold text-primary">{user.money}g</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
