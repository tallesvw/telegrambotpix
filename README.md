### Bot de Automação de Pagamentos via PIX e Acesso ao Telegram

Desenvolvi uma solução automatizada para comercialização de produtos digitais, integrando **Telegram, API do PicPay Empresas e geração de pagamentos via PIX**.

O sistema permite que o cliente interaja diretamente com um **bot no Telegram**, selecione o produto desejado e receba automaticamente uma cobrança PIX. Após a confirmação do pagamento através de **webhook**, o sistema valida a transação e libera o acesso ao conteúdo de forma automática.

Como etapa de segurança, o bot gera um **link de convite individual e temporário para o grupo do Telegram**, com validade de 10 minutos, permitindo que o usuário ingresse no grupo somente após a confirmação do pagamento.

**Principais tecnologias e recursos utilizados:**

* **Node.js + TypeScript** — desenvolvimento do backend e regras de negócio;
* **Telegram Bot API** — comunicação com usuários, gerenciamento do bot e geração de convites;
* **PicPay Empresas API** — criação e gerenciamento das cobranças PIX;
* **Webhooks** — recebimento automático da confirmação de pagamento;
* **Prisma ORM** — gerenciamento e persistência dos dados;
* **MySQL** — armazenamento das informações das transações e usuários;
* **JWT e validações de segurança** — proteção dos fluxos e autenticação;

O projeto foi desenvolvido com foco em **automação, segurança e redução da necessidade de intervenção manual**, criando um fluxo completo de **venda → geração do PIX → confirmação do pagamento → liberação automática do acesso**.
