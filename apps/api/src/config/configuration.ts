export default () => ({
  port: parseInt(process.env.PORT, 10) || 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  database: {
    url: process.env.DATABASE_URL || 'postgresql://railpulse_user:railpulse_password@localhost:5432/railpulse_db?schema=public',
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
    password: process.env.REDIS_PASSWORD || undefined,
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'railpulse_super_secret_access_jwt_key_32bytes_minimum',
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'railpulse_super_secret_refresh_jwt_key_32bytes_minimum',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },
  railway: {
    provider: process.env.RAILWAY_DATA_PROVIDER || 'mock',
    apiKey: process.env.RAILWAY_API_KEY || '',
    baseUrl: process.env.RAILWAY_API_BASE_URL || '',
  },
  cors: {
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  },
});
