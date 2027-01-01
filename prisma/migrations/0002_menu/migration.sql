-- Chizilgan rasmlar o'rniga foto (admin o'zi almashtirgan bo'lsa, tegilmaydi)
UPDATE "Product" SET "imageUrl" = 'https://images.pexels.com/photos/31300969/pexels-photo-31300969.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop' WHERE "imageUrl" = '/pizza/margarita.svg';
UPDATE "Product" SET "imageUrl" = 'https://images.pexels.com/photos/37417637/pexels-photo-37417637.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop' WHERE "imageUrl" = '/pizza/peperoni.svg';
UPDATE "Product" SET "imageUrl" = 'https://images.pexels.com/photos/28272163/pexels-photo-28272163.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop' WHERE "imageUrl" = '/pizza/pishloqli.svg';

-- Menyuda hali yo'q taomlarni qo'shish
INSERT INTO "Product" ("name", "imageUrl", "description", "oldPrice", "newPrice", "category")
SELECT v.* FROM (VALUES
  ('Margarita', 'https://images.pexels.com/photos/31300969/pexels-photo-31300969.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Pomidor sousi, motsarella, yangi pomidor, rayhon', 65000, 55000, 'Klassik'),
  ('Peperoni', 'https://images.pexels.com/photos/37417637/pexels-photo-37417637.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Pomidor sousi, motsarella, mol go''shtli peperoni, oregano', 80000, 69000, 'Go''shtli'),
  ('Qazi pizza', '/pizza/qazi.svg', 'Oq sous, motsarella, qazi, qizil piyoz, ko''katlar', 110000, 95000, 'Go''shtli'),
  ('Pishloqli', 'https://images.pexels.com/photos/28272163/pexels-photo-28272163.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Qaymoqli sous, motsarella, cheddar, parmezan, ko''k pishloq', 85000, 72000, 'Pishloqli'),
  ('Go''shtli assorti', 'https://images.pexels.com/photos/11485217/pexels-photo-11485217.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Pomidor sousi, motsarella, mol go''shti, zaytun', NULL::integer, 79000, 'Go''shtli'),
  ('Ovchilar pizzasi', 'https://images.pexels.com/photos/38902123/pexels-photo-38902123.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Pomidor sousi, motsarella, mol go''shtli kolbasa, qo''ziqorin', NULL::integer, 72000, 'Go''shtli'),
  ('Yangi peperoni', 'https://images.pexels.com/photos/5175556/pexels-photo-5175556.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Pomidor sousi, motsarella, mol go''shtli peperoni, cherri pomidor, zaytun', NULL::integer, 69000, 'Go''shtli'),
  ('Barbekyu tovuqli', 'https://images.pexels.com/photos/33458051/pexels-photo-33458051.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Barbekyu sousi, motsarella, tovuq go''shti, oq sous', NULL::integer, 76000, 'Tovuqli'),
  ('Teriyaki', 'https://images.pexels.com/photos/11485225/pexels-photo-11485225.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Teriyaki sousi, motsarella, tovuq go''shti, bulg''or qalampiri, qo''ziqorin', NULL::integer, 76000, 'Tovuqli'),
  ('Krevetkali', 'https://images.pexels.com/photos/12314829/pexels-photo-12314829.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Krevetka, motsarella, pesto sousi, oregano', NULL::integer, 84000, 'Dengiz taomlari'),
  ('Tovuqli naggetslar', 'https://images.pexels.com/photos/39853099/pexels-photo-39853099.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Tovuq filesi, qarsildoq panirovka, ketchup', NULL::integer, 33000, 'Gazaklar'),
  ('Kartoshka fri', 'https://images.pexels.com/photos/5779487/pexels-photo-5779487.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Qovurilgan kartoshka, sous', NULL::integer, 19000, 'Gazaklar'),
  ('Pishloqli tayoqchalar', 'https://images.pexels.com/photos/37305401/pexels-photo-37305401.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Motsarella, qarsildoq panirovka, pomidor sousi', NULL::integer, 36000, 'Gazaklar'),
  ('Tovuq qanotchalari', 'https://images.pexels.com/photos/32067295/pexels-photo-32067295.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Tovuq qanotchalari, ziravorlar', NULL::integer, 38000, 'Gazaklar'),
  ('Qishloqcha kartoshka', 'https://images.pexels.com/photos/38878148/pexels-photo-38878148.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Po''stli kartoshka bo''laklari, ziravorlar', NULL::integer, 24000, 'Gazaklar'),
  ('Muzli choy', 'https://images.pexels.com/photos/11009228/pexels-photo-11009228.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Qora choy, limon, muz', NULL::integer, 14000, 'Ichimliklar'),
  ('Apelsin sharbati', 'https://images.pexels.com/photos/10277953/pexels-photo-10277953.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Apelsin sharbati', NULL::integer, 14000, 'Ichimliklar'),
  ('Qahva', 'https://images.pexels.com/photos/14356266/pexels-photo-14356266.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Qora qahva, 250 ml', NULL::integer, 17000, 'Ichimliklar'),
  ('Sutli kokteyl', 'https://images.pexels.com/photos/28525197/pexels-photo-28525197.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Sut, muzqaymoq, 300 ml', NULL::integer, 24000, 'Ichimliklar'),
  ('Chizkeyk', 'https://images.pexels.com/photos/32517227/pexels-photo-32517227.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Qaymoqli pishloq, pechenye asosi, rezavor sous', NULL::integer, 31000, 'Shirinliklar'),
  ('Shokoladli maffin', 'https://images.pexels.com/photos/10167769/pexels-photo-10167769.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Shokoladli xamir, shokolad bo''laklari', NULL::integer, 12000, 'Shirinliklar'),
  ('Pechenye', 'https://images.pexels.com/photos/30759934/pexels-photo-30759934.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop', 'Yumshoq pechenye, shokolad bo''laklari', NULL::integer, 9000, 'Shirinliklar')
) AS v("name", "imageUrl", "description", "oldPrice", "newPrice", "category")
WHERE NOT EXISTS (SELECT 1 FROM "Product" p WHERE p."name" = v."name");
