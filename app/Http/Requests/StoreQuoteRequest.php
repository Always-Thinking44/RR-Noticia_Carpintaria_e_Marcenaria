<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreQuoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'product_id' => ['nullable', 'exists:products,id'],
            'service_type' => ['required', 'string', 'max:120'],
            'client_name' => ['required', 'string', 'max:160'],
            'phone_whatsapp' => ['required', 'string', 'max:40'],
            'email' => ['nullable', 'email', 'max:160'],
            'location' => ['nullable', 'string', 'max:200'],
            'details' => ['required', 'string', 'max:3000'],
            'attachment' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:5120'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'service_type.required' => 'Seleccione o tipo de serviço pretendido.',
            'client_name.required' => 'Indique o seu nome.',
            'phone_whatsapp.required' => 'Indique um número de telefone ou WhatsApp.',
            'email.email' => 'O endereço de e-mail não é válido.',
            'details.required' => 'Descreva brevemente o projecto ou medidas pretendidas.',
            'attachment.mimes' => 'O anexo deve ser uma imagem (JPG, PNG, WebP) ou PDF.',
            'attachment.max' => 'O ficheiro anexo não pode ultrapassar 5 MB.',
        ];
    }
}
