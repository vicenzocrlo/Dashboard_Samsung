# Painel de saúde de dispositivos

Painel web que simula o monitoramento de dispositivos (smartphones, wearables e TVs), com filtros, busca e atualização de telemetria. Fiz como estudo de caso para um processo seletivo; os dados são simulados.

**Demo:** https://samsungdevicehealthdashboard.vercel.app/

## O que ele faz

- Lista os dispositivos em cards com CPU, memória, bateria e status
- Filtra por status (Online, Offline, Manutenção) e busca por nome ou modelo
- Atualiza a telemetria simulando a latência de uma chamada de rede
- Mostra contadores gerais, relógio em tempo real e uma mensagem quando o filtro não encontra nada

## Decisões técnicas

- **HTML, CSS e JavaScript puro, sem framework:** a página é pequena e não precisava de etapa de build.
- **Interface gerada a partir dos dados:** os cards saem de uma função (`createCardHTML`) e são redesenhados a cada filtro ou busca (`render`).
- **Cores por faixa de valor** (verde, amarelo e vermelho) para destacar problemas sem precisar ler os números.

## Como rodar

```bash
git clone https://github.com/vicenzocrlo/Dashboard_Samsung.git
cd Dashboard_Samsung
```

Depois, abra o `index.html` no navegador.

## Limitações

- Os dados são gerados no próprio JavaScript; não há back-end
- Não há testes automatizados

## Próximos passos

- Servir os dados por uma API e consumir com `fetch`
- Guardar o histórico de cada dispositivo para mostrar a evolução ao longo do tempo

---

Desenvolvido por [Vicenzo Cirilo](https://www.linkedin.com/in/vicenzo-cirilo/)
