import { Injectable } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { getBudget, updateBudget } from 'utils/budget';
import { getItems, updateItems } from 'utils/items';


@Injectable()
export class ItemsService {
  create(createItemDto: CreateItemDto) {
    createItemDto.purchases.forEach(async (item) => {
      item.hasImage = false
      const { pricePerUnit, quantity, id } = item
      const budget = await getBudget()
      const totalPrice = pricePerUnit * quantity
      if (totalPrice > budget) return 'There is not enough money.'

      const items = await getItems()
      if (items.map((i) => i.id).includes(id)) {
        const itemIndex = items.findIndex((i) => i.id === id)
        items[itemIndex].quantity += quantity
        await updateBudget(budget - totalPrice)
        await updateItems(items)
      } else {
        items.push(item)
        await updateBudget(budget - totalPrice)
        await updateItems(items)
      }
    })
    return 'This action adds a new item';
  }

}
