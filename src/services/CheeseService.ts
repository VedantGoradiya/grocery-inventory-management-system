import { Item } from "../models/Item";
import { QualityUpdateService } from "./QualityUpdateService";

export class CheeseService implements QualityUpdateService {
  updateQuality(item: Item): void {
    const improvementRate = item.sellIn <= 0 ? 2 : 1;
    
    item.quality += improvementRate;
  }
}

