#!/usr/bin/env bash
set -euo pipefail

# Kullanım:
#   ./release.sh [sürüm_numarası]
# Örnek:
#   ./release.sh v1.0.0
#   ./release.sh 1.0.0

VERSION="${1:-}"

if [[ -z "$VERSION" ]]; then
  read -rp "Sürüm numarasını girin (örn: v1.0.0): " VERSION
fi

if [[ -z "$VERSION" ]]; then
  echo "Hata: Sürüm numarası boş olamaz." >&2
  exit 1
fi

# Başında 'v' yoksa ekle
if [[ "$VERSION" != v* ]]; then
  VERSION="v${VERSION}"
fi

# Git reposu ve remote kontrolü
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Hata: Bu dizin bir Git reposu değil. Önce 'git init' ve 'git remote add origin <url>' çalıştırın." >&2
  exit 1
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Hata: 'origin' remote tanımlı değil. Önce 'git remote add origin <url>' ile GitHub reposunu bağlayın." >&2
  exit 1
fi

# gh CLI kontrolü
if ! command -v gh >/dev/null 2>&1; then
  echo "Hata: GitHub CLI (gh) yüklü değil." >&2
  exit 1
fi

# Sürüm notları dosyasını bul (önce releases/<VERSION>.md, yoksa RELEASE_NOTES.md)
NOTES_FILE=""
if [[ -f "releases/${VERSION}.md" ]]; then
  NOTES_FILE="releases/${VERSION}.md"
elif [[ -f "RELEASE_NOTES.md" ]]; then
  NOTES_FILE="RELEASE_NOTES.md"
else
  echo "Hata: Sürüm notları dosyası bulunamadı ('releases/${VERSION}.md' veya 'RELEASE_NOTES.md')." >&2
  exit 1
fi

echo "Sürüm: $VERSION"
echo "Sürüm notları: $NOTES_FILE"

# Commit edilmemiş değişiklik varsa uyar
if [[ -n "$(git status --porcelain)" ]]; then
  echo "Uyarı: Commit edilmemiş değişiklikler var. Yayınlamadan önce commit ve push yapmanız önerilir."
  read -rp "Yine de devam edilsin mi? (e/H): " CONFIRM
  if [[ ! "$CONFIRM" =~ ^[eEyY]$ ]]; then
    echo "İptal edildi."
    exit 0
  fi
fi

# Mevcut branch'i pushla
CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD)"
git push origin "$CURRENT_BRANCH"

# GitHub Release oluştur
gh release create "$VERSION" \
  --title "$VERSION" \
  --notes-file "$NOTES_FILE"

echo "Başarılı: $VERSION sürümü GitHub Releases üzerinde yayınlandı."
