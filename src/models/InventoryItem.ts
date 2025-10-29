import { Item } from "./Item";
import { QualityUpdateService } from "../services/QualityUpdateService";

export class InventoryItem extends Item {
  private service: QualityUpdateService;

  constructor(
    name: string,
    sellIn: number,
    quality: number,
    service: QualityUpdateService
  ) {
    super(name, sellIn, quality);
    this.service = service;
  }

  updateQuality(): void {
    this.service.updateQuality(this);
    this.ensureQualityBounds();
  }
}

