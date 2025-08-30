# 🚀 Instalação do Site LimpaBrasil no cPanel - Passo a Passo

## 📋 Pré-requisitos
- Acesso ao cPanel da sua hospedagem
- Arquivo `limpabrasil-cpanel.tar.gz` baixado

---

## 📥 PASSO 1: Preparar os Arquivos

### 1.1 Baixar o Arquivo
- Baixe o arquivo `limpabrasil-cpanel.tar.gz` que foi gerado

### 1.2 Extrair o Conteúdo
1. **No Windows:** Clique com botão direito → "Extrair aqui"
2. **No Mac:** Duplo clique no arquivo
3. **No Linux:** `tar -xzf limpabrasil-cpanel.tar.gz`

### 1.3 Localizar a Pasta `public`
Após extrair, você verá:
```
📁 limpabrasil/
├── 📁 public/           ← Esta pasta é importante!
│   ├── index.html
│   ├── .htaccess
│   └── 📁 assets/
├── index.js
├── package.json
└── INSTRUCOES_CPANEL.md
```

---

## 🌐 PASSO 2: Acessar o cPanel

### 2.1 Fazer Login no cPanel
1. Acesse: `seudominio.com/cpanel` ou `seudominio.com:2083`
2. Digite seu usuário e senha
3. Faça login

### 2.2 Localizar o Gerenciador de Arquivos
1. Procure por **"Gerenciador de Arquivos"** ou **"File Manager"**
2. Clique para abrir

---

## 📂 PASSO 3: Navegar para a Pasta Correta

### 3.1 Acessar public_html
1. No Gerenciador de Arquivos, clique em **"public_html"**
2. Esta é a pasta onde seu site ficará visível na internet

### 3.2 Limpar a Pasta (Se Necessário)
⚠️ **CUIDADO:** Só faça isso se não tiver nada importante na pasta
1. Selecione todos os arquivos existentes
2. Clique em **"Excluir"** ou **"Delete"**

---

## ⬆️ PASSO 4: Fazer Upload dos Arquivos

### 4.1 Fazer Upload
1. Clique no botão **"Enviar"** ou **"Upload"**
2. **IMPORTANTE:** Faça upload APENAS dos arquivos da pasta `public/`:
   - `index.html`
   - `.htaccess`
   - Toda a pasta `assets/`

### 4.2 Métodos de Upload

**Método A - Arrastar e Soltar:**
1. Abra a pasta `public/` no seu computador
2. Selecione todos os arquivos (Ctrl+A)
3. Arraste para a área de upload do cPanel

**Método B - Botão Upload:**
1. Clique em **"Selecionar Arquivo"**
2. Navegue até a pasta `public/`
3. Selecione todos os arquivos
4. Clique **"Upload"**

### 4.3 Aguardar o Upload
- Aguarde 100% do upload de todos os arquivos
- Você verá uma barra de progresso

---

## ✅ PASSO 5: Verificar a Instalação

### 5.1 Estrutura Final
Sua pasta `public_html` deve ficar assim:
```
📁 public_html/
├── index.html           ✅
├── .htaccess           ✅
└── 📁 assets/          ✅
    ├── index-[hash].css
    └── index-[hash].js
```

### 5.2 Testar o Site
1. Abra uma nova aba no navegador
2. Digite: `seudominio.com`
3. Seu site deve carregar completamente!

---

## 🔧 PASSO 6: Configurações Finais

### 6.1 Verificar Permissões
1. No cPanel, clique com botão direito nos arquivos
2. Selecione **"Permissões"** ou **"Permissions"**
3. Configure:
   - Arquivos: `644`
   - Pastas: `755`

### 6.2 Testar Funcionalidades
✅ **Teste essas funções:**
- [ ] Site carrega corretamente
- [ ] Menu de navegação funciona
- [ ] Botão WhatsApp abre corretamente
- [ ] Site é responsivo no celular
- [ ] Todas as seções aparecem

---

## 📱 PASSO 7: Configurar o WhatsApp

### 7.1 Editar Número do WhatsApp
1. No cPanel, edite o arquivo `assets/index-[hash].js`
2. Procure por: `5531980252882`
3. Para alterar para outro número, use o formato: `55DDNUMERO`
   - Exemplo: `5511987654321`

---

## 🖼️ PASSO 8: Personalizar as Imagens (Opcional)

### 8.1 Onde Estão as Imagens Atualmente
No seu site, as imagens estão vindo do **Unsplash** (serviço gratuito de imagens). Elas estão "linkadas" diretamente do servidor deles.

### 8.2 Três Maneiras de Alterar as Imagens

#### **Método 1: Substituir por Suas Próprias Imagens (Recomendado)**

**8.2.1 Preparar Suas Imagens**
- **Formato:** JPG ou PNG
- **Tamanho recomendado:** 
  - Hero (principal): 800x600px
  - Galeria: 600x400px
  - Sobre: 800x600px

**8.2.2 Upload no cPanel**
1. **Criar pasta para imagens:**
   - No cPanel, dentro de `public_html`
   - Crie uma pasta chamada `imagens`

2. **Fazer upload:**
   - Entre na pasta `imagens`
   - Faça upload das suas fotos
   - Exemplo: `hero.jpg`, `sobre.jpg`, `galeria1.jpg`, etc.

**8.2.3 Editar o Código**
1. **No cPanel, edite o arquivo `index.html`**
2. **Procure pelas URLs das imagens do Unsplash:**
   ```html
   src="https://images.unsplash.com/photo-..."
   ```

3. **Substitua por suas imagens:**
   ```html
   src="imagens/hero.jpg"
   src="imagens/sobre.jpg"
   src="imagens/galeria1.jpg"
   ```

#### **Método 2: Editar o Arquivo JavaScript (Mais Técnico)**

**8.2.4 Localizar o Arquivo**
- No cPanel, abra a pasta `assets`
- Edite o arquivo `index-[hash].js`

**8.2.5 Procurar e Substituir**
1. **Procure por:** `https://images.unsplash.com`
2. **Substitua** pelas URLs das suas imagens

#### **Método 3: Usar Imagens Online (Mais Fácil)**

**8.2.6 Hospedar Imagens Online**
- Use **Google Drive**, **Imgur**, ou **seu próprio site**
- Copie o link direto da imagem

**8.2.7 Substituir Links**
- Edite o `index.html`
- Troque as URLs do Unsplash pelos novos links

### 8.3 Exemplo Prático - Alterar Imagem Principal

**Vamos alterar a imagem principal (hero):**

1. **Prepare sua imagem** (800x600px, chame de `hero.jpg`)

2. **No cPanel:**
   - Vá para `public_html`
   - Crie pasta `imagens`
   - Faça upload do `hero.jpg`

3. **Edite o `index.html`:**
   - Procure por:
   ```html
   src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?..."
   ```
   
   - Substitua por:
   ```html
   src="imagens/hero.jpg"
   ```

4. **Salve** e teste o site!

### 8.4 Imagens que Você Pode Alterar

**Seção Hero (Principal):**
- Imagem principal da página inicial
- Profissional limpando ou materiais de limpeza

**Seção Sobre:**
- Equipe da empresa
- Profissionais uniformizados

**Galeria (6 imagens):**
- Antes/depois da limpeza
- Ambientes limpos
- Equipe trabalhando
- Materiais e equipamentos

### 8.5 Dicas Importantes

**✅ Faça Assim:**
- Use imagens de boa qualidade
- Mantenha proporções similares
- Comprima as imagens (use TinyPNG.com)
- Teste no celular após alterar

**❌ Evite:**
- Imagens muito pesadas (acima de 500KB)
- Formatos não suportados (WEBP, TIFF)
- Imagens com copyright

### 8.6 Ferramentas Úteis

- **Redimensionar:** Canva.com, GIMP
- **Comprimir:** TinyPNG.com
- **Formato:** Converter para JPG no Paint ou Photoshop

### 8.7 Resolução de Problemas - Imagens

**Imagem não aparece:**
1. Verifique se o nome do arquivo está correto
2. Confirme se a pasta `imagens` existe
3. Teste o link direto: `seusite.com/imagens/hero.jpg`

**Site ficou lento:**
1. Comprima as imagens
2. Use formatos JPG em vez de PNG

---

## 🎯 RESULTADO FINAL

Após seguir todos os passos, você terá:

✅ **Site Profissional Funcionando:**
- Design moderno e responsivo
- Seções: Início, Serviços, Sobre, Galeria, Depoimentos, Contato
- Botão WhatsApp flutuante
- Navegação suave entre seções
- Otimizado para celular e desktop

⚠️ **Observação sobre o Formulário:**
- O formulário de contato aparecerá, mas não enviará emails
- Para funcionar, você precisará integrar com:
  - Formspree.io (gratuito)
  - EmailJS (gratuito até 200 emails/mês)
  - Ou outro serviço de formulário

---

## 🆘 Resolução de Problemas

### Problema: Site não carrega
**Solução:**
1. Verifique se o arquivo `index.html` está na pasta `public_html`
2. Verifique se o arquivo `.htaccess` foi enviado
3. Aguarde 5-10 minutos para propagação

### Problema: CSS não carrega (site sem estilo)
**Solução:**
1. Verifique se a pasta `assets/` foi enviada completamente
2. Confirme as permissões dos arquivos (644)

### Problema: Botão WhatsApp não funciona
**Solução:**
1. Edite o número do WhatsApp no arquivo JavaScript
2. Use o formato correto: `55DDNUMERO`

---

## 📞 Suporte

Se tiver dúvidas:
1. Verifique se seguiu todos os passos
2. Confirme que enviou apenas os arquivos da pasta `public/`
3. Teste em diferentes navegadores

**🎉 Parabéns! Seu site está no ar!**