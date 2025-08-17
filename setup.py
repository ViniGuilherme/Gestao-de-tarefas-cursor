#!/usr/bin/env python3
"""
Script de setup para o Ecorobust Flask App
Automatiza a instalação e configuração inicial do projeto
"""

import os
import sys
import subprocess
import shutil
from pathlib import Path

def print_banner():
    """Exibe o banner da aplicação"""
    print("""
🌱 Ecorobust Flask App - Setup
================================

Configurando seu ambiente de desenvolvimento...
    """)

def check_python_version():
    """Verifica se a versão do Python é compatível"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 ou superior é necessário!")
        print(f"   Versão atual: {sys.version}")
        sys.exit(1)
    
    print(f"✅ Python {sys.version_info.major}.{sys.version_info.minor} detectado")

def create_directories():
    """Cria diretórios necessários"""
    directories = [
        'logs',
        'uploads',
        'instance'
    ]
    
    for directory in directories:
        Path(directory).mkdir(exist_ok=True)
        print(f"📁 Diretório criado: {directory}")

def setup_virtual_environment():
    """Configura o ambiente virtual"""
    venv_path = Path('venv')
    
    if not venv_path.exists():
        print("🔧 Criando ambiente virtual...")
        try:
            subprocess.run([sys.executable, '-m', 'venv', 'venv'], check=True)
            print("✅ Ambiente virtual criado com sucesso")
        except subprocess.CalledProcessError:
            print("❌ Erro ao criar ambiente virtual")
            sys.exit(1)
    else:
        print("✅ Ambiente virtual já existe")

def install_dependencies():
    """Instala as dependências do projeto"""
    print("📦 Instalando dependências...")
    
    # Determina o comando pip correto
    if os.name == 'nt':  # Windows
        pip_cmd = 'venv\\Scripts\\pip'
    else:  # Linux/Mac
        pip_cmd = 'venv/bin/pip'
    
    try:
        subprocess.run([pip_cmd, 'install', '-r', 'requirements.txt'], check=True)
        print("✅ Dependências instaladas com sucesso")
    except subprocess.CalledProcessError:
        print("❌ Erro ao instalar dependências")
        print("💡 Tente executar manualmente:")
        print(f"   {pip_cmd} install -r requirements.txt")
        sys.exit(1)

def create_env_file():
    """Cria arquivo .env baseado no exemplo"""
    env_file = Path('.env')
    env_example = Path('env.example')
    
    if not env_file.exists() and env_example.exists():
        print("🔧 Criando arquivo .env...")
        shutil.copy(env_example, env_file)
        print("✅ Arquivo .env criado")
        print("💡 Edite o arquivo .env com suas configurações")
    elif env_file.exists():
        print("✅ Arquivo .env já existe")
    else:
        print("⚠️  Arquivo env.example não encontrado")

def run_tests():
    """Executa testes básicos"""
    print("🧪 Executando testes básicos...")
    
    try:
        # Testa se a aplicação pode ser importada
        import app
        print("✅ Importação da aplicação bem-sucedida")
        
        # Testa se as configurações estão funcionando
        from config import get_config
        config = get_config()
        print(f"✅ Configurações carregadas: {config.__name__}")
        
    except ImportError as e:
        print(f"❌ Erro de importação: {e}")
        return False
    
    return True

def print_next_steps():
    """Exibe os próximos passos para o usuário"""
    print("""
🎉 Setup concluído com sucesso!

📋 Próximos passos:

1. Ative o ambiente virtual:
   Windows: venv\\Scripts\\activate
   Linux/Mac: source venv/bin/activate

2. Execute a aplicação:
   python app.py
   ou
   python run.py

3. Acesse no navegador:
   http://localhost:5000

4. Para desenvolvimento:
   - Edite o arquivo .env com suas configurações
   - Modifique os templates em templates/
   - Adicione estilos em static/css/
   - Implemente funcionalidades em static/js/

📚 Recursos úteis:
   - README.md: Documentação completa
   - config.py: Configurações da aplicação
   - run.py: Script de inicialização avançado

🚀 Boa sorte com seu projeto Ecorobust!
    """)

def main():
    """Função principal do setup"""
    print_banner()
    
    try:
        check_python_version()
        create_directories()
        setup_virtual_environment()
        install_dependencies()
        create_env_file()
        
        if run_tests():
            print_next_steps()
        else:
            print("⚠️  Setup concluído com avisos")
            print("💡 Verifique os erros acima antes de continuar")
    
    except KeyboardInterrupt:
        print("\n\n👋 Setup interrompido pelo usuário")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Erro inesperado durante o setup: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
