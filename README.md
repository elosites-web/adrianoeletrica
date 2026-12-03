# Adriano Elétrica — prévia comercial da ēloSites

Node 22.12+ e npm. Rode npm ci, npm run dev e npm run build. O diretório de saída é dist.
O projeto Netlify adriano-eletrica foi criado na equipe elosites-br. Para gerar uma prévia avulsa com a conta autorizada, execute após o build:

```sh
npx netlify-cli login
npx netlify-cli deploy --dir=dist --site=88825bae-b265-4b94-ab1a-1d139c2db1b9 --no-build
```

Use a URL de rascunho retornada. Não acrescente --prod. Quem receber a URL poderá consultar os dados e a proposta. O bloqueio de indexação não é controle de acesso.


Antes de publicar uma versão definitiva, validar a grafia de endereço e e-mail, escopo dos serviços, imagem ilustrativa, marca redesenhada, condições da parceria e contato para candidaturas. Remover a barra comercial, o conteúdo da proposta e a proteção contra build de produção apenas na versão aprovada. Rever metadados e noindex. Não há banco de dados nem rastreamento. As mensagens são revisadas e enviadas pelo próprio visitante.
