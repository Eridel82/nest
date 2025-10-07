import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema()
 class User {
    @Prop()
    id?: string; // --> ? --> puede que no exista el id
    
    @Prop({required: true, minlength: 3})
    nombre: string;
    
    @Prop({required: true, minlength: 3})
    apaterno: string;
    
    @Prop({required: true, minlength: 3})
    amaterno: string;

    @Prop({required: true, default:18})
    edad: number;
    
    @Prop({required: true})
    email: string;

}
const UserSchema = SchemaFactory.createForClass(User);

export{
    User,
    UserSchema
}
