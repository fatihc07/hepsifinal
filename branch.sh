#!/usr/bin/env bash
set -euo pipefail

# Kullanım:
#   ./branch.sh [branch_adı] [commit_mesajı]
# Örnek:
#   ./branch.sh feat/dark-mode "Koyu ve açık tema modu eklendi"

BRANCH_NAME="${1:-}"
COMMIT_MSG="${2:-}"

if [[ -z "$BRANCH_NAME" ]]; then
  read -rp "Branch adını girin (örn: feat/yeni-ozellik): " BRANCH_NAME
fi

if [[ -z "$BRANCH_NAME" ]]; then
  echo "Hata: Branch adı boş olamaz." >&2
  exit 1
fi

if [[ "$BRANCH_NAME" == "main" || "$BRANCH_NAME" == "master" ]]; then
  echo "Hata: Doğrudan '$BRANCH_NAME' branch'ine gönderim engellendi. Lütfen ayrı bir özellik branch'i kullanın." >&2
  exit 1
fi

# Git reposu ve remote kontrolü
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Hata: Bu dizin bir Git reposu değil." >&2
  exit 1
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Hata: 'origin' remote tanımlı değil." >&2
  exit 1
fi

# Branch varsa geç, yoksa oluştur
if git show-ref --verify --quiet "refs/heads/${BRANCH_NAME}"; then
  git checkout "$BRANCH_NAME"
else
  git checkout -b "$BRANCH_NAME"
fi

# Değişiklik varsa commit et
if [[ -n "$(git status --porcelain)" ]]; then
  if [[ -z "$COMMIT_MSG" ]]; then
    read -rp "Commit mesajını girin: " COMMIT_MSG
  fi
  if [[ -z "$COMMIT_MSG" ]]; then
    COMMIT_MSG="chore: ${BRANCH_NAME} güncellemeleri"
  fi
  git add -A
  git commit -m "$COMMIT_MSG"
else
  echo "Bilgi: Commit edilecek yeni değişiklik yok."
fi

# Branch'i GitHub'a pushla
git push -u origin "$BRANCH_NAME"

# gh CLI varsa Pull Request aç (veya mevcut PR'ı göster)
if command -v gh >/dev/null 2>&1; then
  EXISTING_PR="$(gh pr list --head "$BRANCH_NAME" --base main --json url --jq '.[0].url' 2>/dev/null || true)"
  if [[ -n "$EXISTING_PR" ]]; then
    echo "Mevcut Pull Request: $EXISTING_PR"
  else
    gh pr create --base main --head "$BRANCH_NAME" --fill
  fi
else
  echo "Not: GitHub CLI (gh) bulunamadı. GitHub üzerinden '$BRANCH_NAME' -> 'main' için Pull Request açabilirsiniz."
fi

echo "Başarılı: Değişiklikler '$BRANCH_NAME' branch'ine gönderildi. GitHub üzerinden onaylayıp main'e dahil edebilirsiniz."
