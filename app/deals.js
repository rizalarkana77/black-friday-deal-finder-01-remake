// DropWatch — deal data.
// Every deal below was found and price-checked by the agent on 2026-11-28
// against a live deals source (TechSpot, Redmond Pie, ComicBook.com, PC Guide,
// and TradingView News/Benzinga). Each entry keeps the product, store, store
// link, sale price, usual price, the time the price was checked, and the
// source that showed it. Prices are USD. Every link is the store's own search
// for the exact product name. "note" repeats only what the source itself said
// (TechSpot's Product Finder review score where shown).

export const CHECKED_AT = '2026-11-28T13:13:00Z';

const amz = (q) => 'https://www.amazon.com/s?k=' + encodeURIComponent(q);
const bby = (q) => 'https://www.bestbuy.com/site/searchpage.jsp?st=' + encodeURIComponent(q);
const dell = (q) => 'https://www.dell.com/en-us/search/' + encodeURIComponent(q);
const woot = (q) => 'https://www.woot.com/search?q=' + encodeURIComponent(q);
const tgt = (q) => 'https://www.target.com/s?searchTerm=' + encodeURIComponent(q);
const wmt = (q) => 'https://www.walmart.com/search?q=' + encodeURIComponent(q);
const fan = (q) => 'https://www.fanatical.com/en/search?search=' + encodeURIComponent(q);

export const DEALS = [
  // ---- Laptops ----
  { product: 'Apple MacBook Air 13" M5 (512GB, 16GB)', store: 'Amazon', link: amz('MacBook Air 13 M5 512GB'), salePrice: 999, usualPrice: 1299, category: 'Laptops', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 88/100 (TechSpot Product Finder).' },
  { product: 'Dell XPS 13 (Core 5 320, 8GB, 256GB)', store: 'Dell', link: dell('Dell XPS 13'), salePrice: 549, usualPrice: 750, category: 'Laptops', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 81/100 (TechSpot Product Finder).' },
  { product: 'HP OmniBook 5 14" 2K OLED Touchscreen', store: 'Best Buy', link: bby('HP OmniBook 5 14 OLED'), salePrice: 449, usualPrice: 800, category: 'Laptops', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Apple MacBook Neo 13" (256GB, 8GB)', store: 'Amazon', link: amz('MacBook Neo 13'), salePrice: 599, usualPrice: 700, category: 'Laptops', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 89/100 (TechSpot Product Finder).' },
  { product: 'Apple MacBook Pro 14" M6 (1TB, 16GB)', store: 'Amazon', link: amz('MacBook Pro 14 M6 1TB'), salePrice: 1749, usualPrice: 1999, category: 'Laptops', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 86/100 (TechSpot Product Finder).' },
  { product: 'Apple Mac Mini M6 (256GB, 16GB)', store: 'Amazon', link: amz('Mac Mini M6'), salePrice: 779, usualPrice: 899, category: 'Laptops', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 85/100 (TechSpot Product Finder).' },
  { product: 'Microsoft Surface Laptop 7 (Snapdragon X Elite)', store: 'Amazon', link: amz('Microsoft Surface Laptop 7 Snapdragon X Elite'), salePrice: 899, usualPrice: 1370, category: 'Laptops', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 85/100 (TechSpot Product Finder).' },
  { product: 'Alienware 16 Aurora Gaming Laptop (RTX 5060)', store: 'Amazon', link: amz('Alienware 16 Aurora RTX 5060'), salePrice: 1339, usualPrice: 1450, category: 'Laptops', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Dell 15.6" Laptop (Core 3, 8GB, 256GB)', store: 'Amazon', link: amz('Dell 15.6 laptop Core 3'), salePrice: 399, usualPrice: 514, category: 'Laptops', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },

  // ---- Phones & Tablets ----
  { product: 'Samsung Galaxy S26 Ultra 256GB (Unlocked)', store: 'Amazon', link: amz('Samsung Galaxy S26 Ultra 256GB'), salePrice: 949, usualPrice: 1400, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 85/100 (TechSpot Product Finder).' },
  { product: 'Samsung Galaxy Z Fold 8 256GB (Unlocked)', store: 'Amazon', link: amz('Samsung Galaxy Z Fold 8 256GB'), salePrice: 1499, usualPrice: 1900, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 86/100 (TechSpot Product Finder).' },
  { product: 'Google Pixel 11 Pro (Unlocked)', store: 'Amazon', link: amz('Google Pixel 11 Pro'), salePrice: 749, usualPrice: 1099, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Google Pixel 10 (Unlocked)', store: 'Amazon', link: amz('Google Pixel 10'), salePrice: 593, usualPrice: 793, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Samsung Galaxy Z Flip8 (Unlocked)', store: 'Amazon', link: amz('Samsung Galaxy Z Flip8'), salePrice: 999, usualPrice: 1199, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Motorola Moto G Stylus 2026 (Unlocked, 128GB)', store: 'Amazon', link: amz('Motorola Moto G Stylus 2026'), salePrice: 349, usualPrice: 500, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Apple iPad Mini 8th Gen 128GB Wi-Fi', store: 'Amazon', link: amz('iPad Mini 8th Gen 128GB'), salePrice: 599, usualPrice: 700, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 86/100 (TechSpot Product Finder).' },
  { product: 'Apple iPad 11" (11th-gen) 128GB Wi-Fi', store: 'Amazon', link: amz('iPad 11th generation 128GB'), salePrice: 379, usualPrice: 450, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 84/100 (TechSpot Product Finder).' },
  { product: 'Apple iPad Air 11" M4 Wi-Fi', store: 'Amazon', link: amz('iPad Air 11 M4'), salePrice: 649, usualPrice: 749, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 84/100 (TechSpot Product Finder).' },
  { product: 'Amazon Alexa Tablet 11', store: 'Amazon', link: amz('Amazon Alexa Tablet 11'), salePrice: 219, usualPrice: 380, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Samsung Galaxy Tab A11+', store: 'Amazon', link: amz('Samsung Galaxy Tab A11+'), salePrice: 199, usualPrice: 299, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Amazon Kindle Colorsoft 16GB', store: 'Amazon', link: amz('Kindle Colorsoft 16GB'), salePrice: 169, usualPrice: 290, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },

  // ---- TVs & Streaming ----
  { product: 'TCL 85" QM8L Mini-LED 4K TV', store: 'Amazon', link: amz('TCL 85 QM8L Mini LED TV'), salePrice: 2297.99, usualPrice: 3999.99, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'PC Guide', note: 'Save $1,702 off list.' },
  { product: 'Samsung 65" The Frame Art TV', store: 'Amazon', link: amz('Samsung 65 The Frame TV'), salePrice: 997, usualPrice: 1400, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'INSIGNIA 50" F50 Series LED 4K TV', store: 'Amazon', link: amz('INSIGNIA 50 F50 4K TV'), salePrice: 149, usualPrice: 300, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Roku 50" Select Series 4K TV (2026)', store: 'Amazon', link: amz('Roku 50 Select Series 4K TV 2026'), salePrice: 199, usualPrice: 300, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Roku 32" Select Series Smart TV (2026)', store: 'Amazon', link: amz('Roku 32 Select Series TV 2026'), salePrice: 99, usualPrice: 180, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Amazon Fire TV Stick 4K Max', store: 'Amazon', link: amz('Fire TV Stick 4K Max'), salePrice: 44, usualPrice: 85, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Amazon Fire TV 4K', store: 'Amazon', link: amz('Fire TV 4K'), salePrice: 19, usualPrice: 60, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Roku Streaming Stick HD with Voice Remote', store: 'Amazon', link: amz('Roku Streaming Stick HD'), salePrice: 19, usualPrice: 40, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Roku TV Smart Projector', store: 'Amazon', link: amz('Roku TV Smart Projector'), salePrice: 85, usualPrice: 130, category: 'TVs & Streaming', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },

  // ---- Monitors ----
  { product: 'Alienware AW3426DW 34" QD-OLED Monitor', store: 'Dell', link: dell('Alienware AW3426DW'), salePrice: 649, usualPrice: 800, category: 'Monitors', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 87/100 (TechSpot Product Finder).' },
  { product: 'Samsung Odyssey OLED G9 49" Curved Monitor', store: 'Amazon', link: amz('Samsung Odyssey OLED G9 49'), salePrice: 849, usualPrice: 1300, category: 'Monitors', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 90/100 (TechSpot Product Finder).' },
  { product: 'Samsung 49" Odyssey G9 (G91F) Gaming Monitor', store: 'Amazon', link: amz('Samsung 49 Odyssey G9 G91F'), salePrice: 649.99, usualPrice: 999.99, category: 'Monitors', checkedAt: CHECKED_AT, source: 'PC Guide', note: 'Save $350 off list.' },
  { product: 'Acer Predator X32 OLED 31.5" 4K 240Hz Monitor', store: 'Amazon', link: amz('Acer Predator X32 OLED 4K 240Hz'), salePrice: 799, usualPrice: 999, category: 'Monitors', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Alienware AW2725DF 27" QD-OLED Monitor', store: 'Amazon', link: amz('Alienware AW2725DF 27 QD-OLED'), salePrice: 584, usualPrice: 650, category: 'Monitors', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 90/100 (TechSpot Product Finder).' },
  { product: 'Alienware AW3926QW 39" 5K OLED Monitor', store: 'Dell', link: dell('Alienware AW3926QW'), salePrice: 999, usualPrice: 1100, category: 'Monitors', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 92/100 (TechSpot Product Finder).' },
  { product: 'Samsung Odyssey G3 27" 200Hz Gaming Monitor', store: 'Amazon', link: amz('Samsung Odyssey G3 27 200Hz'), salePrice: 139, usualPrice: 230, category: 'Monitors', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Apple Studio Display', store: 'Amazon', link: amz('Apple Studio Display'), salePrice: 1399, usualPrice: 1600, category: 'Monitors', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 78/100 (TechSpot Product Finder).' },
  { product: 'Dell 34" Monitor S3425DW WQHD 120Hz', store: 'Amazon', link: amz('Dell 34 S3425DW monitor'), salePrice: 309, usualPrice: 419, category: 'Monitors', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },

  // ---- Audio ----
  { product: 'Apple AirPods Pro 3', store: 'Amazon', link: amz('Apple AirPods Pro 3'), salePrice: 149, usualPrice: 250, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 93/100 (TechSpot Product Finder).' },
  { product: 'Sony WH-1000XM6 Wireless Headphones', store: 'Amazon', link: amz('Sony WH-1000XM6'), salePrice: 348, usualPrice: 460, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 93/100 (TechSpot Product Finder).' },
  { product: 'Sony WH-1000XM4C Wireless Headphones', store: 'Amazon', link: amz('Sony WH-1000XM4C'), salePrice: 188, usualPrice: 300, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 94/100 (TechSpot Product Finder).' },
  { product: 'Bose QuietComfort Headphones', store: 'Target', link: tgt('Bose QuietComfort headphones'), salePrice: 169.99, usualPrice: 359.99, category: 'Audio', checkedAt: CHECKED_AT, source: 'TradingView News', note: '' },
  { product: 'Beats Studio Pro Headphones', store: 'Walmart', link: wmt('Beats Studio Pro'), salePrice: 99, usualPrice: 299, category: 'Audio', checkedAt: CHECKED_AT, source: 'TradingView News', note: '' },
  { product: 'Sennheiser Momentum 4 Headphones', store: 'Amazon', link: amz('Sennheiser Momentum 4'), salePrice: 189, usualPrice: 299, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 90/100 (TechSpot Product Finder).' },
  { product: 'Sennheiser HD 599 SE Headphones', store: 'Amazon', link: amz('Sennheiser HD 599 SE'), salePrice: 99, usualPrice: 240, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Apple AirPods Max 2', store: 'Amazon', link: amz('Apple AirPods Max 2'), salePrice: 419, usualPrice: 549, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 83/100 (TechSpot Product Finder).' },
  { product: 'Sonos Ace Headphones', store: 'Amazon', link: amz('Sonos Ace headphones'), salePrice: 229, usualPrice: 349, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 81/100 (TechSpot Product Finder).' },
  { product: 'Sonos Arc Ultra Soundbar (Dolby Atmos)', store: 'Amazon', link: amz('Sonos Arc Ultra'), salePrice: 849, usualPrice: 1100, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 91/100 (TechSpot Product Finder).' },
  { product: 'Sonos Ray Soundbar', store: 'Amazon', link: amz('Sonos Ray soundbar'), salePrice: 169, usualPrice: 219, category: 'Audio', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Bose SoundLink Max Bluetooth Speaker', store: 'Amazon', link: amz('Bose SoundLink Max'), salePrice: 279, usualPrice: 399, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Samsung Galaxy Buds 4 Pro Earbuds', store: 'Amazon', link: amz('Samsung Galaxy Buds 4 Pro'), salePrice: 169, usualPrice: 250, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Sony WF-1000XM5 Earbuds', store: 'Amazon', link: amz('Sony WF-1000XM5'), salePrice: 179, usualPrice: 299, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 89/100 (TechSpot Product Finder).' },
  { product: 'Beats Powerbeats Pro 2 Earbuds', store: 'Amazon', link: amz('Beats Powerbeats Pro 2'), salePrice: 179, usualPrice: 250, category: 'Audio', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 82/100 (TechSpot Product Finder).' },

  // ---- Gaming Gear ----
  { product: 'Nintendo Switch 2', store: 'Woot', link: woot('Nintendo Switch 2'), salePrice: 469, usualPrice: 500, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 88/100 (TechSpot Product Finder).' },
  { product: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Best Buy', link: bby('Nintendo Switch 2 Mario Kart World bundle'), salePrice: 499, usualPrice: 550, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 88/100 (TechSpot Product Finder).' },
  { product: 'Meta Quest 3S 128GB VR Headset', store: 'Amazon', link: amz('Meta Quest 3S 128GB'), salePrice: 297, usualPrice: 350, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'PlayStation DualSense Wireless Controller', store: 'Amazon', link: amz('PlayStation DualSense controller'), salePrice: 54, usualPrice: 75, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Xbox Wireless Gaming Controller', store: 'Amazon', link: amz('Xbox Wireless Controller'), salePrice: 49, usualPrice: 70, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Logitech G923 TrueForce Racing Wheel & Pedals', store: 'Amazon', link: amz('Logitech G923 TrueForce'), salePrice: 249, usualPrice: 350, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Logitech G502 Lightspeed Wireless Mouse', store: 'Amazon', link: amz('Logitech G502 Lightspeed'), salePrice: 74, usualPrice: 150, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 89/100 (TechSpot Product Finder).' },
  { product: 'Razer DeathAdder V4 Pro Mouse', store: 'Amazon', link: amz('Razer DeathAdder V4 Pro'), salePrice: 137, usualPrice: 170, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 89/100 (TechSpot Product Finder).' },
  { product: 'Keychron K2 75% Wireless Mechanical Keyboard', store: 'Amazon', link: amz('Keychron K2 75%'), salePrice: 51, usualPrice: 80, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 87/100 (TechSpot Product Finder).' },
  { product: 'Asus ROG Strix Scope II 96 Keyboard', store: 'Amazon', link: amz('Asus ROG Strix Scope II 96'), salePrice: 109, usualPrice: 180, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 84/100 (TechSpot Product Finder).' },
  { product: 'Logitech G915 X TKL Keyboard', store: 'Amazon', link: amz('Logitech G915 X TKL'), salePrice: 139, usualPrice: 230, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 85/100 (TechSpot Product Finder).' },
  { product: 'Sony InZone H9 II Gaming Headset', store: 'Amazon', link: amz('Sony InZone H9 II'), salePrice: 238, usualPrice: 350, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 77/100 (TechSpot Product Finder).' },
  { product: 'Razer Kiyo V2 X Webcam', store: 'Amazon', link: amz('Razer Kiyo V2 X'), salePrice: 42, usualPrice: 100, category: 'Gaming Gear', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },

  // ---- Games ----
  { product: 'Final Fantasy VII Rebirth (Switch 2)', store: 'Amazon', link: amz('Final Fantasy VII Rebirth Switch 2'), salePrice: 24.99, usualPrice: 49.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Final Fantasy VII Remake Intergrade (PS5)', store: 'Amazon', link: amz('Final Fantasy VII Remake Intergrade PS5'), salePrice: 14.99, usualPrice: 39.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Resident Evil Requiem Amazon Exclusive Edition', store: 'Amazon', link: amz('Resident Evil Requiem'), salePrice: 39.99, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Astro Bot (PS5)', store: 'Amazon', link: amz('Astro Bot PS5'), salePrice: 37, usualPrice: 59.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'EA SPORTS College Football 27 (PS5)', store: 'Amazon', link: amz('EA SPORTS College Football 27 PS5'), salePrice: 29.95, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Mafia: The Old Country (PS5)', store: 'Amazon', link: amz('Mafia The Old Country PS5'), salePrice: 15, usualPrice: 29.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'WWE 2K26 (PS5)', store: 'Amazon', link: amz('WWE 2K26 PS5'), salePrice: 15, usualPrice: 34.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'LEGO Batman: Legacy of the Dark Knight (Switch 2)', store: 'Amazon', link: amz('LEGO Batman Legacy of the Dark Knight Switch 2'), salePrice: 49.99, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Metroid Prime 4: Beyond (Switch 2)', store: 'Amazon', link: amz('Metroid Prime 4 Beyond Switch 2'), salePrice: 49, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Pragmata (Switch 2)', store: 'Amazon', link: amz('Pragmata Switch 2'), salePrice: 39.99, usualPrice: 59.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Sonic X Shadow Generations (Switch 2)', store: 'Amazon', link: amz('Sonic X Shadow Generations Switch 2'), salePrice: 19.99, usualPrice: 49.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Ace Combat 8: Wings of Theve (Xbox)', store: 'Amazon', link: amz('Ace Combat 8 Xbox'), salePrice: 54.99, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'EA SPORTS UFC 6 (Xbox)', store: 'Amazon', link: amz('EA SPORTS UFC 6 Xbox'), salePrice: 39.99, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Marvel\'s Spider-Man 2 Digital Deluxe Edition (PC)', store: 'Fanatical', link: fan('Marvel\'s Spider-Man 2 Digital Deluxe Edition'), salePrice: 41.29, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Monster Hunter Wilds (PC)', store: 'Fanatical', link: fan('Monster Hunter Wilds'), salePrice: 25.59, usualPrice: 39.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Stellar Blade (PC)', store: 'Fanatical', link: fan('Stellar Blade'), salePrice: 36.29, usualPrice: 59.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },
  { product: 'Wanderstop (PC)', store: 'Fanatical', link: fan('Wanderstop'), salePrice: 9.74, usualPrice: 24.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', note: '' },

  // ---- Smart Home ----
  { product: 'Amazon Echo Show 11', store: 'Amazon', link: amz('Echo Show 11'), salePrice: 154, usualPrice: 250, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Amazon Echo Show 5', store: 'Amazon', link: amz('Echo Show 5'), salePrice: 54, usualPrice: 99, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Blink Battery Doorbell 2K+', store: 'Amazon', link: amz('Blink Battery Doorbell 2K+'), salePrice: 30, usualPrice: 70, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Ring Wired Doorbell 4K Pro', store: 'Amazon', link: amz('Ring Wired Doorbell 4K Pro'), salePrice: 149, usualPrice: 249, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'eufy Security SoloCam S340 Solar Camera', store: 'Amazon', link: amz('eufy SoloCam S340'), salePrice: 109, usualPrice: 219, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'roborock Qrevo S Pro Robot Vacuum', store: 'Amazon', link: amz('roborock Qrevo S Pro'), salePrice: 379, usualPrice: 700, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'eero 7 Mesh Wi-Fi 7 System', store: 'Amazon', link: amz('eero 7 mesh Wi-Fi 7'), salePrice: 229, usualPrice: 300, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'TP-Link Archer AX21 Wi-Fi 6 Router', store: 'Amazon', link: amz('TP-Link Archer AX21'), salePrice: 51, usualPrice: 99, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'TP-Link Deco S4 Mesh Wi-Fi 3-Pack', store: 'Amazon', link: amz('TP-Link Deco S4 3 pack'), salePrice: 91, usualPrice: 150, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },

  // ---- PC Parts ----
  { product: 'AMD Ryzen 7 9850X3D Processor', store: 'Amazon', link: amz('AMD Ryzen 7 9850X3D'), salePrice: 399, usualPrice: 499, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 85/100 (TechSpot Product Finder).' },
  { product: 'Intel Core Ultra 7 270K Plus Processor', store: 'Amazon', link: amz('Intel Core Ultra 7 270K Plus'), salePrice: 232, usualPrice: 310, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 84/100 (TechSpot Product Finder).' },
  { product: 'AMD Ryzen 9 9900X Processor', store: 'Amazon', link: amz('AMD Ryzen 9 9900X'), salePrice: 332, usualPrice: 499, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 81/100 (TechSpot Product Finder).' },
  { product: 'AMD Ryzen 5 5600X Processor', store: 'Amazon', link: amz('AMD Ryzen 5 5600X'), salePrice: 127, usualPrice: 171, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 90/100 (TechSpot Product Finder).' },
  { product: 'Samsung 9100 PRO 1TB PCIe 5.0 SSD', store: 'Amazon', link: amz('Samsung 9100 PRO 1TB'), salePrice: 209, usualPrice: 340, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 85/100 (TechSpot Product Finder).' },
  { product: 'Samsung T9 2TB Portable SSD', store: 'Amazon', link: amz('Samsung T9 2TB'), salePrice: 349, usualPrice: 499, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 87/100 (TechSpot Product Finder).' },
  { product: 'SanDisk 1TB Extreme Portable SSD', store: 'Amazon', link: amz('SanDisk 1TB Extreme Portable SSD'), salePrice: 198, usualPrice: 300, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'WD 8TB Elements Desktop Hard Drive', store: 'Amazon', link: amz('WD 8TB Elements'), salePrice: 299, usualPrice: 414, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'WD 20TB Elements Desktop Hard Drive', store: 'Amazon', link: amz('WD 20TB Elements'), salePrice: 549, usualPrice: 880, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Logitech MX Master 3S Wireless Mouse', store: 'Best Buy', link: bby('Logitech MX Master 3S'), salePrice: 75, usualPrice: 99, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 89/100 (TechSpot Product Finder).' },

  // ---- Wearables ----
  { product: 'Apple Watch Series 12 Smartwatch', store: 'Amazon', link: amz('Apple Watch Series 12'), salePrice: 299, usualPrice: 400, category: 'Wearables', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 90/100 (TechSpot Product Finder).' },
  { product: 'Apple Watch SE 3 40mm Smartwatch', store: 'Amazon', link: amz('Apple Watch SE 3 40mm'), salePrice: 179, usualPrice: 250, category: 'Wearables', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Apple Watch Ultra 3 Smartwatch', store: 'Amazon', link: amz('Apple Watch Ultra 3'), salePrice: 510, usualPrice: 649, category: 'Wearables', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Samsung Galaxy Watch 8 Smartwatch', store: 'Amazon', link: amz('Samsung Galaxy Watch 8'), salePrice: 199, usualPrice: 350, category: 'Wearables', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 73/100 (TechSpot Product Finder).' },
  { product: 'Google Pixel Watch 5 Smartwatch', store: 'Amazon', link: amz('Google Pixel Watch 5'), salePrice: 299, usualPrice: 400, category: 'Wearables', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 80/100 (TechSpot Product Finder).' },
  { product: 'Garmin Instinct 3 Solar Smartwatch', store: 'Amazon', link: amz('Garmin Instinct 3 Solar'), salePrice: 249, usualPrice: 400, category: 'Wearables', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Oura Ring 5 Smart Ring', store: 'Amazon', link: amz('Oura Ring 5'), salePrice: 299, usualPrice: 399, category: 'Wearables', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Ray-Ban Meta Gen 2 Smart Glasses', store: 'Amazon', link: amz('Ray-Ban Meta Gen 2'), salePrice: 284, usualPrice: 380, category: 'Wearables', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 80/100 (TechSpot Product Finder).' },
  { product: 'Apple AirTag 2nd Gen (4-pack)', store: 'Amazon', link: amz('Apple AirTag 2nd Gen 4 pack'), salePrice: 79, usualPrice: 100, category: 'Wearables', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 89/100 (TechSpot Product Finder).' },
  { product: 'DJI Osmo Action 4 Essential Combo', store: 'Amazon', link: amz('DJI Osmo Action 4 Essential Combo'), salePrice: 169, usualPrice: 240, category: 'Wearables', checkedAt: CHECKED_AT, source: 'TechSpot', note: 'Review score 81/100 (TechSpot Product Finder).' },
  { product: 'GoPro Lit Hero Action Camera', store: 'Amazon', link: amz('GoPro Lit Hero'), salePrice: 169, usualPrice: 279, category: 'Wearables', checkedAt: CHECKED_AT, source: 'TechSpot', note: '' },
  { product: 'Insta360 X5 8K 360 Action Camera', store: 'Amazon', link: amz('Insta360 X5'), salePrice: 439, usualPrice: 549, category: 'Wearables', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },

  // ---- Home & Kitchen ----
  { product: 'Dyson Airwrap i.d. Hair Styler', store: 'Amazon', link: amz('Dyson Airwrap i.d'), salePrice: 499, usualPrice: 710, category: 'Home & Kitchen', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Shark FlexStyle Air Multi-Styler', store: 'Amazon', link: amz('Shark FlexStyle'), salePrice: 199, usualPrice: 350, category: 'Home & Kitchen', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Instant Pot Duo 6 Qt Pressure Cooker', store: 'Amazon', link: amz('Instant Pot Duo 6 Qt'), salePrice: 59, usualPrice: 109, category: 'Home & Kitchen', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Anker SOLIX C1000 Gen 2 Solar Generator', store: 'Amazon', link: amz('Anker SOLIX C1000 Gen 2'), salePrice: 469, usualPrice: 799, category: 'Home & Kitchen', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
  { product: 'Anker Laptop Power Bank 25,000mAh', store: 'Amazon', link: amz('Anker Laptop Power Bank 25000mAh'), salePrice: 91, usualPrice: 135, category: 'Home & Kitchen', checkedAt: CHECKED_AT, source: 'Redmond Pie', note: '' },
];
