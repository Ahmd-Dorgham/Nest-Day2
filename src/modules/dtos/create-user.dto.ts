import {
  IsEmail,
  IsString,
  MinLength,
  IsNumber,
  Matches,
  IsOptional,
  Min,
  Max,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  @MinLength(8)
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/)
  password: string;

  @ApiProperty()
  @IsString()
  fullName: string;

  @ApiProperty()
  @IsNumber()
  @Min(16)
  @Max(60)
  age: number;

  @ApiProperty()
  @Matches(/^01\d{9}$/)
  mobileNumber: string;

  @ApiProperty()
  @IsOptional()
  role: string;
}
