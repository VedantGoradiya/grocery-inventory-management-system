import { MAXIMUM_ITEM_QUALITY, MINIMUM_ITEM_QUALITY } from "../consts/constants";

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }

  ensureQualityBounds(): void {
    if (this.quality < MINIMUM_ITEM_QUALITY) {
      this.quality = MINIMUM_ITEM_QUALITY;
    } else if (this.quality > MAXIMUM_ITEM_QUALITY) {
      this.quality = MAXIMUM_ITEM_QUALITY;
    }
  }
}

