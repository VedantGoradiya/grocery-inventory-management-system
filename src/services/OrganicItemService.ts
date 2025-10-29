import { Item } from "../models/Item";
import { QualityUpdateService } from "./QualityUpdateService";

export class OrganicItemService implements QualityUpdateService {
  private readonly BASE_DEGRADATION_RATE = 2; 

  updateQuality(item: Item): void {
    const degradationRate = item.sellIn <= 0 
      ? this.BASE_DEGRADATION_RATE * 2 
      : this.BASE_DEGRADATION_RATE;
    
    item.quality -= degradationRate;
  }
}

