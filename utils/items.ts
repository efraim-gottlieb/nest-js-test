import { readFile, writeFile } from "fs/promises";
import { Item } from "src/items/entities/item.entity";
const path = 'data/items.json'


export async function getItems() {
  const items = await readFile(path, 'utf-8')
  return JSON.parse(items)
}

export async function updateItems(items: Item[]) {
  await writeFile(path, JSON.stringify(items));
}