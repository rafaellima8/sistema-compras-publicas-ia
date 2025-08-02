#!/bin/zsh
# Healthcheck automatizado para backend e frontend

BACKEND_URL="http://localhost:8000/health"
FRONTEND_URL="http://localhost"

backend_status=$(curl -s -o /dev/null -w "%{http_code}" "$BACKEND_URL")
frontend_status=$(curl -s -o /dev/null -w "%{http_code}" "$FRONTEND_URL")

echo "Backend: $BACKEND_URL - Status: $backend_status"
echo "Frontend: $FRONTEND_URL - Status: $frontend_status"

if [ "$backend_status" = "200" ] && [ "$frontend_status" = "200" ]; then
  echo "Ambos os serviços estão saudáveis."
  exit 0
else
  echo "Um ou mais serviços estão fora do ar."
  exit 1
fi
