from flask import Flask, render_template, request, jsonify
import os
from config import get_config

app = Flask(__name__)
app.config.from_object(get_config())
get_config().init_app(app)

@app.route('/')
def index():
    """Página inicial da aplicação"""
    return render_template('index.html', title='Ecorobust Flask App')

@app.route('/sobre')
def sobre():
    """Página sobre"""
    return render_template('sobre.html', title='Sobre')

@app.route('/api/status')
def api_status():
    """Endpoint da API para verificar status"""
    return jsonify({
        'status': 'online',
        'message': 'Aplicação Flask funcionando!',
        'version': '1.0.0'
    })

@app.route('/contato', methods=['GET', 'POST'])
def contato():
    """Página de contato com formulário"""
    if request.method == 'POST':
        nome = request.form.get('nome', '')
        email = request.form.get('email', '')
        mensagem = request.form.get('mensagem', '')
        
        # Aqui você pode adicionar lógica para processar o formulário
        # Por exemplo, salvar no banco de dados ou enviar email
        
        return render_template('contato.html', 
                             title='Contato', 
                             sucesso=True, 
                             nome=nome)
    
    return render_template('contato.html', title='Contato', sucesso=False)

if __name__ == '__main__':
    app.run(
        debug=app.config['DEBUG'],
        host=app.config['HOST'],
        port=app.config['PORT']
    )
