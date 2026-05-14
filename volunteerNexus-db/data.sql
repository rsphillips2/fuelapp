-- CafeteriaConnect Seed Data

-- Users
INSERT INTO users (email, first_name, last_name, role) VALUES
('alice@company.com',  'Alice',  'Chen',    'EMPLOYEE'),
('bob@company.com',    'Bob',    'Martinez', 'EMPLOYEE'),
('staff@company.com',  'Jordan', 'Taylor',   'STAFF');

-- Dietary Tags (IDs 1-7)
INSERT INTO dietary_tags (name, description) VALUES
('Vegetarian',  'Contains no meat or fish'),
('Vegan',       'Contains no animal products'),
('Gluten-Free', 'Contains no gluten'),
('Dairy-Free',  'Contains no dairy products'),
('Nut-Free',    'Free from tree nuts and peanuts'),
('Halal',       'Prepared according to Islamic dietary law'),
('Kosher',      'Prepared according to Jewish dietary law');

-- Menu Categories (IDs 1-6)
INSERT INTO menu_categories (name, description) VALUES
('Entrees',    'Main course dishes'),
('Sides',      'Side dishes and accompaniments'),
('Beverages',  'Hot and cold drinks'),
('Desserts',   'Sweet treats and pastries'),
('Breakfast',  'Morning items served until 11am'),
('Snacks',     'Light bites and grab-and-go items');

-- Menu Items (IDs 1-20)
INSERT INTO menu_items (name, description, price, image_url, active) VALUES
-- Entrees (1-6)
('Grilled Chicken Wrap',   'Herb-marinated chicken breast, romaine, tomato, and garlic aioli in a flour tortilla',           9.99,  'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop', true),
('Classic Beef Burger',    'Quarter-pound beef patty, cheddar, lettuce, tomato, pickles on a brioche bun',                  10.99, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', true),
('Margherita Pizza Slice', 'Hand-tossed crust, San Marzano tomato sauce, fresh mozzarella, basil',                          6.49,  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', true),
('Veggie Buddha Bowl',     'Brown rice, roasted chickpeas, avocado, cucumber, shredded carrots, tahini dressing',           11.49, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop', true),
('Salmon Teriyaki Bowl',   'Grilled salmon over jasmine rice with edamame, pickled ginger, and teriyaki glaze',             13.99, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', true),
('Lentil Soup',            'Hearty red lentil soup with cumin, turmeric, lemon, and a swirl of olive oil',                  7.49,  'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop', true),
-- Sides (7-9)
('Garden Side Salad',      'Mixed greens, cherry tomatoes, cucumbers, red onion, balsamic vinaigrette',                     4.99,  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', true),
('Sweet Potato Fries',     'Crispy oven-baked sweet potato fries seasoned with smoked paprika and sea salt',                4.49,  'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop', true),
('Steamed Broccoli',       'Fresh broccoli florets, lightly steamed and finished with lemon zest and olive oil',            3.49,  'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop', true),
-- Beverages (10-12)
('Fresh Orange Juice',     'Freshly squeezed navel oranges, 12 oz',                                                         4.99,  'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop', true),
('Iced Latte',             'Double espresso over ice with oat milk or whole milk, lightly sweetened',                       5.49,  'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop', true),
('Sparkling Water',        'Chilled sparkling mineral water, 16 oz bottle',                                                 2.99,  'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop', true),
-- Desserts (13-14)
('Chocolate Brownie',      'Dense, fudgy chocolate brownie with a crinkle top, served warm',                                4.49,  'https://images.unsplash.com/photo-1589375734712-fb9b5b8fa1b0?w=400&h=300&fit=crop', true),
('Fresh Fruit Cup',        'Seasonal sliced fruits — melon, berries, and citrus',                                           4.99,  'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop', true),
-- Breakfast (15-17)
('Avocado Toast',          'Multigrain toast, smashed avocado, cherry tomatoes, everything bagel seasoning, soft egg',      9.49,  'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&h=300&fit=crop', true),
('Greek Yogurt Parfait',   'Creamy Greek yogurt layered with granola, mixed berries, and honey',                            6.99,  'https://images.unsplash.com/photo-1488477181212-4fc60dea79a9?w=400&h=300&fit=crop', true),
('Breakfast Burrito',      'Scrambled eggs, black beans, cheddar cheese, roasted peppers, salsa in a flour tortilla',      8.99,  'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop', true),
-- Snacks (18-20)
('Hummus & Pita',          'Creamy housemade hummus with warm pita triangles, olive oil drizzle, and paprika',              5.99,  'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&h=300&fit=crop', true),
('Mixed Nuts',             'Dry-roasted almonds, cashews, and walnuts — no added salt',                                     3.99,  'https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=400&h=300&fit=crop', true),
('Energy Bar',             'Oat, dark chocolate, and chia seed bar — 240 calories, 8g protein',                            3.49,  'https://images.unsplash.com/photo-1571748982800-fa51082c2224?w=400&h=300&fit=crop', true);

-- Menu Item Categories
INSERT INTO menu_item_categories (menu_item_id, menu_category_id) VALUES
(1,1),(2,1),(3,1),(4,1),(5,1),(6,1),
(7,2),(8,2),(9,2),
(10,3),(11,3),(12,3),
(13,4),(14,4),
(15,5),(16,5),(17,5),
(18,6),(19,6),(20,6);

-- Menu Item Dietary Tags
-- Tag IDs: Vegetarian=1, Vegan=2, Gluten-Free=3, Dairy-Free=4, Nut-Free=5, Halal=6, Kosher=7
INSERT INTO menu_item_dietary_tags (menu_item_id, dietary_tag_id) VALUES
(4,1),(4,2),(4,3),(4,4),
(5,3),(5,4),(5,6),
(6,1),(6,2),(6,3),(6,4),
(7,1),(7,2),(7,3),(7,4),
(8,1),(8,2),(8,3),(8,4),
(9,1),(9,2),(9,3),(9,4),
(10,1),(10,2),(10,3),(10,4),
(11,1),(11,3),
(12,1),(12,2),(12,3),(12,4),
(13,1),
(14,1),(14,2),(14,3),(14,4),
(15,1),
(16,1),
(17,1),(17,6),
(18,1),(18,2),(18,4),
(20,1),(20,2),(20,4);
