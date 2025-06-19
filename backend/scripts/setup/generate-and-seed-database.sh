#!/bin/bash

set -e

echo "Generating database tables and seeding..."
cd backend
npm run seed
