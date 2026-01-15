import { readFile, writeFile } from "fs/promises";
const path = 'data/budget.txt'


export async function getBudget() {
  const budget = await readFile(path, 'utf-8')
  return JSON.parse(budget).currentBudget
}

export async function updateBudget(budget: number) {
  const data = {currentBudget: budget}
  await writeFile(path, JSON.stringify(data));
}