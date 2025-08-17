# 🌱 Ecorobust - Aplicação Flask

Uma aplicação web robusta e sustentável desenvolvida com Flask, demonstrando as melhores práticas de desenvolvimento Python.

## ✨ Características

- **🚀 Rápido**: Desenvolvimento ágil com Flask
- **🛡️ Robusto**: Estrutura sólida e código limpo
- **🌿 Sustentável**: Arquitetura limpa e manutenível
- **📱 Responsivo**: Design adaptável para todos os dispositivos
- **🎨 Moderno**: Interface elegante com Bootstrap 5
- **⚡ Interativo**: JavaScript funcional e animações suaves

## 🏗️ Estrutura do Projeto

```
Ecorobust/
├── app.py                 # Aplicação principal Flask
├── requirements.txt       # Dependências Python
├── README.md             # Documentação do projeto
├── templates/            # Templates HTML Jinja2
│   ├── base.html         # Template base
│   ├── index.html        # Página inicial
│   ├── sobre.html        # Página sobre
│   └── contato.html      # Página de contato
├── static/               # Arquivos estáticos
│   ├── css/
│   │   └── style.css     # Estilos personalizados
│   └── js/
│       └── main.js       # JavaScript principal
└── venv/                 # Ambiente virtual Python
```

## 🚀 Como Executar

### Pré-requisitos

- Python 3.8 ou superior
- pip (gerenciador de pacotes Python)

### Instalação

1. **Clone o repositório** (se aplicável):
   ```bash
   git clone <url-do-repositorio>
   cd Ecorobust
   ```

2. **Ative o ambiente virtual**:
   ```bash
   # Windows
   venv\Scripts\activate
   
   # Linux/Mac
   source venv/bin/activate
   ```

3. **Instale as dependências**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Execute a aplicação**:
   ```bash
   python app.py
   ```

5. **Acesse no navegador**:
   ```
   http://localhost:5000
   ```

## 🌐 Rotas Disponíveis

| Rota | Método | Descrição |
|------|--------|-----------|
| `/` | GET | Página inicial |
| `/sobre` | GET | Página sobre o projeto |
| `/contato` | GET/POST | Formulário de contato |
| `/api/status` | GET | Status da API |

## 🛠️ Tecnologias Utilizadas

### Backend
- **Python 3.x**: Linguagem principal
- **Flask 2.3.3**: Microframework web
- **Jinja2**: Motor de templates
- **Werkzeug**: Utilitários WSGI

### Frontend
- **HTML5**: Estrutura semântica
- **CSS3**: Estilos e animações
- **JavaScript ES6+**: Funcionalidades interativas
- **Bootstrap 5**: Framework CSS responsivo
- **Font Awesome**: Ícones vetoriais

## 📱 Funcionalidades

### ✅ Implementadas
- [x] Sistema de roteamento Flask
- [x] Templates HTML reutilizáveis
- [x] API REST simples
- [x] Formulários funcionais
- [x] Design responsivo
- [x] Validação de formulários
- [x] Animações CSS/JS
- [x] Sistema de notificações

### 🔮 Próximas Implementações
- [ ] Sistema de autenticação
- [ ] Banco de dados (SQLAlchemy)
- [ ] Upload de arquivos
- [ ] Sistema de usuários
- [ ] Logs e monitoramento
- [ ] Testes automatizados
- [ ] Deploy automatizado

## 🎨 Personalização

### Cores
O tema principal usa a paleta de cores verde (`#198754`) que pode ser facilmente alterada no arquivo `static/css/style.css`:

```css
:root {
    --primary-color: #198754;
    --success-color: #198754;
    /* ... outras cores ... */
}
```

### Layout
- Templates baseados em Bootstrap 5
- Sistema de grid responsivo
- Componentes reutilizáveis
- Fácil customização via CSS

## 🔧 Configuração

### Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto:

```env
FLASK_ENV=development
FLASK_DEBUG=True
SECRET_KEY=sua-chave-secreta-aqui
```

### Configurações Flask
As configurações podem ser ajustadas no arquivo `app.py`:

```python
app.config['SECRET_KEY'] = 'sua-chave-secreta'
app.config['DEBUG'] = True
```

## 📊 API

### Endpoint de Status
```http
GET /api/status
```

**Resposta:**
```json
{
    "status": "online",
    "message": "Aplicação Flask funcionando!",
    "version": "1.0.0"
}
```

## 🧪 Testes

Para executar testes (quando implementados):

```bash
python -m pytest tests/
```

## 📦 Deploy

### Desenvolvimento
```bash
python app.py
```

### Produção
```bash
# Usando Gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 app:app

# Usando Waitress (Windows)
waitress-serve --host=0.0.0.0 --port=8000 app:app
```

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Agradecimentos

- **Flask Community**: Pelo excelente framework
- **Bootstrap Team**: Pelo design system responsivo
- **Font Awesome**: Pelos ícones incríveis
- **Python Community**: Pela linguagem poderosa

## 📞 Suporte

- **Issues**: [GitHub Issues](link-para-issues)
- **Email**: [seu-email@exemplo.com]
- **Documentação**: [link-para-docs]

---

**Desenvolvido com ❤️ usando Flask e Python**

*Última atualização: Agosto 2025*
