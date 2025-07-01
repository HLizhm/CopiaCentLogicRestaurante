#!/bin/bash

echo "🚀 Starting CentLogic Restaurant Backend..."

# Wait for MongoDB to be ready
echo "⏳ Waiting for MongoDB to be ready..."
until mongosh --host mongodb --eval "print(\"MongoDB is ready\")" > /dev/null 2>&1; do
  echo "MongoDB is not ready yet. Waiting..."
  sleep 2
done

echo "✅ MongoDB is ready!"

# Check if we need to seed the database
echo "🌱 Checking if database needs seeding..."
if [ "$SEED_DATABASE" = "true" ]; then
  echo "🌱 Seeding database with sample data..."
  npm run seed
fi

echo "🚀 Starting the API server..."
npm start
