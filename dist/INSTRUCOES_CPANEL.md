# Instruções de Instalação no cPanel - Site LimpaBrasil

## Opção 1: Site Estático (Recomendado para cPanel Básico)

### 1. Upload dos Arquivos Frontend
1. Acesse o **Gerenciador de Arquivos** no cPanel
2. Navegue até a pasta `public_html` (ou `www`)
3. Faça upload de todos os arquivos da pasta `public/`:
   - `index.html`
   - Pasta `assets/` (com todos os arquivos CSS e JS)
   - `.htaccess`

### 2. Configuração
- O site funcionará como um site estático
- O formulário de contato não enviará dados para o backend
- Recomendado para hospedagem básica

---

## Opção 2: Site Completo com Backend (Requer Node.js)

### Pré-requisitos
- cPanel com suporte a Node.js
- Acesso a terminal/SSH

### 1. Upload dos Arquivos
1. Crie uma pasta `limpabrasil` no seu diretório home
2. Faça upload de todos os arquivos:
   - `index.js` (servidor backend)
   - `package.json`
   - Pasta `public/` (frontend completo)

### 2. Instalação das Dependências
```bash
cd limpabrasil
npm install
```

### 3. Configuração do Node.js no cPanel
1. Acesse **Node.js** no cPanel
2. Clique em **Criar Aplicação**
3. Configure:
   - **Versão Node.js**: 18 ou superior
   - **Modo da aplicação**: Produção
   - **Diretório da aplicação**: limpabrasil
   - **URL da aplicação**: seu-dominio.com
   - **Arquivo de inicialização**: index.js

### 4. Variáveis de Ambiente (Opcional)
Se quiser usar banco de dados:
- `DATABASE_URL`: String de conexão do PostgreSQL
- `PORT`: 5000 (ou porta fornecida pelo provedor)

### 5. Iniciar a Aplicação
- No painel Node.js, clique em **Restart**
- A aplicação estará disponível no seu domínio

---

## Configuração do Formulário de Contato

### Para Site Estático (Opção 1)
1. Edite o arquivo `assets/index-[hash].js`
2. Procure pela função de envio do formulário
3. Substitua o endpoint da API por um serviço de formulário como:
   - Formspree.io
   - Netlify Forms
   - EmailJS

### Para Site com Backend (Opção 2)
- O formulário já está configurado para funcionar com o backend
- Os dados são salvos em memória (MemStorage)
- Para persistência, configure uma base de dados PostgreSQL

---

## Suporte

### Arquivos Importantes:
- `public/index.html` - Página principal
- `public/assets/` - CSS e JavaScript
- `index.js` - Servidor backend (apenas Opção 2)
- `.htaccess` - Configurações do servidor web

### Funcionalidades:
- ✅ Design responsivo
- ✅ Seções: Início, Serviços, Sobre, Galeria, Depoimentos, Contato
- ✅ Botão WhatsApp flutuante
- ✅ Formulário de contato
- ✅ Animações CSS

### Testado em:
- Chrome, Firefox, Safari, Edge
- Dispositivos móveis e desktop