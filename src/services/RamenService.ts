import { Item } from "../models/Item";
import { QualityUpdateService } from "./QualityUpdateService";

export class RamenService implements QualityUpdateService {
  updateQuality(item: Item): void {
    // Do nothing
  }
}

