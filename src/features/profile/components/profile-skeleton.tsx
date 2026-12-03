import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

// Stands in for ProfileHeader and ProfileIntro while the profile loads, with
// the same layout, so nothing jumps when it arrives.
export function ProfileSkeleton() {
  return (
    <>
      <section className="bg-card shadow-sm">
        <div className="mx-auto max-w-5xl">
          <Skeleton className="aspect-[2.7/1] max-h-100 rounded-t-none rounded-b-lg" />
          <div className="flex flex-col items-center gap-4 px-4 pb-6 md:flex-row md:items-end md:px-8">
            <Skeleton className="-mt-21 size-42 rounded-full ring-4 ring-card md:-mt-8" />
            <Skeleton className="h-9 w-56 md:mb-4" />
          </div>
        </div>
      </section>
      <div className="mx-auto grid max-w-5xl gap-4 p-4 md:grid-cols-5">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-5 w-48" />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
