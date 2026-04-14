#!/bin/sh

echo "⏳ Waiting for Postgres..."
sleep 5

echo "🚀 Running Prisma DB push..."
npx prisma db push

echo "✅ Starting account service..."
node dist/server.js