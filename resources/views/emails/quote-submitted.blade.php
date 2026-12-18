<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="utf-8">
    <title>Novo pedido de orçamento</title>
</head>
<body style="font-family: sans-serif; color: #241A10; line-height: 1.5;">
    <h2>Novo pedido de orçamento recebido no site</h2>
    <p><strong>Cliente:</strong> {{ $quote->client_name }}</p>
    <p><strong>Telefone / WhatsApp:</strong> {{ $quote->phone_whatsapp }}</p>
    @if ($quote->email)
        <p><strong>E-mail:</strong> {{ $quote->email }}</p>
    @endif
    <p><strong>Serviço:</strong> {{ $quote->service_type }}</p>
    @if ($quote->product)
        <p><strong>Produto de referência:</strong> {{ $quote->product->name }}</p>
    @endif
    @if ($quote->location)
        <p><strong>Localização:</strong> {{ $quote->location }}</p>
    @endif
    <p><strong>Detalhes:</strong><br>{{ $quote->details }}</p>
</body>
</html>
