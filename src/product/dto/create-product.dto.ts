import { IsArray, IsNumber, IsString } from "class-validator";

export class CreateProductDto {
    @IsString()
    name: string;

    @IsNumber()
    price: number;

    @IsString()
    description: string;

    @IsArray()
    images: string[];
    
    @IsString()
    main_image: string;
}
