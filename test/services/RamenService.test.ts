import { expect } from "chai";
import { describe, it, beforeEach } from "mocha";
import { Item } from "../../src/models/Item";
import { RamenService } from "../../src/services/RamenService";

describe("RamenService methods", () => {
  let service: RamenService;

  beforeEach(() => {
    service = new RamenService();
  });

  describe("checking updateQuality method", () => {
    it("should never change quality regardless of sellIn", () => {
      const item = new Item("Instant Ramen", 0, 5);

      service.updateQuality(item);

      expect(item.quality).to.equal(5);
    });

  });

});

