#!/bin/bash
set -e

# Check if we should use Docker configuration automatically
if [ -f "./backend/docker-compose.yaml" ] && docker ps | grep -q "postgres"; then
    echo "Docker PostgreSQL container running."
    DB_PROVIDER="postgresql"
    DB_URI="postgres:password@localhost:5432/projectgate"
else
    # Fallback if user wants to use manual configuration instead
    if [ $# -lt 2 ]; then
        echo "Please give provider and database URI as parameters"
        echo "Example 1: ./setup.sh postgresql root@localhost:5432/projectgate"
        echo "Example 2 with password: ./setup.sh postgresql postgres:password@localhost:5432/projectgate"
        exit 1
    fi
    DB_PROVIDER=$1
    DB_URI=$2
fi

echo "Using database provider: $DB_PROVIDER"
echo "Using database URI: $DB_URI"

sh ./backend/scripts/setup/install-dependencies.sh
sh ./backend/scripts/setup/create-env.sh $DB_PROVIDER $DB_URI
sh ./backend/scripts/setup/generate-and-seed-database.sh
sh ./backend/scripts/setup/generate-jwt-keys.sh
echo VITE_SERVER_BASE_URL=http://localhost:3001 > frontend/.env
cd frontend
npm install

echo "Setup completed successfully!"


