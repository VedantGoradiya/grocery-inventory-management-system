import { expect } from "chai";
import { describe, it, beforeEach } from "mocha";
import { Item } from "../../src/models/Item";
import { RegularItemService } from "../../src/services/RegularItemService";

describe("RegularItemService methods", () => {
  let service: RegularItemService;

  beforeEach(() => {
    service = new RegularItemService();
  });

  describe("checking updateQuality method", () => {
    it("should decrease quality by 1 when sellIn > 0", () => {
      const item = new Item("Apple", 10, 15);

      service.updateQuality(item);

      expect(item.quality).to.equal(14);
    });

    it("should decrease quality by 2 when sellIn <= 0", () => {
      const item = new Item("Expired Apple", 0, 20);

      service.updateQuality(item);

      expect(item.quality).to.equal(18);
    });
   
  });

});

