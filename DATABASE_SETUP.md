# Database Setup Guide

## Issues Fixed

### 1. Connection Resilience
- **Problem**: Using `mysql.createConnection()` creates single connections that fail when going offline
- **Solution**: Implemented connection pooling with `mysql.createPool()` for better resilience
- **Benefits**: Automatic reconnection, connection reuse, better error handling

### 2. Health Monitoring
- **Problem**: Health checks only verified connection object existence, not actual connectivity
- **Solution**: Added proper ping tests and connection pool monitoring
- **Benefits**: Real-time connection status, automatic error detection

### 3. Railway Database Issues
- **Problem**: Tables not being created in Railway database
- **Solution**: Added automatic table creation on startup
- **Benefits**: Ensures all required tables exist in production

## Database Configuration

The application now uses connection pools for all databases:

```javascript
const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true,
    idleTimeout: 300000,
    connectionLimit: 10,
    queueLimit: 0,
    keepAliveInitialDelay: 0,
    enableKeepAlive: true
};
```

## Environment Variables

Make sure your `.env` file contains:

```env
DB_HOST=crossover.proxy.rlwy.net
DB_USER=root
DB_PASSWORD=MUJYsStcLTUMnsOLRSiXFOZBUFEQLENM
DB_PORT=3306

# Database names
ROOM_DB=room_management_db
BOOKING_DB=booking_db
USER_DB=user_db
FEEDBACK_DB=feedback_db
WALKIN_DB=walk_in_booking_db
```

## Testing Database Connection

Run the database connection test:

```bash
npm run test-db
```

This will:
- Test connection to all databases
- Show available tables
- Help identify Railway database issues

## Automatic Table Creation

The application now automatically creates required tables on startup:

### Room Management DB
- `rooms` - Room information and pricing
- `room_ratings` - User ratings and reviews

### Booking DB
- `bookings` - Online booking records

### User DB
- `users` - User account information

### Feedback DB
- `testimonials` - Customer testimonials

### Walk-in Booking DB
- `walk_in_bookings` - Walk-in booking records

## Connection Pool Benefits

1. **Automatic Reconnection**: Pools automatically reconnect when connections are lost
2. **Connection Reuse**: Multiple requests can share connections efficiently
3. **Error Handling**: Better error handling and recovery
4. **Resource Management**: Automatic cleanup of idle connections
5. **Health Monitoring**: Built-in connection health checks

## Monitoring

The application now includes:
- Periodic health checks every 30 seconds
- Connection pool monitoring
- Graceful shutdown handling
- Detailed error logging

## Troubleshooting

### Railway "No Tables" Issue
1. Check if the database name in Railway matches your environment variables
2. Run `npm run test-db` to verify table creation
3. Check Railway logs for any initialization errors

### Connection Timeout Issues
1. Verify Railway database is running
2. Check network connectivity
3. Review Railway database resource limits

### Offline Connection Issues
1. The new pooling system should handle reconnections automatically
2. Check logs for reconnection attempts
3. Verify keep-alive settings are working

## Development vs Production

- **Development**: Uses local database with same configuration
- **Production**: Uses Railway database with enhanced monitoring
- **Both**: Benefit from connection pooling and automatic table creation