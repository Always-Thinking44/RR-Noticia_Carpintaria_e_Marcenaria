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
        $newQuotes = QuoteRequest::where('status', 'novo')->count();

        return [
            Stat::make('Produtos Activos', Product::where('is_active', true)->count())
                ->description('Peças publicadas no catálogo'),
            Stat::make('Novos Orçamentos', $newQuotes)
                ->description($newQuotes > 0 ? 'Pedidos a aguardar análise' : 'Sem pedidos pendentes')
                ->color($newQuotes > 0 ? 'primary' : null),
            Stat::make('Obras & Projectos', Project::where('is_active', true)->count())
                ->description('Portfólio publicado'),
            Stat::make('Parceiros Activos', Partner::where('is_active', true)->count())
                ->description('Clientes e parceiros institucionais'),
        ];
    }
}
