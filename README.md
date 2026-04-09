# Samsung Device Health Dashboard

Este projeto é um painel de monitoramento de saúde de dispositivos em tempo real, desenvolvido como um estudo de caso focado em **Pesquisa e Desenvolvimento (P&D)** para o ecossistema Samsung. A aplicação simula a telemetria de hardware (CPU, Memória, Bateria) de diversos aparelhos, desde smartphones Galaxy até wearables e Smart TVs.

---

## Objetivo do Projeto

O foco principal foi criar uma interface de alta fidelidade que atenda aos requisitos de **precisão técnica** e **usabilidade corporativa** exigidos em centros de inovação como o Samsung Research Brazil (SRBR). 

O projeto demonstra a capacidade de transformar requisitos técnicos em uma ferramenta visual funcional, focada no apoio à melhoria da qualidade de softwares e dispositivos.

## Tecnologias e Decisões Técnicas

* **HTML5 & CSS3:** Estrutura semântica e estilização moderna com foco em *Dark Mode* e responsividade.
* **JavaScript (ES6+):** Lógica de filtragem dinâmica, busca em tempo real e manipulação do DOM de forma performática.
* **Tipografia Estratégica:** Uso das fontes **Inter** para legibilidade de UI e **JetBrains Mono** para precisão de dados técnicos e numéricos, simulando padrões reais de engenharia de software.
* **Arquitetura de Dados:** Implementação de lógica para garantir que a telemetria apresente casas decimais (ex: 23.4%), refletindo a oscilação real de hardware em operação.

## Funcionalidades Principais

* **Monitoramento em Tempo Real:** Relógio sincronizado e badges de status "LIVE" para acompanhamento imediato.
* **Filtragem Avançada:** Filtros por estado (Online, Offline, Manutenção) e busca dinâmica por nome ou modelo do dispositivo.
* **Simulação de Telemetria:** Função de atualização que simula latência de rede assíncrona e gera novos dados de CPU, memória e bateria.
* **Garantia de Qualidade (QA):** Tratamento de estados vazios (*Empty States*) e indicadores visuais de saúde com cores semafóricas para facilitar a identificação de falhas.

## Como Executar

1.  Clone este repositório: 
    ```bash
    git clone [https://github.com/vixnzin/samsung-device-dashboard.git](https://github.com/vixnzin/samsung-device-dashboard.git)
    ```
2.  Abra o arquivo `index.html` em seu navegador.

---
Desenvolvido por **Vicenzo Cirilo** 
