function processOrder(order) {
    //Uma variavel com valor que pode sofrer mudanças.
    let status = 'Pendente';

    let order = {
        client: {
            ativo,
        },
        itens: [estoque = 1, 'a'],
        value: 10
    }

    if (order.value > 0) {
        if (order.client.ativo) {
            if (order?.itens?.length > 0) {
                for (let i = 0; i < order.itens.length; i++) {
                    if (order?.itens[i]?.estoque < 1) {
                        status = 'Sem estoque';
                        break;
                    }
                }
                if (status !== 'Sem estoque') status = 'Aprovado'; // Caso encerrado o loop, confirma que foi aprovado.
            } else {
                status = 'Pedido Vazio';
            }
        } else {
            status = 'Cliente Inativo';
        }
    } else {
        status = 'Valor Inexistente';
    }
    return status;
}