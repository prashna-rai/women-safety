<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$iconDir = $root.'/public/icons';

if (! is_dir($iconDir) && ! mkdir($iconDir, 0755, true) && ! is_dir($iconDir)) {
    fwrite(STDERR, "Unable to create {$iconDir}\n");
    exit(1);
}

/**
 * @return list<array{0: float, 1: float}>
 */
function sampleCubic(float $x0, float $y0, float $x1, float $y1, float $x2, float $y2, float $x3, float $y3, int $steps = 16): array
{
    $points = [];

    for ($i = 1; $i <= $steps; $i++) {
        $t = $i / $steps;
        $u = 1 - $t;
        $points[] = [
            ($u ** 3) * $x0 + 3 * ($u ** 2) * $t * $x1 + 3 * $u * ($t ** 2) * $x2 + ($t ** 3) * $x3,
            ($u ** 3) * $y0 + 3 * ($u ** 2) * $t * $y1 + 3 * $u * ($t ** 2) * $y2 + ($t ** 3) * $y3,
        ];
    }

    return $points;
}

/**
 * @param  list<array{0: float, 1: float}>  $points
 * @return list<int>
 */
function flattenPoints(array $points, float $scale, float $ox, float $oy): array
{
    $flat = [];

    foreach ($points as [$x, $y]) {
        $flat[] = (int) round($ox + $x * $scale);
        $flat[] = (int) round($oy + $y * $scale);
    }

    return $flat;
}

function filledRoundedRect(GdImage $image, int $x, int $y, int $w, int $h, int $radius, int $color): void
{
    imagefilledrectangle($image, $x + $radius, $y, $x + $w - $radius, $y + $h, $color);
    imagefilledrectangle($image, $x, $y + $radius, $x + $w, $y + $h - $radius, $color);
    imagefilledellipse($image, $x + $radius, $y + $radius, $radius * 2, $radius * 2, $color);
    imagefilledellipse($image, $x + $w - $radius, $y + $radius, $radius * 2, $radius * 2, $color);
    imagefilledellipse($image, $x + $radius, $y + $h - $radius, $radius * 2, $radius * 2, $color);
    imagefilledellipse($image, $x + $w - $radius, $y + $h - $radius, $radius * 2, $radius * 2, $color);
}

function drawLogo(GdImage $image, int $size, int $color, float $insetRatio): void
{
    $box = $size * (1 - (2 * $insetRatio));
    $scale = $box / 42;
    $ox = ($size - (40 * $scale)) / 2;
    $oy = ($size - (42 * $scale)) / 2;

    $shield = [
        [20.0, 3.5],
        [6.5, 9.2],
        [6.5, 19.3],
    ];
    $shield = array_merge($shield, sampleCubic(6.5, 19.3, 6.5, 27.7, 12.1, 35.4, 20.0, 38.0, 20));
    $shield = array_merge($shield, sampleCubic(20.0, 38.0, 27.9, 35.4, 33.5, 27.7, 33.5, 19.3, 20));
    $shield[] = [33.5, 9.2];

    $heart = [
        [20.0, 27.4],
    ];
    $heart = array_merge($heart, sampleCubic(20.0, 27.4, 13.8, 23.7, 13.8, 19.4, 13.8, 19.4, 12));
    $heart = array_merge($heart, sampleCubic(13.8, 19.4, 13.8, 17.2, 15.5, 15.6, 17.5, 15.6, 10));
    $heart = array_merge($heart, sampleCubic(17.5, 15.6, 18.7, 15.6, 19.7, 16.2, 20.0, 17.1, 8));
    $heart = array_merge($heart, sampleCubic(20.0, 17.1, 20.3, 16.2, 21.3, 15.6, 22.5, 15.6, 8));
    $heart = array_merge($heart, sampleCubic(22.5, 15.6, 24.5, 15.6, 26.2, 17.2, 26.2, 19.4, 10));
    $heart = array_merge($heart, sampleCubic(26.2, 19.4, 26.2, 23.7, 20.0, 27.4, 20.0, 27.4, 12));

    $shieldFlat = flattenPoints($shield, $scale, $ox, $oy);
    $heartFlat = flattenPoints($heart, $scale, $ox, $oy);

    imagefilledpolygon($image, $shieldFlat, $color);

    $cut = imagecolorallocate($image, 190, 18, 60);
    imagefilledpolygon($image, $heartFlat, $cut);
}

function createIcon(int $size, bool $maskable, string $path): void
{
    $image = imagecreatetruecolor($size, $size);
    imagealphablending($image, true);
    imagesavealpha($image, true);

    $rose = imagecolorallocate($image, 190, 18, 60);
    $white = imagecolorallocate($image, 255, 255, 255);
    $transparent = imagecolorallocatealpha($image, 0, 0, 0, 127);

    imagefill($image, 0, 0, $transparent);

    if ($maskable) {
        imagefilledrectangle($image, 0, 0, $size - 1, $size - 1, $rose);
        drawLogo($image, $size, $white, 0.22);
    } else {
        $radius = (int) round($size * 0.22);
        filledRoundedRect($image, 0, 0, $size, $size, $radius, $rose);
        drawLogo($image, $size, $white, 0.16);
    }

    imagepng($image, $path, 9);
    imagedestroy($image);
}

createIcon(180, false, $root.'/public/apple-touch-icon.png');
createIcon(192, false, $iconDir.'/icon-192.png');
createIcon(512, false, $iconDir.'/icon-512.png');
createIcon(192, true, $iconDir.'/maskable-192.png');
createIcon(512, true, $iconDir.'/maskable-512.png');
createIcon(32, false, $iconDir.'/favicon-32.png');

echo "PWA icons generated.\n";
