import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';
import { cnpj } from 'cpf-cnpj-validator';

/**
 * Custom class-validator decorator for Brazilian CNPJ.
 * Cleans non-digits and validates check digits.
 */
export function IsCNPJ(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isCNPJ',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (typeof value !== 'string') return false;
          const cleanValue = value.replace(/\D/g, '');
          return cnpj.isValid(cleanValue);
        },
        defaultMessage(args: ValidationArguments) {
          return 'CNPJ inválido. Por favor, verifique a digitação.';
        }
      },
    });
  };
}
