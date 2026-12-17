<?php

namespace App\Filament\Resources;

use App\Filament\Resources\QuoteRequestResource\Pages;
use App\Models\QuoteRequest;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class QuoteRequestResource extends Resource
{
    protected static ?string $model = QuoteRequest::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-clipboard-document-list';

    protected static ?string $modelLabel = 'Pedido de Orçamento';

    protected static ?string $pluralModelLabel = 'Pedidos de Orçamento';

    protected static ?int $navigationSort = 5;

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('product_id')
                    ->label('Produto de referência')
                    ->relationship('product', 'name')
                    ->searchable()
                    ->preload()
                    ->nullable(),
                TextInput::make('service_type')
                    ->label('Tipo de serviço')
                    ->required()
                    ->maxLength(255),
                TextInput::make('client_name')
                    ->label('Nome do cliente')
                    ->required()
                    ->maxLength(255),
                TextInput::make('phone_whatsapp')
                    ->label('Telefone / WhatsApp')
                    ->required()
                    ->maxLength(255),
                TextInput::make('email')
                    ->label('E-mail')
                    ->email()
                    ->maxLength(255),
                TextInput::make('location')
                    ->label('Localização / Bairro')
                    ->maxLength(255),
                Select::make('status')
                    ->label('Estado')
                    ->options(QuoteRequest::STATUSES)
                    ->default('novo')
                    ->required(),
                FileUpload::make('attachment_path')
                    ->label('Anexo (foto ou planta)')
                    ->disk('public')
                    ->directory('quotes')
                    ->downloadable()
                    ->openable(),
                Textarea::make('details')
                    ->label('Detalhes do pedido')
                    ->rows(4)
                    ->columnSpanFull(),
                Textarea::make('admin_notes')
                    ->label('Notas internas')
                    ->rows(3)
                    ->columnSpanFull(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                TextColumn::make('client_name')
                    ->label('Cliente')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('phone_whatsapp')
                    ->label('WhatsApp')
                    ->searchable(),
                TextColumn::make('service_type')
                    ->label('Serviço')
                    ->searchable(),
                TextColumn::make('product.name')
                    ->label('Produto')
                    ->placeholder('Geral'),
                TextColumn::make('status')
                    ->label('Estado')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => QuoteRequest::STATUSES[$state] ?? $state)
                    ->color(fn (string $state): string => match ($state) {
                        'novo' => 'warning',
                        'em_analise' => 'info',
                        'orcamentado' => 'primary',
                        'aprovado', 'concluido' => 'success',
                        default => 'gray',
                    }),
                TextColumn::make('created_at')
                    ->label('Recebido em')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->label('Estado')
                    ->options(QuoteRequest::STATUSES),
            ])
            ->recordActions([
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListQuoteRequests::route('/'),
            'create' => Pages\CreateQuoteRequest::route('/create'),
            'edit' => Pages\EditQuoteRequest::route('/{record}/edit'),
        ];
    }
}
