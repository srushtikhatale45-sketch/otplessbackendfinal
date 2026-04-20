const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
const path = require('path');

// Correct path: Go up from app/config to project root
const envPath = path.join(__dirname, '../../.env');
console.log('📁 Looking for .env at:', envPath);

// Load .env file
const result = dotenv.config({ path: envPath });

if (result.error) {
  console.error('❌ Error loading .env file:', result.error.message);
  console.error('⚠️ Please ensure .env file exists at:', envPath);
} else {
  console.log('✅ Loaded .env from:', envPath);
}

console.log('🔧 DATABASE_URL exists:', !!process.env.DATABASE_URL);
console.log('📝 NODE_ENV:', process.env.NODE_ENV || 'not set');

if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL is not defined');
  console.error('Please check your .env file at:', envPath);
  process.exit(1);
}

// Initialize Sequelize with Neon PostgreSQL
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connected successfully via Neon');
    
    // Sync all models
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced successfully');
    
    return true;
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    if (error.original) {
      console.error('❌ Original error:', error.original.message);
    }
    return false;
  }
};

module.exports = { sequelize, connectDB };