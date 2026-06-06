function processOrder(order) {
    
    if (!order || order.value <= 0) {
        return 'Valor Inexistente';
    }
    if (!order.client?.ativo) {
        return 'Cliente Inativo';
    }
    if (!order.itens || order.itens.length === 0) {
        return 'Pedido Vazio';
    }

    const temItemSemEstoque = order.itens.some(item => item?.estoque < 1);
    
    if (temItemSemEstoque) {
        return 'Sem estoque';
    }
    return 'Aprovado';
}