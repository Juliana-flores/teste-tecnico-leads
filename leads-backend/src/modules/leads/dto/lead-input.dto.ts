import { IsOptional, IsString, IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsCNPJ } from '../../../validator/cnpj.validator';

export class LeadInputDto {
  @ApiProperty({
    description: 'Nome do decisor ou contato principal associado ao lead',
    required: false,
    example: 'João da Silva',
  })
  @IsOptional()
  @IsString({ message: 'Nome deve ser um texto válido.' })
  name?: string;

  @ApiProperty({
    description: 'Endereço de e-mail corporativo ou profissional de contato',
    required: false,
    example: 'contato@gvc.com.br',
  })
  @IsOptional()
  @IsEmail({}, { message: 'E-mail informado é inválido.' })
  email?: string;

  @ApiProperty({
    description: 'Telefone comercial de contato com DDD',
    required: false,
    example: '11999999999',
  })
  @IsOptional()
  @IsString({ message: 'Telefone deve ser um texto válido.' })
  phone?: string;

  @ApiProperty({
    description: 'CNPJ oficial com 14 dígitos (formatado ou apenas números)',
    required: true,
    example: '33000167000101',
  })
  @IsNotEmpty({ message: 'O campo CNPJ é obrigatório.' })
  @IsCNPJ({ message: 'CNPJ inválido. Por favor, verifique a digitação.' })
  cnpj: string;
}
