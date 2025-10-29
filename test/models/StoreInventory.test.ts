import { expect } from "chai";
import { describe, it, beforeEach } from "mocha";
import { StoreInventory } from "../../src/models/StoreInventory";
import { ItemFactory } from "../../src/factories/ItemFactory";
import { ItemType } from "../../src/enums/itemType";
import { InventoryItem } from "../../src/models/InventoryItem";

describe("StoreInventory methods", () => {
  let inventory: StoreInventory;
  let testItems: InventoryItem[];

  beforeEach(() => {
    testItems = [
      ItemFactory.createItem(ItemType.REGULAR, "Apple", 10, 10),
      ItemFactory.createItem(ItemType.REGULAR, "Banana", 7, 9),
      ItemFactory.createItem(ItemType.ORGANIC, "Organic Avocado", 5, 16),
      ItemFactory.createItem(ItemType.CHEESE, "Cheddar Cheese", 11, 16),
      ItemFactory.createItem(ItemType.RAMEN, "Instant Ramen", 0, 5),
    ];
    inventory = new StoreInventory(testItems);
  });

  describe("Constructor", () => {
    it("should create inventory with items", () => {
      expect(inventory).to.be.instanceOf(StoreInventory);
    });

    it("should handle empty inventory", () => {
      const emptyInventory = new StoreInventory([]);
      expect(emptyInventory.getItemCount()).to.equal(0);
    });
  });

  describe("getItems method", () => {
    it("should return all items in inventory", () => {
      const items = inventory.getItems();

      expect(items).to.have.lengthOf(5);
      expect(items[0].name).to.equal("Apple");
      expect(items[1].name).to.equal("Banana");
      expect(items[2].name).to.equal("Organic Avocado");
      expect(items[3].name).to.equal("Cheddar Cheese");
      expect(items[4].name).to.equal("Instant Ramen");
    });
  });

  describe("getItemCount method", () => {
    it("should return correct item count", () => {
      expect(inventory.getItemCount()).to.equal(5);
    });

    it("should return 0 for empty inventory", () => {
      const emptyInventory = new StoreInventory([]);
      expect(emptyInventory.getItemCount()).to.equal(0);
    });
  
  });

  describe("performDailyUpdate method", () => {
    it("should update quality for all items", () => {
      const initialQualities = testItems.map(item => item.quality);

      inventory.performDailyUpdate();

      const updatedQualities = testItems.map(item => item.quality);

      let hasChanged = false;
      for (let i = 0; i < initialQualities.length; i++) {
        if (initialQualities[i] !== updatedQualities[i]) {
          hasChanged = true;
          break;
        }
      }
      expect(hasChanged).to.be.true;
    });
  });

  describe("performDailyUpdate method", () => {
    it("should decrease sellIn by 1 for all items", () => {
      const initialSellIns = testItems.map(item => item.sellIn);

      inventory.performDailyUpdate();

      testItems.forEach((item, index) => {
        expect(item.sellIn).to.equal(initialSellIns[index] - 1);
      });
    });

    it("should remove items when sellIn reaches -5", () => {
      const item = ItemFactory.createItem(ItemType.REGULAR, "Expired", -5, 10);
      const testInventory = new StoreInventory([item]);

      testInventory.performDailyUpdate();

      expect(testInventory.getItemCount()).to.equal(0);
    });
  });

  describe("addItem method", () => {
    it("should add a new item to inventory", () => {
      const initialCount = inventory.getItemCount();
      const newItem = ItemFactory.createItem(ItemType.REGULAR, "Orange", 8, 12);

      inventory.addItem(newItem);

      expect(inventory.getItemCount()).to.equal(initialCount + 1);
    });
  });

  describe("findItemsByName method", () => {
    it("should find items by exact name", () => {
      const results = inventory.findItemsByName("Apple");

      expect(results).to.have.lengthOf(1);
      expect(results[0].name).to.equal("Apple");
    });

    it("should return empty array for no matches", () => {
      const results = inventory.findItemsByName("Nonexistent");

      expect(results).to.be.an("array");
      expect(results).to.have.lengthOf(0);
    });
  });

});

