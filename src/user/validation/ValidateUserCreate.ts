import { z } from 'zod';

const passwordRule = z
  .string({ message: 'رمز عبور الزامی است.' })
  .min(6, 'رمز عبور باید حداقل 6 کاراکتر باشد.')
  .max(128, 'رمز عبور نباید بیش از 128 کاراکتر باشد.');

const mobile = z
  .string({ message: 'شماره موبایل الزامی است.' })
  .regex(/^09\d{9}$/, 'شماره موبایل نامعتبر است. مثال: 09123456789');
const reference = z.string({ message: 'مرجع باید یک رشته باشد.' }).optional(); // اختیاری

export const ValidateUserCreate = z
  .object({
    password: passwordRule,
    confirmPassword: z.string({ message: 'تأیید رمز عبور الزامی است.' }),
    mobile: mobile,
    reference: reference,
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['confirmPassword'],
        message: 'رمز عبور و تکرار آن یکسان نیستند.',
      });
    }
  });
//todo complete
export type ValidateUserCreate = z.infer<typeof ValidateUserCreate>;
