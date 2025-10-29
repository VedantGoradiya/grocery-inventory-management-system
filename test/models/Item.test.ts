import { expect } from "chai";
import { describe, it } from "mocha";
import { Item } from "../../src/models/Item";
import { MAXIMUM_ITEM_QUALITY, MINIMUM_ITEM_QUALITY } from "../../src/consts/constants";

describe("Item Model methods", () => {
  describe("Constructor", () => {
    it("should create an item", () => {
      const item = new Item("Apple", 10, 15);

      expect(item.name).to.equal("Apple");
      expect(item.sellIn).to.equal(10);
      expect(item.quality).to.equal(15);
    });

    it("should create an item with maximum quality", () => {
      const item = new Item("Orange", 5, 25);

      expect(item.quality).to.equal(25);
    });
  });
});

