import { ClockIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatJoinDate } from '../format';
import type { Profile } from '../types';

// The "Intro" card on the left of a Facebook profile: the bio, then details.
export function ProfileIntro({ profile }: { profile: Profile }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>แนะนำตัว</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {profile.bio && <p className="text-center">{profile.bio}</p>}
        <p className="flex items-center gap-2">
          <ClockIcon className="text-muted-foreground" />
          เข้าร่วมเมื่อ {formatJoinDate(profile.createdAt)}
        </p>
      </CardContent>
    </Card>
  );
}
