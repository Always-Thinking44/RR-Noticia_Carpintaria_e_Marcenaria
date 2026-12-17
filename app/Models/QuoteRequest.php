<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class QuoteRequest extends Model
{
    public const STATUSES = [
        'novo' => 'Novo',
        'em_analise' => 'Em análise',
        'orcamentado' => 'Orçamentado',
        'aprovado' => 'Aprovado',
        'concluido' => 'Concluído',
    ];

    protected $fillable = [
        'product_id',
        'service_type',
        'client_name',
        'phone_whatsapp',
        'email',
        'location',
        'details',
        'attachment_path',
        'status',
        'admin_notes',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
