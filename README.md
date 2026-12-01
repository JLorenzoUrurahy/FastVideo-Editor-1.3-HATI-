# FastVideo Editor 1.3 (HATI)

Material de edição da série **"Perfis de pessoas que encontro na minha academia de Jiu-Jitsu (Alliance Barra)"**, de João Ururahy (@joaoururahy).

## O que tem aqui

```
estilos/laranja-rosa/         estilo visual da série (cores, fonte Inter, legenda)
episodios/ep01-o-casal/
  entrega/                    vídeo final, capa, legenda do post, legenda .srt
  narracao/                   as 3 narrações (mp3) e o tempo de cada palavra (json)
  montagem/                   scripts e animações que montam o episódio
  material/                   vídeo original e foto da capa
```

## Como o Episódio 1 foi montado

1. `montagem/inp.py` apaga a legenda antiga que vinha gravada na imagem do vídeo original.
2. `montagem/build.py` monta o vídeo-base: vinheta, cortes de pausa e as 3 pausas congeladas em preto e branco com zoom, já com a voz do narrador encaixada.
3. `montagem/words.py` gera a transcrição palavra por palavra (fala do casal + narrador) no tempo do vídeo-base.
4. `montagem/plano.py` escreve o plano de cenas; `montagem/cenas.js` tem as animações (vinheta, cards das pausas, frases grandes, conversa simulada, card de seguir).
5. `montagem/capa.html` é o desenho da capa.

## O que não está aqui

O motor de render (a "Máquina de Reels") é um produto de terceiros com licença pessoal e não é distribuído neste repositório. Os scripts e o estilo desta pasta dependem dele instalado para renderizar: o estilo vai em `estilos/laranja-rosa/` dentro da instalação e `cenas.js` vai na pasta `.trabalho/` do projeto.

A narração foi gerada no ElevenLabs; a chave da conta não fica no repositório.

Os caminhos dentro dos scripts apontam para o ambiente onde o episódio foi montado e precisam ser ajustados para rodar em outra máquina.
