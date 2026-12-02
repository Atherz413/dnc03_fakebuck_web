'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlertIcon } from 'lucide-react';
import { useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import {
  registerAction,
  type RegisterActionResult,
} from '../actions/register.action';
import {
  registerSchema,
  type RegisterFormInput,
  type RegisterFormValues,
} from '../schemas/register.schema';

const CONNECTION_ERROR = 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่อีกครั้ง';

export function RegisterForm() {
  const form = useForm<RegisterFormInput, unknown, RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    // Validate a field once the user leaves it, then on every change.
    mode: 'onTouched',
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });
  const [isPending, startTransition] = useTransition();

  function onSubmit(values: RegisterFormValues) {
    startTransition(async () => {
      let result: RegisterActionResult;

      try {
        result = await registerAction(values);
      } catch (error) {
        // The action never throws, so this is the Next.js server being
        // unreachable or crashing. Show it here instead of the error boundary.
        console.error(error);
        form.setError('root.server', { message: CONNECTION_ERROR });
        return;
      }

      if (!result.ok) {
        const names = Object.keys(result.fieldErrors) as Array<
          keyof RegisterFormInput
        >;

        for (const name of names) {
          const message = result.fieldErrors[name];

          if (message) {
            form.setError(name, { type: 'server', message });
          }
        }

        // A root error is cleared by RHF on the next submit.
        if (result.formError) {
          form.setError('root.server', { message: result.formError });
        }
      }
    });
  }

  const formError = form.formState.errors.root?.server?.message;

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        {formError && (
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>{formError}</AlertTitle>
          </Alert>
        )}
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>อีเมล</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="email"
                autoComplete="email"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>รหัสผ่านใหม่</FieldLabel>
              <Input
                {...field}
                onChange={(event) => {
                  field.onChange(event);
                  // Keep "passwords don't match" in sync, but only once the
                  // user has visited the confirm field.
                  if (form.getFieldState('confirmPassword').isTouched) {
                    void form.trigger('confirmPassword');
                  }
                }}
                id={field.name}
                type="password"
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
              />
              <FieldDescription>
                8–128 ตัวอักษร ใช้ได้เฉพาะ A-Z a-z 0-9 และ @ _ !
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="confirmPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>ยืนยันรหัสผ่าน</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="password"
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Button type="submit" variant="success" size="lg" disabled={isPending}>
          {isPending && <Spinner data-icon="inline-start" />}
          สมัครใช้งาน
        </Button>
      </FieldGroup>
    </form>
  );
}
