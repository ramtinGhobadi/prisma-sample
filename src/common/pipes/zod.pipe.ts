import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { ZodType, z } from 'zod';

@Injectable()
export class ValidationPipe<T extends ZodType> implements PipeTransform {
  constructor(private schema: T) {}

  transform(value: unknown) {
    if (typeof value !== 'object' || value === null) {
      throw new BadRequestException('Request body must be an object');
    }

    const result = this.schema.safeParse(value);

    if (!result.success) {
      const formatted = z.treeifyError(result.error);
      throw new BadRequestException({
        message: 'Validation failed',
        errors: formatted,
      });
    }

    return result.data as z.infer<T>;
  }
}
