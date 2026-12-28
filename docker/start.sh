#!/usr/bin/env bash
set -e

PORT="${PORT:-80}"
sed -ri -e "s/Listen 80/Listen ${PORT}/g" /etc/apache2/ports.conf
sed -ri -e "s/:80>/:${PORT}>/g" /etc/apache2/sites-available/*.conf

php artisan storage:link || true
php artisan migrate --force

# Seed initial catalog, partners, admin user and WebP images if storage is empty
if [ ! -f /var/www/html/storage/app/public/site/hero-worker.webp ]; then
    php artisan db:seed --force
fi

php artisan optimize

exec apache2-foreground
