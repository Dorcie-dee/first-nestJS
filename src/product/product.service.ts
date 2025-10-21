import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {

  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>
  ){}


  async create(createProductDto: CreateProductDto) {
    const product = this.productRepo.create(createProductDto)
     return await this.productRepo.save(product);
  }

  async findAll() {
    return await this.productRepo.find()
  }

  async findOne(id: number) {
    return await this.productRepo.findOne({where: { id}});
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
