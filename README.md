# secureAR

![Status](https://img.shields.io/badge/status-prot%C3%B3tipo%20conceitual-00c853)
![HTML](https://img.shields.io/badge/HTML-5-orange)
![CSS](https://img.shields.io/badge/CSS-3-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Grand Prix SENAI](https://img.shields.io/badge/Grand%20Prix%20SENAI-2026-00e676)

## Sobre o projeto

O **secureAR** é uma solução conceitual desenvolvida para o **Grand Prix SENAI de Inovação 2026**, no **desafio de Cibersegurança**.

A proposta apresenta um **aplicativo APK de segurança para smart glasses industriais**, funcionando como uma camada de proteção entre o operador em campo e as informações fornecidas por sistemas de inteligência artificial em ambientes industriais.

O objetivo é garantir que apenas usuários autenticados e autorizados tenham acesso aos dados exibidos no dispositivo, aumentando a segurança operacional e reduzindo o risco de exposição indevida de informações críticas.

---

## Problema

Em ambientes industriais, operadores podem utilizar óculos inteligentes para visualizar dados de máquinas, diagnósticos, alertas e recomendações baseadas em IA.

Sem uma camada de segurança adequada, esse fluxo pode expor:

- informações sensíveis do equipamento
- dados estratégicos da operação
- acessos indevidos por usuários não autorizados
- respostas de IA fora do contexto de permissão do operador

---

## Solução

O **secureAR** atua como uma camada de segurança entre o smart glass, o operador, o backend e a IA.

Antes que qualquer informação seja exibida, o sistema executa etapas como:

- reconhecimento do equipamento
- autenticação do usuário
- validação de permissões
- geração de token temporário de acesso
- anonimização de identidade antes do envio à IA
- exibição segura apenas dos dados autorizados

---

## Fluxo da solução

1. O operador aponta o smart glass para o equipamento industrial  
2. O sistema reconhece o ativo e o contexto operacional  
3. O secureAR autentica o usuário  
4. O backend valida permissões de acesso  
5. Um token temporário é gerado para a sessão  
6. Dados sensíveis são protegidos ou anonimiza dos antes do envio à IA  
7. Apenas a resposta autorizada é exibida no óculos  

---

## Exemplo de uso

**Equipamento:** Perfuratriz  
**Dados exibidos:** Fluido 56%, desgaste 48%  
**Opções liberadas:** Diagnóstico, previsão de troca e tempo de vida útil

---

## Diferenciais

- Controle de acesso por nível
- Autenticação em tempo real
- Integração com IA industrial
- Segurança em campo com edge computing
- Tokenização de sessão
- Anonimização antes da IA

---

## Estrutura do projeto

```bash
secureAR/
│
├── index.html
├── style.css
├── script.js
└── README.md
