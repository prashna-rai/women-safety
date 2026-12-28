<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PwaTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_includes_installable_app_tags(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertSee('/manifest.webmanifest', false)
            ->assertSee('apple-mobile-web-app-capable', false)
            ->assertSee('theme-color', false);
    }

    public function test_web_app_manifest_is_available(): void
    {
        $this->get(route('pwa.manifest'))
            ->assertOk()
            ->assertHeader('content-type', 'application/manifest+json; charset=utf-8')
            ->assertJsonPath('name', 'Women Safety')
            ->assertJsonPath('display', 'standalone')
            ->assertJsonPath('start_url', '/?source=pwa');
    }

    public function test_service_worker_is_available(): void
    {
        $this->get(route('pwa.service-worker'))
            ->assertOk()
            ->assertHeader('content-type', 'application/javascript; charset=utf-8')
            ->assertSee('women-safety-v1', false);
    }

    public function test_offline_page_is_available(): void
    {
        $this->get(route('pwa.offline'))
            ->assertOk()
            ->assertSee('You are offline', false)
            ->assertSee('1145', false);
    }
}
