import { Item } from "../models/Item";
import { QualityUpdateService } from "./QualityUpdateService";

export class RegularItemService implements QualityUpdateService {
  updateQuality(item: Item): void {
    const degradationRate = item.sellIn <= 0 ? 2 : 1;
    
    item.quality -= degradationRate;
  }
}

