#!/bin/bash

set -e

if [ $# -lt 2 ]; then
    echo "Please give provider and database URI as parameters"
    echo "Example 1: ./setup.sh mysql root@localhost:3306/my-database-name"
    echo "Example 2 with password: ./setup.sh mongodb root:password@localhost:27015/my-database-name"
    exit 1
fi

echo "Creating .env file..."
echo "DATABASE_URL=\"$1://$2\"" > backend/.env # Create env. Remember to put your own url inside the parenthesis
