import { expect } from "chai";
import { describe, it, beforeEach } from "mocha";
import { Item } from "../../src/models/Item";
import { CheeseService } from "../../src/services/CheeseService";

describe("CheeseService methods", () => {
  let service: CheeseService;

  beforeEach(() => {
    service = new CheeseService();
  });

  describe("checking updateQuality method", () => {
    it("should increase quality by 1 per day when sellIn > 0", () => {
      const item = new Item("Cheddar Cheese", 10, 15);

      service.updateQuality(item);

      expect(item.quality).to.equal(16);
    });

    it("should increase quality by 2 per day when sellIn <= 0", () => {
      const item = new Item("Expired Cheese", 0, 15);

      service.updateQuality(item);

      expect(item.quality).to.equal(17);
    });
  });
});

