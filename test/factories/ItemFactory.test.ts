import { expect } from "chai";
import { describe, it } from "mocha";
import { ItemFactory } from "../../src/factories/ItemFactory";
import { InventoryItem } from "../../src/models/InventoryItem";
import { ItemType } from "../../src/enums/itemType";

describe("ItemFactory", () => {
  describe("create Regular Items", () => {
    it("should create a regular item", () => {
      const item = ItemFactory.createItem(ItemType.REGULAR, "Apple", 10, 15);

      expect(item).to.be.instanceOf(InventoryItem);
      expect(item.name).to.equal("Apple");
      expect(item.sellIn).to.equal(10);
      expect(item.quality).to.equal(15);
    });
 
  });

  describe("create Organic Items", () => {
    it("should create an organic item", () => {
      const item = ItemFactory.createItem(ItemType.ORGANIC, "Organic Avocado", 5, 16);

      expect(item).to.be.instanceOf(InventoryItem);
      expect(item.name).to.equal("Organic Avocado");
      expect(item.sellIn).to.equal(5);
      expect(item.quality).to.equal(16);
    });

  });

  describe("create Cheese Items", () => {
    it("should create a cheese item", () => {
      const item = ItemFactory.createItem(ItemType.CHEESE, "Cheddar Cheese", 10, 16);

      expect(item).to.be.instanceOf(InventoryItem);
      expect(item.name).to.equal("Cheddar Cheese");
      expect(item.sellIn).to.equal(10);
      expect(item.quality).to.equal(16);
    });

    it("should improve quality", () => {
      const regularItem = ItemFactory.createItem(ItemType.REGULAR, "Apple", 5, 15);
      const cheeseItem = ItemFactory.createItem(ItemType.CHEESE, "Cheddar", 5, 15);

      regularItem.updateQuality();
      cheeseItem.updateQuality();

      expect(regularItem.quality).to.be.lessThan(15); 
      expect(cheeseItem.quality).to.be.greaterThan(15);
    });
  });

  describe("create Ramen Items", () => {
    it("should create a ramen item", () => {
      const item = ItemFactory.createItem(ItemType.RAMEN, "Instant Ramen", 0, 5);

      expect(item).to.be.instanceOf(InventoryItem);
      expect(item.name).to.equal("Instant Ramen");
      expect(item.sellIn).to.equal(0);
      expect(item.quality).to.equal(5);
    });

    it("should not change quality", () => {
      const ramenItem = ItemFactory.createItem(ItemType.RAMEN, "Instant Ramen", 0, 10);
      const regularItem = ItemFactory.createItem(ItemType.REGULAR, "Apple", 0, 10);

      ramenItem.updateQuality();
      regularItem.updateQuality();

      expect(ramenItem.quality).to.equal(10); 
      expect(regularItem.quality).to.not.equal(10);
    });
  });

  describe("Error Handling", () => {
    it("should throw error for unknown item type", () => {
      expect(() => {
        ItemFactory.createItem("unknown" as ItemType, "Unknown Item", 5, 10);
      }).to.throw(Error);
    });
  });

  describe("Quality Bounds testing", () => {
    it("should not allow quality to be less than 0", () => {
      const item = ItemFactory.createItem(ItemType.REGULAR, "Apple", 5, 15);
      
      for (let i = 0; i < 20; i++) {
        item.updateQuality();
      }

      expect(item.quality).to.be.at.least(0);
    });

    it("should not allow quality to be greater than 25", () => {
      const item = ItemFactory.createItem(ItemType.CHEESE, "Cheddar", 5, 24);
      
      for (let i = 0; i < 10; i++) {
        item.updateQuality();
      }

      expect(item.quality).to.be.at.most(25);
    });
  });
});

