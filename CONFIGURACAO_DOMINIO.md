# Configuração de DNS para dinalvesadvogados.com.br

Este documento contém os parâmetros exatos para você apontar o domínio **dinalvesadvogados.com.br** para o seu GitHub Pages.

---

## 1. Entradas de DNS a Configurar (No Registro.br ou onde comprou o domínio)

Acesse a administração de DNS do domínio **dinalvesadvogados.com.br** e insira as seguintes entradas:

### A) 4 Registros do Tipo "A" (Para dinalvesadvogados.com.br sem www):
Apontam o domínio raiz para os servidores oficiais do GitHub Pages:

| Tipo | Nome / Host | Valor / Destino |
| :--- | :--- | :--- |
| **A** | `@` (ou em branco) | `185.199.108.153` |
| **A** | `@` (ou em branco) | `185.199.109.153` |
| **A** | `@` (ou em branco) | `185.199.110.153` |
| **A** | `@` (ou em branco) | `185.199.111.153` |

### B) 1 Registro do Tipo "CNAME" (Para www.dinalvesadvogados.com.br):
Aponta o subdomínio `www` para o seu GitHub:

| Tipo | Nome / Host | Valor / Destino |
| :--- | :--- | :--- |
| **CNAME** | `www` | `andreweua.github.io.` |

*(No Registro.br: caso o campo não aceite o ponto no final, digite apenas `andreweua.github.io`).*

---

## 2. No Painel do GitHub

O arquivo `CNAME` já foi criado no repositório com o valor `www.dinalvesadvogados.com.br`.

Para verificar e ativar o certificado de segurança:
1. Acesse: **[github.com/andreweua/dinalves-joaopedro-advogados/settings/pages](https://github.com/andreweua/dinalves-joaopedro-advogados/settings/pages)**
2. Em **Custom domain**, confirme que consta: `www.dinalvesadvogados.com.br`.
3. Assim que o DNS propagar (geralmente entre 15 min e 2 horas):
   - O GitHub exibirá **"DNS check successful"**.
   - Marque a caixinha **"Enforce HTTPS"** para ativar o certificado SSL automático e gratuito.
