<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\Format;
use Intervention\Image\ImageManager;

class WebpImageService
{
    private ImageManager $manager;

    public function __construct()
    {
        $this->manager = new ImageManager(Driver::class);
    }

    /**
     * Convert a local file path to WebP on the public disk.
     */
    public function convertFromPath(
        string $sourceAbsolutePath,
        string $targetRelativePath,
        int $maxWidth = 1600,
        int $quality = 82,
    ): string {
        $normalizedPath = $this->ensureWebpExtension($targetRelativePath);

        $encoded = $this->manager
            ->decodePath($sourceAbsolutePath)
            ->orient()
            ->scaleDown(width: $maxWidth)
            ->encodeUsingFormat(Format::WEBP, quality: $quality);

        Storage::disk('public')->put($normalizedPath, (string) $encoded);

        return $normalizedPath;
    }

    /**
     * Convert an uploaded file (e.g. from Filament FileUpload) to WebP on the public disk.
     */
    public function convertUploadedFile(
        UploadedFile $file,
        string $directory,
        int $maxWidth = 1600,
        int $quality = 82,
    ): string {
        $filename = Str::ulid()->toBase32().'.webp';
        $relativePath = trim($directory, '/').'/'.$filename;

        return $this->convertFromPath(
            sourceAbsolutePath: $file->getRealPath(),
            targetRelativePath: $relativePath,
            maxWidth: $maxWidth,
            quality: $quality,
        );
    }

    private function ensureWebpExtension(string $path): string
    {
        $path = ltrim($path, '/');
        $extension = pathinfo($path, PATHINFO_EXTENSION);

        if ($extension === '') {
            return $path.'.webp';
        }

        return preg_replace('/\.[^.]+$/', '.webp', $path);
    }
}
