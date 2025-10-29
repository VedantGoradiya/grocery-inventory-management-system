import { Item } from "../models/Item";

export interface QualityUpdateService {
  updateQuality(item: Item): void;
}

