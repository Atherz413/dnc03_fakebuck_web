import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  return (
    // UI only for now. method="post" keeps the password out of the URL if the
    // form is submitted before a submit handler exists.
    <form method="post">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">อีเมล</FieldLabel>
          <Input id="email" name="email" type="email" autoComplete="email" />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">รหัสผ่านใหม่</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
          />
          <FieldDescription>
            8–128 ตัวอักษร ใช้ได้เฉพาะ A-Z a-z 0-9 และ @ _ !
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="confirmPassword">ยืนยันรหัสผ่าน</FieldLabel>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
          />
        </Field>
        <Button type="submit" variant="success" size="lg">
          สมัครใช้งาน
        </Button>
      </FieldGroup>
    </form>
  );
}
