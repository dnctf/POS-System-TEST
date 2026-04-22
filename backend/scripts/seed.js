import { query } from './src/config/database.js';
import User from './src/models/User.js';

async function seedDatabase() {
  try {
    console.log('Seeding database with initial data...');

    // Create admin user
    const adminExists = await User.getByUsername('admin');

    if (!adminExists) {
      const admin = await User.create({
        username: 'admin',
        email: 'admin@possystem.com',
        password: 'admin123', // Change this in production!
        fullName: 'Administrator',
        role: 'admin',
      });

      console.log('✓ Admin user created:', admin);
    } else {
      console.log('✓ Admin user already exists');
    }

    // Create default cashier
    const cashierExists = await User.getByUsername('cashier');

    if (!cashierExists) {
      const cashier = await User.create({
        username: 'cashier',
        email: 'cashier@possystem.com',
        password: 'cashier123', // Change this in production!
        fullName: 'Cashier Staff',
        role: 'staff',
      });

      console.log('✓ Cashier user created:', cashier);
    } else {
      console.log('✓ Cashier user already exists');
    }

    // Create default category
    const categoryResult = await query(
      "SELECT * FROM categories WHERE name = 'General' LIMIT 1"
    );

    if (categoryResult.rows.length === 0) {
      const newCategory = await query(
        "INSERT INTO categories (name, description) VALUES ('General', 'Kategori umum untuk produk') RETURNING *"
      );
      console.log('✓ Default category created');
    }

    // Create default tables (1-10)
    const tablesResult = await query('SELECT COUNT(*) as count FROM tables');
    const tableCount = parseInt(tablesResult.rows[0].count);

    if (tableCount === 0) {
      for (let i = 1; i <= 10; i++) {
        await query(
          `INSERT INTO tables (table_number, capacity, location) VALUES ($1, 4, $2)`,
          [`T${i}`, `Area ${Math.ceil(i / 5)}`]
        );
      }
      console.log('✓ Default tables created (1-10)');
    }

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
