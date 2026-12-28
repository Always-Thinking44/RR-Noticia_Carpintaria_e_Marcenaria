#!/usr/bin/env bash
set -e

PORT="${PORT:-80}"
sed -ri -e "s/Listen 80/Listen ${PORT}/g" /etc/apache2/ports.conf
sed -ri -e "s/:80>/:${PORT}>/g" /etc/apache2/sites-available/*.conf

rm -rf /var/www/html/public/storage
php artisan storage:link

php artisan migrate --force

# Seed initial catalog, partners, admin user and WebP images if storage is empty
if [ ! -f /var/www/html/storage/app/public/site/hero-worker.webp ]; then
    php artisan db:seed --force
fi

chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache
php artisan optimize

exec apache2-foreground
