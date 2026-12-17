<?php

namespace App\Filament\Widgets;

use App\Models\Partner;
use App\Models\Product;
use App\Models\Project;
use App\Models\QuoteRequest;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends StatsOverviewWidget
{
    protected function getStats(): array
    {
        return [
            Stat::make('Produtos Activos', Product::where('is_active', true)->count())
                ->description('Peças publicadas no catálogo')
                ->color('success'),
            Stat::make('Novos Orçamentos', QuoteRequest::where('status', 'novo')->count())
                ->description('Pedidos a aguardar análise')
                ->color('warning'),
            Stat::make('Obras & Projectos', Project::where('is_active', true)->count())
                ->description('Portfólio publicado'),
            Stat::make('Parceiros Activos', Partner::where('is_active', true)->count())
                ->description('Clientes e parceiros institucionais'),
        ];
    }
}
