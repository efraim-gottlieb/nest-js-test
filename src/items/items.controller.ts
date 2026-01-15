import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { getBudget } from 'utils/budget';

@Controller('/transactions/purchase')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) { }

  @Post('')
  async create(@Body() createItemDto: CreateItemDto) {
    return this.itemsService.create(createItemDto);
  }

}

@Controller(' /images/check/')
export class ImageController {
  constructor(private readonly itemsService: ItemsService) { }

  @Post(':itemId')
  async create(@Body() body) {
    return this.itemsService.checkImage(body);
  }

}