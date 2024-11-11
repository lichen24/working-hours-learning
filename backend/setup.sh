#!/bin/bash

set -e

if [ $# -lt 2 ]; then
    echo "Please give provider and database URI as parameters"
    echo "Example 1: ./setup.sh mysql root@localhost:3306/my-database-name"
    echo "Example 2 with password: ./setup.sh mongodb root:password@localhost:27015/my-database-name"
    exit 1
fi

sh ./scripts/setup/install-dependencies.sh 
sh ./scripts/setup/create-env.sh $1 $2
sh ./scripts/setup/generate-and-seed-database.sh
sh ./scripts/setup/generate-jwt-keys.sh
