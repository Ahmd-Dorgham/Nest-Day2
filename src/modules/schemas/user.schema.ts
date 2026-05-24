import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class User {
  @Prop({
    required: true,
    unique: true,
  })
  email!: string;

  @Prop({
    required: true,
  })
  password!: string;

  @Prop({
    required: true,
  })
  fullName!: string;

  @Prop({
    required: true,
  })
  age!: number;

  @Prop({
    required: true,
  })
  mobileNumber!: string;

  @Prop({
    default: 'normal',
    enum: ['admin', 'normal'],
  })
  role!: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
