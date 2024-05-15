set -e

install_deps() {
    echo "Installing dependencies..."
    npm i # Install all dependencies
}

create_env() {
    echo "Creating .env file..."
    echo "DATABASE_URL=\"$1://$2\"" > .env # Create env. Remember to put your own url inside the parenthesis
}

generate_prisma_tables() {
    echo "Generating database tables..."
    npx prisma migrate dev --name init # Create tables to your MariaDb database
    npx prisma generate # Create client side typings for database tables
}

generate_jwt_keys() {
    # Uses JWT RS256 algorithm
    [ -d certs ] || mkdir certs
    echo "Generating JWT private key..."
    ssh-keygen -t rsa -b 4096 -m PEM -f certs/JWT_RS256.key
    echo "Generating JWT public key..."
    openssl rsa -in certs/JWT_RS256.key -pubout -outform PEM -out certs/JWT_RS256.key.pub
}

if [ $# -lt 2 ]; then
    echo "Please give provider and database URI as parameters"
    echo "Example 1: ./setup.sh mysql root@localhost:3306/my-database-name"
    echo "Example 2 with password: ./setup.sh mongodb root:password@localhost:27015/my-database-name"
    exit 1
fi

install_deps
create_env $1 $2
generate_prisma_tables
generate_jwt_keys