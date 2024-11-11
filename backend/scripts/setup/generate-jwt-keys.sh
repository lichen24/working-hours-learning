#!/bin/bash

set -e

if [ -d certs ]; then
    rm -r certs
fi

mkdir certs

echo "Generating JWT private key..."
ssh-keygen -t rsa -b 4096 -m PEM -N "" -f certs/JWT_RS256.key

echo "Generating JWT public key..."
openssl rsa -in certs/JWT_RS256.key -pubout -outform PEM -out certs/JWT_RS256.key.pub
