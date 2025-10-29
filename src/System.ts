import { StoreInventory } from "./models/StoreInventory";
import { ItemFactory } from "./factories/ItemFactory";
import { NUMBER_OF_DAYS } from "./consts/constants";
import { ItemType } from "./enums/itemType";

export class System {
  private storeInventory: StoreInventory;

  constructor() {
    const items = [
      ItemFactory.createItem(ItemType.REGULAR, "Apple", 10, 10),
      ItemFactory.createItem(ItemType.REGULAR, "Banana", 7, 9),
      ItemFactory.createItem(ItemType.REGULAR, "Strawberry", 5, 10),

      ItemFactory.createItem(ItemType.CHEESE, "Cheddar Cheese", 10, 16),
      ItemFactory.createItem(ItemType.RAMEN, "Instant Ramen", 0, 5),

      ItemFactory.createItem(ItemType.ORGANIC, "Organic Avocado", 5, 17),
    ];

    this.storeInventory = new StoreInventory(items);
  }

  updateInventory(): void {
    for (let day = 0; day < NUMBER_OF_DAYS; day++) {
      console.log(`Day ${day}  ---------------------------------`);
      console.log("                  name      sellIn quality");

      // Get current items 
      const items = this.storeInventory.getItems();
      const data = items.map((item) => [item.name, item.sellIn, item.quality]);

      console.table(data);
      console.log();

      // Perform daily update
      this.storeInventory.performDailyUpdate();
    }

    // Display final state
    console.log("Final Inventory State:");
    console.log(
      `Remaining items: ${this.storeInventory.getItemCount()} items`
    );
  }

  getStoreInventory(): StoreInventory {
    return this.storeInventory;
  }
}

