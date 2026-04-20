const dotenv = require('dotenv');
const path = require('path');

// Test multiple paths
const paths = [
  path.join(__dirname, '.env'),
  path.join(__dirname, '../.env'),
  path.join(__dirname, '../../.env'),
];

console.log('🔍 Looking for .env file...\n');

for (const envPath of paths) {
  const result = dotenv.config({ path: envPath });
  if (!result.error) {
    console.log('✅ Found .env at:', envPath);
    console.log('📝 DATABASE_URL:', process.env.DATABASE_URL ? '✓ Set' : '✗ Missing');
    console.log('📝 PORT:', process.env.PORT || 'not set');
    console.log('📝 NODE_ENV:', process.env.NODE_ENV || 'not set');
    break;
  } else {
    console.log('❌ Not found at:', envPath);
  }
}

// Test database connection
if (process.env.DATABASE_URL) {
  const { Sequelize } = require('sequelize');
  
  const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectOptions: {
      ssl: { require: true, rejectUnauthorized: false }
    },
    logging: false
  });
  
  sequelize.authenticate()
    .then(() => {
      console.log('\n✅ Database connection successful!');
      process.exit(0);
    })
    .catch(err => {
      console.error('\n❌ Database connection failed:', err.message);
      process.exit(1);
    });
} else {
  console.error('\n❌ DATABASE_URL not found in .env');
}