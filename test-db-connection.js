#!/usr/bin/env node

const mysql = require('mysql2/promise');
require('dotenv').config();

async function testDatabaseConnection() {
    console.log('🔍 Testing database connections...\n');
    
    const dbConfig = {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT,
        acquireTimeout: 60000,
        timeout: 60000,
        reconnect: true
    };

    const databases = [
        { name: 'Room Management', db: process.env.ROOM_DB },
        { name: 'Booking', db: process.env.BOOKING_DB },
        { name: 'User', db: process.env.USER_DB },
        { name: 'Feedback', db: process.env.FEEDBACK_DB },
        { name: 'Walk-in Booking', db: process.env.WALKIN_DB }
    ];

    for (const { name, db } of databases) {
        try {
            console.log(`Testing ${name} database (${db})...`);
            
            const connection = await mysql.createConnection({
                ...dbConfig,
                database: db
            });
            
            // Test basic connectivity
            await connection.ping();
            console.log(`✅ ${name} database connection successful`);
            
            // Test if we can query tables
            const [tables] = await connection.execute('SHOW TABLES');
            console.log(`   📋 Found ${tables.length} tables`);
            
            if (tables.length > 0) {
                console.log(`   📝 Tables: ${tables.map(t => Object.values(t)[0]).join(', ')}`);
            } else {
                console.log(`   ⚠️  No tables found - this might be why Railway shows "no tables"`);
            }
            
            await connection.end();
            console.log('');
            
        } catch (err) {
            console.error(`❌ ${name} database connection failed:`, err.message);
            console.log('');
        }
    }
    
    console.log('🏁 Database connection test completed!');
}

// Run the test
testDatabaseConnection().catch(console.error);