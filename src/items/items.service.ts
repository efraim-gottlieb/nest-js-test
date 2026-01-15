import { Injectable } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { getBudget, updateBudget } from 'utils/budget';
import { getItems, updateItems } from 'utils/items';


@Injectable()
export class ItemsService {
  async create(createItemDto: CreateItemDto) {
    if (await getBudget() === 0 || createItemDto.purchases.map((i) => i.pricePerUnit * i.quantity).reduce((a, b) => a + b, 0) > await getBudget()) {
      return 'not enough budget'
    }
    const result: object[] = []
    for (let i = 0; i != createItemDto.purchases.length; i++) {
      const item = createItemDto.purchases[i]
      item.hasImage = false
      const { pricePerUnit, quantity, id } = item
      const budget = await getBudget()
      const totalPrice = pricePerUnit * quantity
      if (totalPrice <= budget) {

        const items = await getItems()
        if (items.map((i) => i.id).includes(id)) {
          const itemIndex = items.findIndex((i) => i.id === id)
          items[itemIndex].quantity += quantity
        } else {
          items.push(item)
        }
        result.push({ id, newQuantity: quantity, spent: totalPrice })
        await updateBudget(budget - totalPrice)
        await updateItems(items)
      }
    }
    {
      return { result }
    }
  }
  async checkImage(body) { 
    return 'image'
  }
}
