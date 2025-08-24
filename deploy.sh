#!/bin/bash

# 🍞 Script de Deployment - Manuales Panadería Antonella
# Este script facilita el deployment del sitio web

echo "🍞 Manuales Panadería Antonella - Deployment"
echo "=============================================="

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para mostrar mensajes
show_message() {
    echo -e "${GREEN}✅ $1${NC}"
}

show_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

show_error() {
    echo -e "${RED}❌ $1${NC}"
}

show_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Verificar si Git está instalado
if ! command -v git &> /dev/null; then
    show_error "Git no está instalado. Por favor instala Git primero."
    exit 1
fi

show_message "Git encontrado"

# Verificar si estamos en un repositorio Git
if [ ! -d ".git" ]; then
    show_warning "No se encontró un repositorio Git. Inicializando..."
    git init
    git add .
    git commit -m "Initial commit - Manuales Panadería Antonella"
    show_message "Repositorio Git inicializado"
else
    show_message "Repositorio Git encontrado"
fi

# Mostrar opciones de deployment
echo ""
echo "🌐 Opciones de Deployment Gratuito:"
echo "1. GitHub Pages (Recomendado)"
echo "2. Netlify (Drag & Drop)"
echo "3. Vercel"
echo "4. Firebase Hosting"
echo ""

read -p "Selecciona una opción (1-4): " choice

case $choice in
    1)
        show_info "Deployment en GitHub Pages"
        echo ""
        echo "📋 Pasos para GitHub Pages:"
        echo "1. Crea un repositorio en GitHub llamado 'Manuales_Antoella'"
        echo "2. Ejecuta los siguientes comandos:"
        echo ""
        echo "git remote add origin https://github.com/TU-USUARIO/Manuales_Antoella.git"
        echo "git branch -M main"
        echo "git push -u origin main"
        echo ""
        echo "3. Ve a Settings > Pages en tu repositorio"
        echo "4. Source: Deploy from a branch"
        echo "5. Branch: main"
        echo "6. Folder: / (root)"
        echo ""
        echo "Tu sitio estará en: https://TU-USUARIO.github.io/Manuales_Antoella"
        ;;
    2)
        show_info "Deployment en Netlify"
        echo ""
        echo "📋 Pasos para Netlify:"
        echo "1. Ve a https://netlify.com"
        echo "2. Arrastra la carpeta del proyecto"
        echo "3. ¡Listo! Tu sitio estará en tu-sitio.netlify.app"
        echo ""
        echo "💡 Tip: También puedes conectar tu repositorio de GitHub"
        ;;
    3)
        show_info "Deployment en Vercel"
        echo ""
        echo "📋 Pasos para Vercel:"
        echo "1. Ve a https://vercel.com"
        echo "2. Conecta tu repositorio de GitHub"
        echo "3. Deploy automático en cada commit"
        echo ""
        echo "Tu sitio estará en: tu-sitio.vercel.app"
        ;;
    4)
        show_info "Deployment en Firebase Hosting"
        echo ""
        echo "📋 Pasos para Firebase:"
        echo "1. Instala Firebase CLI: npm install -g firebase-tools"
        echo "2. Ejecuta: firebase login"
        echo "3. Ejecuta: firebase init hosting"
        echo "4. Ejecuta: firebase deploy"
        echo ""
        echo "Tu sitio estará en: tu-sitio.web.app"
        ;;
    *)
        show_error "Opción inválida"
        exit 1
        ;;
esac

echo ""
show_message "¡Archivos de configuración listos!"
echo ""
echo "📁 Archivos creados:"
echo "• README.md - Documentación completa"
echo "• .gitignore - Archivos a ignorar"
echo "• .github/workflows/deploy.yml - GitHub Actions"
echo "• netlify.toml - Configuración Netlify"
echo "• vercel.json - Configuración Vercel"
echo "• deploy.sh - Este script"
echo ""

show_info "¿Necesitas ayuda con algún paso específico?"
echo "Puedes consultar el README.md para instrucciones detalladas."

echo ""
echo "🍞 ¡Gracias por usar Manuales Panadería Antonella!"
