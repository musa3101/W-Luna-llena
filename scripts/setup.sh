#!/bin/bash

# ==========================================
# MYNEXT - AUTOMATIZACIÓN DE ENTORNO LOCAL
# ==========================================
echo "🚀 Iniciando el entorno de desarrollo Pro de MYNEXT..."

# 1. Cambiar a rama de desarrollo para evitar despliegues accidentales en Cloudflare
echo "🌿 Cambiando a la rama de desarrollo (dev)..."
git checkout -b dev || git checkout dev

# 2. Instalar dependencias por si acaso
if [ -f package.json ]; then
  echo "📦 Instalando dependencias..."
  npm install
else
  echo "ℹ️ Proyecto sin package.json (HTML/JS estático)."
fi

# 3. Configurar Keep-Alive para Supabase (para evitar auto-pausado en plan gratuito)
if [ -f .env ]; then
  echo "🔍 Detectado archivo .env, configurando Keep-Alive para Supabase..."
  # Extraer URL y anon key de Supabase desde .env (limpiando comillas y espacios)
  SB_URL=$(grep "VITE_SUPABASE_URL" .env | cut -d'=' -f2- | tr -d '\r' | tr -d '"' | tr -d "'" | xargs)
  SB_KEY=$(grep "VITE_SUPABASE_ANON_KEY" .env | cut -d'=' -f2- | tr -d '\r' | tr -d '"' | tr -d "'" | xargs)
  
  if [ -n "$SB_URL" ] && [ -n "$SB_KEY" ]; then
    # Crear carpeta de GitHub workflows si no existe
    mkdir -p .github/workflows
    
    # Escribir keep-alive.yml (consulta universal /auth/v1/health)
    cat <<EOF > .github/workflows/keep-alive.yml
name: Keep Supabase Alive

on:
  schedule:
    # Se ejecuta a las 00:00 cada martes y viernes (dos veces por semana)
    - cron: '0 0 * * 2,5'
  workflow_dispatch: # Permite ejecución manual desde GitHub

jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - name: Ping Supabase Health Endpoint
        run: |
          URL="\${{ secrets.SUPABASE_URL }}"
          KEY="\${{ secrets.SUPABASE_ANON_KEY }}"
          if [ -z "\$URL" ] || [ -z "\$KEY" ]; then
            echo "Error: SUPABASE_URL and SUPABASE_ANON_KEY secrets are required in GitHub repository settings."
            exit 1
          fi
          echo "Pinging Supabase at \$URL..."
          curl --fail -s -X GET "\$URL/auth/v1/health" \\
            -H "apikey: \$KEY" > /dev/null
          echo "Ping successful!"
EOF
    echo "✅ Archivo .github/workflows/keep-alive.yml creado."

    # Escribir .gitlab-ci.yml
    cat <<EOF > .gitlab-ci.yml
keep_alive:
  stage: deploy
  rules:
    - if: \$CI_PIPELINE_SOURCE == "schedule"
  image: alpine:latest
  script:
    - apk add --no-cache curl
    - |
      URL="\${SUPABASE_URL}"
      KEY="\${SUPABASE_ANON_KEY}"
      if [ -z "\$URL" ] || [ -z "\$KEY" ]; then
        echo "Error: Las variables de entorno SUPABASE_URL y SUPABASE_ANON_KEY son requeridas en GitLab CI/CD Settings."
        exit 1
      fi
      echo "Pinging Supabase at \$URL..."
      curl --fail -s -X GET "\$URL/auth/v1/health" \\
        -H "apikey: \$KEY" > /dev/null
      echo "Ping successful!"
EOF
    echo "✅ Archivo .gitlab-ci.yml creado."
  else
    echo "⚠️ No se encontraron credenciales de Supabase en .env, omitiendo Keep-Alive."
  fi
else
  echo "⚠️ No se encontró el archivo .env, omitiendo Keep-Alive."
fi

# 4. Lanzar el servidor local automáticamente
echo "🔥 Levantando localhost..."
if [ -f package.json ]; then
  npm run dev
else
  echo "🌐 Servidor estático disponible en http://localhost:8085"
  SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
  if [ -f "$SCRIPT_DIR/server.py" ]; then
    python3 "$SCRIPT_DIR/server.py" 8085
  else
    python3 -m http.server 8085
  fi
fi
