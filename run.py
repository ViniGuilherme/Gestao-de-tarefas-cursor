#!/usr/bin/env python3
"""
Script de inicialização para o Ecorobust Flask App
Permite executar a aplicação com diferentes configurações
"""

import os
import sys
from app import app

def main():
    """Função principal para executar a aplicação"""
    
    # Configurações padrão
    host = '0.0.0.0'
    port = 5000
    debug = True
    
    # Verifica argumentos da linha de comando
    if len(sys.argv) > 1:
        if sys.argv[1] == '--production':
            debug = False
            host = '127.0.0.1'
            port = 8000
        elif sys.argv[1] == '--help':
            print("""
Ecorobust Flask App - Script de Inicialização

Uso:
    python run.py                    # Modo desenvolvimento (padrão)
    python run.py --production      # Modo produção
    python run.py --help            # Mostra esta ajuda

Modos disponíveis:
    --development (padrão): http://0.0.0.0:5000 (debug ativado)
    --production:         http://127.0.0.1:8000 (debug desativado)
            """)
            return
    
    # Configura variáveis de ambiente
    os.environ['FLASK_ENV'] = 'development' if debug else 'production'
    os.environ['FLASK_DEBUG'] = str(debug)
    
    print(f"""
🌱 Ecorobust Flask App iniciando...
    
📍 URL: http://{host}:{port}
🔧 Modo: {'Desenvolvimento' if debug else 'Produção'}
🐛 Debug: {'Ativado' if debug else 'Desativado'}
    
Pressione Ctrl+C para parar a aplicação
    """)
    
    try:
        # Executa a aplicação
        app.run(
            host=host,
            port=port,
            debug=debug,
            use_reloader=debug
        )
    except KeyboardInterrupt:
        print("\n\n👋 Aplicação encerrada pelo usuário")
    except Exception as e:
        print(f"\n❌ Erro ao iniciar a aplicação: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
