// Áreas de atuação: profissão, ícone e serviços de exemplo (a profissional troca tudo).
window.NICHOS = {
  sobrancelhas: { rotulo: 'Sobrancelhas', profissao: 'Designer de Sobrancelhas', icone: 'sobrancelha', servicos: [
    { grupo: 'Design', nome: 'Design personalizado', preco: 45, duracao: '40 min', detalhe: 'Mapeamento do rosto e modelagem respeitando o seu desenho natural.' },
    { grupo: 'Design', nome: 'Design com henna', preco: 60, duracao: '1h', detalhe: 'Preenche pequenas falhas e deixa o olhar mais marcado por alguns dias.' },
    { grupo: 'Design', nome: 'Brow lamination', preco: 120, duracao: '1h', detalhe: 'Fios alinhados para cima, com efeito de sobrancelha cheia e penteada.' },
    { grupo: 'Micropigmentação', nome: 'Fio a fio', preco: 450, duracao: '2h', detalhe: 'Traços desenhados um a um, com resultado natural e duradouro.' },
    { grupo: 'Micropigmentação', nome: 'Shadow', preco: 480, duracao: '2h', detalhe: 'Efeito esfumado e suave, como uma sombra bem aplicada.' },
    { grupo: 'Micropigmentação', nome: 'Retoque', preco: 150, duracao: '1h', detalhe: 'De 30 a 45 dias após o procedimento.' },
  ]},
  cilios: { rotulo: 'Cílios', profissao: 'Lash Designer', icone: 'olho', servicos: [
    { grupo: 'Extensão', nome: 'Fio a fio clássico', preco: 140, duracao: '1h30', detalhe: 'Um fio sintético em cada cílio natural. Alonga com leveza.' },
    { grupo: 'Extensão', nome: 'Volume brasileiro', preco: 160, duracao: '1h40', detalhe: 'Mais preenchimento sem perder a naturalidade.' },
    { grupo: 'Extensão', nome: 'Volume russo', preco: 190, duracao: '2h', detalhe: 'Leques bem fechados para um olhar intenso e escuro.' },
    { grupo: 'Extensão', nome: 'Efeito fox', preco: 185, duracao: '1h40', detalhe: 'Alongamento no canto externo, com olhar puxado e sofisticado.' },
    { grupo: 'Manutenção e extras', nome: 'Manutenção', preco: 110, precoRotulo: 'a partir de', duracao: '1h', detalhe: 'Entre 15 e 20 dias, conforme a técnica.' },
    { grupo: 'Manutenção e extras', nome: 'Lash lifting', preco: 120, duracao: '1h', detalhe: 'Curvatura dos seus próprios cílios, sem extensão.' },
    { grupo: 'Manutenção e extras', nome: 'Remoção', preco: 30, duracao: '20 min', detalhe: 'Retirada segura, sem puxar os fios naturais.' },
  ]},
  labios: { rotulo: 'Lábios', profissao: 'Micropigmentadora Labial', icone: 'labios', servicos: [
    { grupo: 'Micropigmentação labial', nome: 'Revitalização labial', preco: 590, duracao: '2h', detalhe: 'Devolve cor e contorno com um efeito natural de boca saudável.' },
    { grupo: 'Micropigmentação labial', nome: 'Lip blush', preco: 690, duracao: '2h30', detalhe: 'Cor suave e uniforme, como um batom leve que não sai.' },
    { grupo: 'Micropigmentação labial', nome: 'Neutralização labial', preco: 750, duracao: '2h30', detalhe: 'Para lábios escurecidos: neutraliza o tom antes da cor final.' },
    { grupo: 'Retoques', nome: 'Retoque labial', preco: 200, duracao: '1h30', detalhe: 'De 30 a 45 dias após o procedimento.' },
    { grupo: 'Retoques', nome: 'Avaliação', preco: 0, precoRotulo: 'gratuita', duracao: '20 min', detalhe: 'Análise do tom dos lábios e escolha da cor ideal.' },
  ]},
  unhas: { rotulo: 'Unhas', profissao: 'Nail Designer', icone: 'unha', servicos: [
    { grupo: 'Alongamento', nome: 'Fibra de vidro', preco: 180, duracao: '2h30', detalhe: 'Alongamento fino e resistente, com acabamento natural.' },
    { grupo: 'Alongamento', nome: 'Banho de gel', preco: 120, duracao: '1h30', detalhe: 'Reforço na unha natural, com mais brilho e durabilidade.' },
    { grupo: 'Alongamento', nome: 'Manutenção', preco: 120, duracao: '1h30', detalhe: 'A cada 20 a 25 dias.' },
    { grupo: 'Esmaltação', nome: 'Esmaltação em gel', preco: 70, duracao: '1h', detalhe: 'Cor que dura semanas sem descascar.' },
    { grupo: 'Esmaltação', nome: 'Pé e mão', preco: 65, duracao: '1h20', detalhe: 'Cutilagem, lixamento e esmaltação tradicional.' },
    { grupo: 'Esmaltação', nome: 'Nail art de Natal', preco: 15, precoRotulo: 'por unha', duracao: '', detalhe: 'Desenhos, glitter e pedrarias de fim de ano.' },
  ]},
  cabelos: { rotulo: 'Cabelos', profissao: 'Cabeleireira', icone: 'tesoura', servicos: [
    { grupo: 'Corte e finalização', nome: 'Corte feminino', preco: 120, duracao: '1h', detalhe: 'Corte com lavagem e finalização.' },
    { grupo: 'Corte e finalização', nome: 'Escova modelada', preco: 70, duracao: '50 min', detalhe: 'Movimento e brilho para as festas.' },
    { grupo: 'Química', nome: 'Mechas', preco: 450, precoRotulo: 'a partir de', duracao: '4h', detalhe: 'Valor final conforme comprimento e volume.' },
    { grupo: 'Química', nome: 'Coloração', preco: 180, duracao: '2h', detalhe: 'Cor uniforme com tratamento pós-química.' },
    { grupo: 'Tratamento', nome: 'Hidratação profunda', preco: 90, duracao: '1h', detalhe: 'Recupera maciez e brilho.' },
  ]},
  maquiagem: { rotulo: 'Maquiagem', profissao: 'Maquiadora', icone: 'pincel', servicos: [
    { grupo: 'Maquiagem', nome: 'Maquiagem social', preco: 180, duracao: '1h', detalhe: 'Para festas, confraternizações e ceias.' },
    { grupo: 'Maquiagem', nome: 'Maquiagem + penteado', preco: 320, duracao: '2h', detalhe: 'Produção completa para a sua noite.' },
    { grupo: 'Maquiagem', nome: 'Noivas e formandas', preco: 450, precoRotulo: 'a partir de', duracao: '2h', detalhe: 'Com teste prévio agendado.' },
    { grupo: 'Extras', nome: 'Cílios postiços', preco: 30, duracao: '', detalhe: 'Tufos ou cílios inteiros.' },
  ]},
  depilacao: { rotulo: 'Depilação', profissao: 'Depiladora', icone: 'folha', servicos: [
    { grupo: 'Cera', nome: 'Virilha completa', preco: 60, duracao: '40 min', detalhe: 'Com cera de baixa temperatura.' },
    { grupo: 'Cera', nome: 'Perna inteira', preco: 70, duracao: '40 min', detalhe: 'Pele lisa para o verão.' },
    { grupo: 'Cera', nome: 'Axila', preco: 25, duracao: '15 min', detalhe: 'Rápida e com pós-depilatório calmante.' },
    { grupo: 'Combos', nome: 'Combo verão', preco: 140, duracao: '1h20', detalhe: 'Virilha, perna inteira e axila.' },
  ]},
  estetica: { rotulo: 'Estética', profissao: 'Esteticista', icone: 'gota', servicos: [
    { grupo: 'Facial', nome: 'Limpeza de pele', preco: 160, duracao: '1h20', detalhe: 'Extração, peeling e máscara calmante.' },
    { grupo: 'Facial', nome: 'Glow de festas', preco: 190, duracao: '1h', detalhe: 'Hidratação intensa e luminosidade para as fotos.' },
    { grupo: 'Corporal', nome: 'Drenagem linfática', preco: 130, duracao: '1h', detalhe: 'Desincha e alivia a retenção de líquido.' },
    { grupo: 'Corporal', nome: 'Pacote 4 drenagens', preco: 460, duracao: '', detalhe: 'Para usar em dezembro e janeiro.' },
  ]},
  outra: { rotulo: 'Outra área', profissao: 'Profissional da Beleza', icone: 'brilho', servicos: [
    { grupo: 'Serviços', nome: 'Serviço principal', preco: 150, duracao: '1h', detalhe: 'Descreva aqui o que a cliente recebe.' },
    { grupo: 'Serviços', nome: 'Serviço especial', preco: 220, duracao: '1h30', detalhe: 'Uma versão mais completa do seu atendimento.' },
    { grupo: 'Serviços', nome: 'Retorno', preco: 80, duracao: '40 min', detalhe: 'Para quem já é sua cliente.' },
  ]},
};

window.ESTILOS = {
  classico:    { rotulo: 'Clássico',    descricao: 'Veludo vinho, renda e selo de cera dourado.' },
  romantico:   { rotulo: 'Romântico',   descricao: 'Rosé, laço de cetim e renda delicada.' },
  minimalista: { rotulo: 'Minimalista', descricao: 'Papel marfim, linhas finas e muito respiro.' },
  fashion:     { rotulo: 'Fashion',     descricao: 'Preto editorial com dourado metálico.' },
};
