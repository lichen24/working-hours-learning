#!/bin/bash

set -e

if [ -d certs ]; then
    rm -r certs
fi
cd backend
mkdir certs

echo "ACCESS TOKEN KEY"
echo "Generating JWT private key..."
ssh-keygen -t rsa -b 4096 -m PEM -N "" -f certs/JWT_REFRESH_TOKEN_RS256.key
echo "Generating JWT public key..."
openssl rsa -in certs/JWT_REFRESH_TOKEN_RS256.key -pubout -outform PEM -out certs/JWT_REFRESH_TOKEN_RS256.key.pub

echo "REFRESH TOKEN KEY"
echo "Generating JWT private key..."
ssh-keygen -t rsa -b 4096 -m PEM -N "" -f certs/JWT_ACCESS_TOKEN_RS256.key
echo "Generating JWT public key..."
openssl rsa -in certs/JWT_ACCESS_TOKEN_RS256.key -pubout -outform PEM -out certs/JWT_ACCESS_TOKEN_RS256.key.pub
