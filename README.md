A TypeScript-based inventory management system that simulates daily quality degradation for grocery items with different characteristics.

## Overview

This system manages grocery inventory where items have unique quality update rules based on their type:
- **Regular Items**: Quality decreases daily
- **Cheddar Cheese**: Quality increases as it ages
- **Instant Ramen**: Quality never changes
- **Organic Items**: Quality degrades twice as fast

## Business Rules

### Common Rules
- All items have a `sellIn` value (days until sell-by date) and a `quality` value (0-25)
- Quality never exceeds 25 or goes below 0
- Items are removed from inventory after being 5 days past their sell-by date

### Regular Items
- Quality decreases by 1 each day
- After sell-by date, quality decreases by 2 each day

### Cheddar Cheese
- Quality increases by 1 each day before sell-by date
- Quality increases by 2 each day after sell-by date
- Quality caps at 25

### Instant Ramen
- Quality never changes
- Sell-by date doesn't affect it

### Organic Items (New Feature)
- Quality decreases by 2 each day (twice as fast as regular items)
- After sell-by date, quality decreases by 4 each day
- Follows same removal rules (5 days past sell-by date)

## Architecture

The system uses a **Strategy Pattern** with services:

- **Item**: Base model with name, sellIn, quality properties
- **InventoryItem**: Extends Item with quality update service
- **QualityUpdateService**: Interface for update strategies
- **Service Implementations**: 
  - `RegularItemService`
  - `CheeseService`
  - `RamenService`
  - `OrganicItemService`
- **ItemFactory**: Creates items with appropriate services
- **StoreInventory**: Manages collection of items and daily updates
- **System**: Main orchestration class

## Installation

```bash
npm install
```

## Usage

### Run the Simulation

```bash
npm start
```

This simulates 14 days of inventory updates and displays the daily state.

### Run Tests

```bash
npm test
```

Comprehensive unit tests with code coverage are included for:
- All service implementations
- Item models
- Inventory management
- Item factory

## Project Structure

```
src/
├── models/          # Item and inventory models
├── services/        # Quality update strategy services
├── factories/       # Item factory for creating typed items
├── enums/           # Item type enumerations
├── consts/          # System constants
├── System.ts        # Main system orchestration
└── index.ts         # Application entry point

test/
├── models/          # Model tests
├── services/        # Service tests
└── factories/       # Factory tests
```

## Development

Built with:
- **TypeScript** for type safety
- **Mocha** + **Chai** for testing
- **NYC** for code coverage

## Features

✅ Separate services for each item type
✅ Easy to add new item types via factory pattern
✅ Comprehensive unit test coverage
✅ Type-safe implementation
✅ Clean separation of concerns
✅ Removes expired items automatically
✅ Quality bounds enforcement
