import bcrypt from 'bcryptjs';
import { config } from './config.js';
import { daysAgo } from './utils/dates.js';

const users = [
  ['admin@demo.local', 'Олена Коваль', 'admin'],
  ['warehouse@demo.local', 'Петро Мельник', 'warehouse'],
  ['purchasing@demo.local', 'Ірина Бондар', 'purchasing'],
  ['tech@demo.local', 'Андрій Ткач', 'technologist'],
  ['accountant@demo.local', 'Марія Шевчук', 'accountant'],
  ['analyst@demo.local', 'Денис Литвин', 'analyst'],
];

const materials = [
  ['STL-08', 'Сталевий лист 0,8 мм', 'кг', 500, 42.5],
  ['PP-GR', 'Поліпропілен, гранули', 'кг', 300, 61],
  ['PNT-7035', 'Фарба порошкова RAL 7035', 'кг', 80, 210],
  ['BLT-M8', 'Болт М8×30', 'шт', 2000, 1.8],
  ['ALU-30', 'Профіль алюмінієвий 30×30', 'м', 200, 96],
  ['CBL-25', 'Провід мідний ПВ-3 2,5 мм²', 'м', 1000, 18.4],
  ['RUB-EP', 'Ущільнювач гумовий EPDM', 'м', 400, 23.5],
  ['DIN-35', 'DIN-рейка 35 мм', 'м', 150, 48],
  ['BRK-16', 'Автоматичний вимикач 16 А', 'шт', 120, 134],
  ['PKG-64', 'Короб гофрований 600×400', 'шт', 250, 27],
];

const warehouses = [
  ['Центральний склад', 'Корпус А'],
  ['Склад цеху №2', 'Корпус В'],
  ['Склад комплектації', 'Корпус С'],
];

const batches = [
  ['PB-001', 'Шафа розподільча ШР-12', 5, 'open'],
  ['PB-002', 'Кронштейн К-40', 2, 'open'],
  ['PB-000', 'Корпус пульта КП-3', -14, 'closed'],
  ['PB-003', 'Щит освітлення ЩО-24', 9, 'open'],
  ['PB-004', 'Бокс обліку БО-1', 14, 'open'],
  ['PB-005', 'Рама монтажна РМ-2', -7, 'closed'],
];

const receipts = [
  [1, 1, 1200, 'SUP-2210', 'ТОВ «Метал-Інвест»', 26],
  [2, 1, 650, 'SUP-2214', 'ПП «ПолімерТрейд»', 22],
  [3, 1, 120, 'SUP-2219', 'ТОВ «Колор Груп»', 18],
  [4, 2, 5000, 'SUP-2223', 'ТОВ «Кріплення UA»', 15],
  [1, 2, 300, 'SUP-2230', 'ТОВ «Метал-Інвест»', 9],
  [5, 1, 480, 'SUP-2211', 'ТОВ «АлюПрофіль»', 25],
  [6, 3, 2400, 'SUP-2215', 'ТОВ «Електрокабель»', 21],
  [7, 3, 900, 'SUP-2217', 'ПП «ПолімерТрейд»', 20],
  [8, 3, 320, 'SUP-2221', 'ТОВ «Електрокомплект»', 17],
  [9, 3, 260, 'SUP-2222', 'ТОВ «Електрокомплект»', 17],
  [10, 1, 800, 'SUP-2226', 'ТОВ «Пак-Сервіс»', 12],
  [1, 1, 400, 'SUP-2232', 'ТОВ «Метал-Інвест»', 7],
  [6, 3, 600, 'SUP-2234', 'ТОВ «Електрокабель»', 5],
];

const issues = [
  [1, 1, 480, 3, 21],
  [3, 1, 64, 3, 17],
  [1, 1, 350, 1, 8],
  [2, 1, 220, 2, 6],
  [4, 2, 3400, 1, 4],
  [1, 2, 120, 2, 2],
  [5, 1, 210, 6, 19],
  [4, 2, 600, 6, 13],
  [7, 3, 180, 3, 18],
  [6, 3, 700, 1, 11],
  [8, 3, 90, 1, 10],
  [9, 3, 84, 1, 10],
  [7, 3, 240, 1, 9],
  [6, 3, 980, 4, 6],
  [8, 3, 110, 4, 5],
  [9, 3, 96, 4, 5],
  [1, 1, 260, 4, 3],
  [10, 1, 340, 1, 3],
  [5, 1, 45, 5, 2],
  [10, 1, 120, 4, 1],
];

const purchaseRequests = [
  [3, 150, 7, 'new'],
  [2, 400, 12, 'ordered'],
  [4, 3000, 4, 'ordered'],
  [9, 100, 6, 'new'],
  [6, 600, -5, 'received'],
  [10, 200, 10, 'cancelled'],
];

export function seedDatabase(db) {
  const passwordHash = bcrypt.hashSync(config.demoPassword, 10);
  const insertUser = db.prepare(
    'INSERT INTO users (email, password_hash, full_name, role) VALUES (?, ?, ?, ?)',
  );
  const insertMaterial = db.prepare(
    'INSERT INTO materials (code, name, unit, min_stock, unit_price) VALUES (?, ?, ?, ?, ?)',
  );
  const insertWarehouse = db.prepare('INSERT INTO warehouses (name, location) VALUES (?, ?)');
  const insertBatch = db.prepare(
    'INSERT INTO production_batches (code, product, planned_date, status) VALUES (?, ?, ?, ?)',
  );
  const insertReceipt = db.prepare(
    `INSERT INTO stock_movements (type, material_id, warehouse_id, quantity, supply_batch, supplier, movement_date, created_by)
     VALUES ('receipt', ?, ?, ?, ?, ?, ?, 2)`,
  );
  const insertIssue = db.prepare(
    `INSERT INTO stock_movements (type, material_id, warehouse_id, quantity, production_batch_id, movement_date, created_by)
     VALUES ('issue', ?, ?, ?, ?, ?, 4)`,
  );
  const insertRequest = db.prepare(
    'INSERT INTO purchase_requests (material_id, quantity, needed_by, status, created_by) VALUES (?, ?, ?, ?, 3)',
  );

  db.transaction(() => {
    users.forEach(([email, fullName, role]) => insertUser.run(email, passwordHash, fullName, role));
    materials.forEach((material) => insertMaterial.run(...material));
    warehouses.forEach((warehouse) => insertWarehouse.run(...warehouse));
    batches.forEach(([code, product, offset, status]) =>
      insertBatch.run(code, product, daysAgo(-offset), status),
    );
    receipts.forEach(([materialId, warehouseId, quantity, supplyBatch, supplier, offset]) =>
      insertReceipt.run(materialId, warehouseId, quantity, supplyBatch, supplier, daysAgo(offset)),
    );
    issues.forEach(([materialId, warehouseId, quantity, batchId, offset]) =>
      insertIssue.run(materialId, warehouseId, quantity, batchId, daysAgo(offset)),
    );
    purchaseRequests.forEach(([materialId, quantity, offset, status]) =>
      insertRequest.run(materialId, quantity, daysAgo(-offset), status),
    );
  })();
}
