import { InventoryItem } from "./InventoryItem";
import { MINIMUM_ITEM_SELLIN } from "../consts/constants";

export class StoreInventory {
  private items: InventoryItem[];

  constructor(items: InventoryItem[]) {
    this.items = items;
  }

  getItems(): InventoryItem[] {
    return this.items;
  }

  getItemCount(): number {
    return this.items.length;
  }

  performDailyUpdate(): void {
    this.items.forEach((item) => item.updateQuality());

    this.items = this.items
      .map((item) => {
        item.sellIn -= 1;
        return item;
      })
      .filter((item) => {
        return item.sellIn > MINIMUM_ITEM_SELLIN;
      });
  }

  addItem(item: InventoryItem): void {
    this.items.push(item);
  }

  findItemsByName(name: string): InventoryItem[] {
    const lowerName = name.toLowerCase();
    return this.items.filter((item) =>
      item.name.toLowerCase().includes(lowerName)
    );
  }
}

