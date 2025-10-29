import { InventoryItem } from "../models/InventoryItem";
import { QualityUpdateService } from "../services/QualityUpdateService";
import { RegularItemService } from "../services/RegularItemService";
import { OrganicItemService } from "../services/OrganicItemService";
import { CheeseService } from "../services/CheeseService";
import { RamenService } from "../services/RamenService";
import { ItemType } from "../enums/itemType";

export class ItemFactory {

  private static services = new Map<string, QualityUpdateService>([
    [ItemType.REGULAR, new RegularItemService()],
    [ItemType.ORGANIC, new OrganicItemService()],
    [ItemType.CHEESE, new CheeseService()],
    [ItemType.RAMEN, new RamenService()],
  ]);

  static createItem(
    type: ItemType,
    name: string,
    sellIn: number,
    quality: number
  ): InventoryItem {
    const service = this.services.get(type);

    if (!service) {
      throw new Error(
        `Unknown item type: ${type}. Valid types are: ${Array.from(
          this.services.keys()
        ).join(", ")}`
      );
    }

    return new InventoryItem(name, sellIn, quality, service);
  }
}

