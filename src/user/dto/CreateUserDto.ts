export class CreateUserDto {
  password: string;
  mobile: string;
  referenceCode?: string;
  confirmPassword: string;
}
