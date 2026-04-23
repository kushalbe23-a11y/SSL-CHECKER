#!/bin/bash
# ============================================================
#  SSL Vault — First-time Setup Script
#  Run this once after extracting the zip
# ============================================================

RED='\033[0;31m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo ""
echo -e "${CYAN}  🔐 SSL Vault — Certificate Inspector${NC}"
echo -e "${CYAN}  =====================================${NC}"
echo ""

# Check Node.js
if ! command -v node &>/dev/null; then
  echo -e "${RED}  ✗ Node.js not found.${NC}"
  echo "    Install from: https://nodejs.org (LTS version)"
  exit 1
fi

NODE_VER=$(node -v)
echo -e "${GREEN}  ✓ Node.js ${NODE_VER} detected${NC}"

# Install dependencies
echo ""
echo -e "${YELLOW}  Installing backend dependencies...${NC}"
cd "$(dirname "$0")/backend" || exit 1
npm install

if [ $? -ne 0 ]; then
  echo -e "${RED}  ✗ npm install failed. Check your internet connection.${NC}"
  exit 1
fi

echo ""
echo -e "${GREEN}  ✓ All dependencies installed!${NC}"
echo ""
echo -e "${CYAN}  ── HOW TO RUN ───────────────────────────────────────${NC}"
echo ""
echo -e "  1. Start the backend API:"
echo -e "     ${YELLOW}cd backend && node server.js${NC}"
echo ""
echo -e "  2. Open the frontend:"
echo -e "     ${YELLOW}Open frontend/index.html in your browser${NC}"
echo ""
echo -e "  Or just run: ${YELLOW}./scripts/start.sh${NC}"
echo ""
echo -e "${CYAN}  ── DEPLOY ONLINE ─────────────────────────────────────${NC}"
echo -e "  Read ${YELLOW}DEPLOY_GUIDE.txt${NC} for step-by-step hosting instructions"
echo ""
