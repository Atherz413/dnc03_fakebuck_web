import { UserXIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

// loadProfile() calls notFound() for an unknown user or a malformed id.
export default function ProfileNotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <UserXIcon />
        </EmptyMedia>
        <EmptyTitle>ไม่พบโปรไฟล์นี้</EmptyTitle>
        <EmptyDescription>ลิงก์อาจไม่ถูกต้อง หรือบัญชีนี้อาจถูกลบไปแล้ว</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link href="/">กลับไปหน้าหลัก</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
