import { expect } from "chai";
import { describe, it, beforeEach } from "mocha";
import { Item } from "../../src/models/Item";
import { OrganicItemService } from "../../src/services/OrganicItemService";

describe("OrganicItemService methods", () => {
  let service: OrganicItemService;

  beforeEach(() => {
    service = new OrganicItemService();
  });

  describe("checking updateQuality method", () => {
    it("should decrease quality by 2 when sellIn > 0", () => {
      const item = new Item("Organic Avocado", 5, 20);

      service.updateQuality(item);

      expect(item.quality).to.equal(18);
    });

    it("should decrease quality by 4 when sellIn <= 0", () => {
      const item = new Item("Expired Organic Apple", 0, 20);

      service.updateQuality(item);

      expect(item.quality).to.equal(16);
    });
  });
});

