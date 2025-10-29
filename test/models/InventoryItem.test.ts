import { expect } from "chai";
import { describe, it } from "mocha";
import { InventoryItem } from "../../src/models/InventoryItem";
import { Item } from "../../src/models/Item";
import { QualityUpdateService } from "../../src/services/QualityUpdateService";

// Mock service
class MockIncrementService implements QualityUpdateService {
  updateQuality(item: Item): void {
    item.quality += 5;
  }
}

class MockDecrementService implements QualityUpdateService {
  updateQuality(item: Item): void {
    item.quality -= 3;
  }
}

class MockNoChangeService implements QualityUpdateService {
  updateQuality(item: Item): void {
    // Do nothing
  }
}

describe("InventoryItem Model methods", () => {
  describe("Constructor", () => {
    it("should create an inventory item", () => {
      const service = new MockIncrementService();
      const item = new InventoryItem("Apple", 10, 15, service);

      expect(item.name).to.equal("Apple");
      expect(item.sellIn).to.equal(10);
      expect(item.quality).to.equal(15);
    });
  });

  describe("updateQuality method", () => {
    it("should update quality", () => {
      const service = new MockIncrementService();
      const item = new InventoryItem("Test Item", 10, 10, service);

      item.updateQuality();

      expect(item.quality).to.equal(15);
    });

    it("should not allow quality to be greater than 25", () => {
      const service = new MockIncrementService();
      const item = new InventoryItem("Test Item", 10, 22, service);

      item.updateQuality();

      expect(item.quality).to.equal(25);
    });

    it("should not allow quality to be less than 0", () => {
      const service = new MockDecrementService();
      const item = new InventoryItem("Test Item", 10, 2, service);

      item.updateQuality();

      expect(item.quality).to.equal(0);
    });

    it("should not change quality", () => {
      const service = new MockNoChangeService();
      const item = new InventoryItem("Test Item", 10, 15, service);

      item.updateQuality();

      expect(item.quality).to.equal(15);
    });
  });
});

