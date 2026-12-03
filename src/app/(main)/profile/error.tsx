'use client';

import { CircleAlertIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

// The API failed for a reason other than an unknown user or a rejected token,
// e.g. it is down. Often temporary, so offer to try again.
export default function ProfileError({ retry }: { retry: () => void }) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CircleAlertIcon />
        </EmptyMedia>
        <EmptyTitle>โหลดโปรไฟล์ไม่สำเร็จ</EmptyTitle>
        <EmptyDescription>เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => retry()}>ลองใหม่</Button>
      </EmptyContent>
    </Empty>
  );
}
