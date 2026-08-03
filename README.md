# PATINA — лендинг мастерской

Премиальный сайт мастерской реставрации кожи (Санкт-Петербург).

## Пайплайн проекта

Все этапы (moodboard → wireframes → UI kit → экраны → prototype → анимации → разработка → публикация) описаны в **[PIPELINE.md](./PIPELINE.md)**.  
Новые задачи начинаем с него.

Живой сайт: https://vicktoriiaa.github.io/patina-landing/

## Локальный просмотр

```bash
npx --yes serve .
```

Откройте: http://localhost:3000/patina_v4_site.html

## Публикация на GitHub Pages

1. Установите Command Line Tools (если `git` не работает):
   ```bash
   xcode-select --install
   ```
2. Установите GitHub CLI: https://cli.github.com/
3. В папке проекта:
   ```bash
   git init
   git add .
   git commit -m "Publish PATINA landing for GitHub Pages"
   gh auth login
   gh repo create patina-landing --public --source=. --remote=origin --push
   gh api repos/$(gh api user -q .login)/patina-landing/pages -X POST -f build_type=legacy -f source[branch]=main -f source[path]=/
   ```
4. Сайт будет по адресу:
   `https://<ваш-username>.github.io/patina-landing/`

Или в настройках репозитория: **Settings → Pages → Deploy from a branch → main / root**.
