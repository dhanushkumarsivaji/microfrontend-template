#!/usr/bin/env bash
set -euo pipefail

# Generate a new micro-frontend remote app scaffold.
# Usage:
#   ./scripts/generate-remote.sh my-dashboard 3002
#   pnpm run generate:remote my-dashboard 3002

NAME="${1:?Usage: generate-remote.sh <app-name> <port>}"
PORT="${2:?Usage: generate-remote.sh <app-name> <port>}"

DIR="apps/${NAME}"

if [ -d "$DIR" ]; then
  echo "Error: ${DIR} already exists"
  exit 1
fi

echo "Generating remote app: ${NAME} (port ${PORT})..."

# Copy the remote-app template
cp -r apps/remote-app "${DIR}"

# Update package.json name
sed -i "s/\"name\": \"remote-app\"/\"name\": \"${NAME}\"/" "${DIR}/package.json"
sed -i "s/\"description\": \"Example micro-frontend remote application — independently deployable\"/\"description\": \"${NAME} micro-frontend\"/" "${DIR}/package.json"

# Update webpack port
sed -i "s/port: 3001/port: ${PORT}/" "${DIR}/config/webpack.dev.js"
sed -i "s|http://localhost:3001/|http://localhost:${PORT}/|" "${DIR}/config/webpack.dev.js"

# Update env files
sed -i "s|http://localhost:3001|http://localhost:${PORT}|" "${DIR}/.env.local"
sed -i "s|http://localhost:3001|http://localhost:${PORT}|" "${DIR}/.env.example"

# Update Module Federation name
FEDERATION_NAME=$(echo "${NAME}" | sed 's/-/_/g')
sed -i "s/name: 'remoteApp'/name: '${FEDERATION_NAME}'/" "${DIR}/config/webpack.dev.js"
sed -i "s/name: 'remoteApp'/name: '${FEDERATION_NAME}'/" "${DIR}/config/webpack.prod.js"

# Update prod publicPath
sed -i "s|/remote-app/|/${NAME}/|" "${DIR}/config/webpack.prod.js"

echo ""
echo "Created: ${DIR}/"
echo ""
echo "Next steps:"
echo "  1. cd ${DIR} && pnpm install"
echo "  2. Update apps/shell/config/webpack.dev.js to add the remote:"
echo "     ${FEDERATION_NAME}: '${FEDERATION_NAME}@http://localhost:${PORT}/remoteEntry.js'"
echo "  3. Create a page in apps/shell/src/pages/${NAME}.tsx"
echo "  4. Add a route in apps/shell/src/App.tsx"
echo "  5. Add federation type declarations in apps/shell/src/types.d.ts"
echo "  6. pnpm run dev  (starts all apps in parallel)"
