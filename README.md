<div align="center">

# 🐛 Traça · tamagotchi de leitura

**O bichinho que come as páginas que você lê. Mora no país onde a história se passa, devora um livro de cada vez e conversa com você por voz.**

![App](https://img.shields.io/badge/app-v36-e85a3c)
![PWA](https://img.shields.io/badge/PWA-iPhone%20%C2%B7%20Mac%20%C2%B7%20iPad-5A0FC8?logo=pwa&logoColor=white)
![Sem dados](https://img.shields.io/badge/reposit%C3%B3rio-sem%20dados%20nem%20chaves-22c55e)
![Gemini](https://img.shields.io/badge/voz-Gemini%20TTS-8E75B2?logo=googlegemini&logoColor=white)
![Parte de](https://img.shields.io/badge/parte%20do-Roteiro%20de%20Leitura-7c3aed)

**[▶️ Abrir o app](https://rodrigo-fontes.github.io/traca-app/)** (com dados de exemplo até você ligar a sua planilha)

[✨ O que ela faz](#o-que-faz) ·
[📸 Tour](#tour) ·
[🎙️ Conversar](#conversar) ·
[📲 Instalar](#instalar) ·
[🧭 Como funciona](#como-funciona) ·
[🔐 Privacidade](#privacidade) ·
[🩺 Problemas](#problemas)

</div>

---

<a id="o-que-faz"></a>

## ✨ O que ela faz

A Traça é a parte de brincar do bot [**Roteiro de Leitura**](https://github.com/rodrigo-fontes/roteiro-de-leitura-bot) (repositório privado). Ela vive numa tela de pontos e reage à sua leitura de verdade, registrada no Telegram.

| | Recurso | Como funciona |
|---|---|---|
| 📖 | **Come o que você lê** | cada página registrada no bot vira comida; sem leitura, ela fica com fome, adoece e até hiberna |
| 🦋 | **Metamorfose** | Ovo até a primeira leitura; depois Larvinha, Lagarta leitora, Casulo, Mariposa e Mariposa sábia (uma fase a cada 20% do roteiro) e, no fim, a **Mariposa-atlas**, com asas de mapa. A cada 4% ela ganha **uma listra** no corpo |
| 🗺️ | **Mora onde a história se passa** | o cenário da tela muda com o país do livro atual; cada país novo ganha um carimbo no passaporte |
| 🍽 | **Cada livro é um prato** | o prato do dia é o livro atual; cada dia de leitura é uma refeição; terminar é **prato limpo** |
| 🎙️ | **Conversa por voz** | segure **MIC**, pergunte qualquer coisa, e ela responde com a voz dela (que muda com a fase), com filtro de rádio |
| 🧠 | **Lembra de você** | as últimas conversas e o que você contou ("vou ler no ônibus") |
| 📊 | **Card, Mapa e Painel** | medidores, jornada, páginas por dia, meta, seções e recordes |

---

<a id="tour"></a>

## 📸 Tour

Os números nos prints correspondem às legendas logo abaixo de cada um (as imagens usam os dados de exemplo).

<table>
<tr>
<td width="33%" valign="top">

**🐛 O console**

<img src="img/celular-traca.png" alt="O console da Traça com marcações numeradas" width="100%">

**1** Tela de pontos 44×32, com os ícones em cima e embaixo<br>
**2** LED: vermelho ligado, amarelo piscando enquanto ela pensa<br>
**3** Direcional: os lados andam pelos ícones; cima e baixo trocam de fileira (numa tela aberta, passam as páginas)<br>
**4** Chave de som (mudo ou som)<br>
**5** **A** abre e **B** volta<br>
**6** MIC: segure para conversar<br>
**7** RESET: volta para a tela inicial da Traça e recarrega os dados<br>
**8** Abas: Traça, Card, Mapa e Painel

Toque na tela para fazer carinho. No teclado: setas, Enter (A) e Esc (B). E o aparelho guarda um segredo nos botões: dizem que dá para ver o cartucho dela. 🕹️

</td>
<td width="33%" valign="top">

**🪪 Card**

<img src="img/celular-card.png" alt="Card com marcações numeradas" width="100%">

**1** Retrato, país onde ela mora, fase, listras e humor<br>
**2** Barra do roteiro, com as listras da fase<br>
**3** Os quatro medidores: fome, energia, humor e sabedoria<br>
**4** Prato do dia: quanto falta, em que refeição, pratos limpos e previsão

</td>
<td width="33%" valign="top">

**🗺️ Mapa**

<img src="img/celular-mapa.png" alt="Passaporte com marcações numeradas" width="100%">

**1** Mapa-múndi: países visitados, os que estão no roteiro e onde ela mora<br>
**2** Passaporte: um carimbo por país, com os livros lidos de cada um<br>
**3** Continentes

</td>
</tr>
<tr>
<td width="33%" valign="top">

**📊 Painel**

<img src="img/celular-painel.png" alt="Painel com marcações numeradas" width="100%">

**1** Páginas por dia nos últimos 30 dias, com a média<br>
**2** Meta: data-alvo, páginas necessárias × seu ritmo e o selo adiantado/atrasado<br>
**3** Seções do roteiro, com progresso e previsão (mais abaixo: recordes)

</td>
<td width="33%" valign="top">

**💭 Pensando**

<img src="img/celular-pensando.png" alt="A Traça pensando, com marcações numeradas" width="100%">

**1** A etapa: enviando, ouvindo e pensando, com a barrinha<br>
**2** O LED pisca amarelo<br>
**3** MIC: segure para falar de novo

E "…" em cima da cabeça dela.

</td>
<td width="33%" valign="top">

**💬 Falando**

<img src="img/celular-falando.png" alt="A Traça respondendo, com marcações numeradas" width="100%">

**1** Balão de HQ: a legenda acompanha a voz, palavra por palavra, e a boca mexe com o volume<br>
**2** MIC de novo para responder

</td>
</tr>
</table>

**💻 No Mac e no iPad**, o console fica fixo à esquerda e as abas em cima:

<img src="img/mac.png" alt="A Traça no Mac, com marcações numeradas" width="100%">

**1** O console, sempre à vista · **2** Abas · **3** A aba aberta (aqui, o Card)

---

<a id="conversar"></a>

## 🎙️ Conversar com ela

1. **Segure MIC.** Toca um bip e o painel mostra *"abrindo…"*. Quando aparecer **"Fale agora"**, fale.
2. **Solte para enviar** (ou arraste para o lado para cancelar). Um toque rápido também vale: toque de novo para enviar.
3. Ela **ouve e pensa** (reticências na tela) e **grava a resposta**. A voz toca sozinha e a legenda aparece junto, sem estragar a surpresa.

Os dois tocadores embaixo do console guardam **o último áudio que você mandou** e **a última resposta dela**. A fala dela só aparece escrita depois que você ouvir.

> [!TIP]
> No Telegram também dá: mande um áudio começando com *"Traça, …"*. Áudio sem fala (só silêncio ou barulho) é cancelado: ela diz que não ouviu, em vez de inventar uma resposta.

| Fase | Voz |
|---|---|
| 🥚 Ovo | bebê, que mal sabe falar |
| 🐛 Larvinha | criança |
| 🐛 Lagarta leitora | adolescente |
| 🫘 Casulo | jovem adulta |
| 🦋 Mariposa | adulta |
| 🦋 Mariposa sábia | adulta madura, serena |
| 🗺️ Mariposa-atlas | idosa, contadora de histórias |

---

<a id="instalar"></a>

## 📲 Instalar

1. No Telegram, mande **`/traca link`** para o bot e toque em **Abrir a Traça**. O app abre já ligado à sua planilha.
2. **iPhone:** no Safari, **Compartilhar › Adicionar à Tela de Início**.
3. **Mac:** no Safari, **Arquivo › Adicionar ao Dock**. No Chrome, o ícone de instalar na barra de endereço.
4. Na primeira abertura, ela pede o microfone **uma vez**.

Quando sair uma versão nova do app, aparece no topo **"✨ Versão nova do app · toque para atualizar"**.

---

<a id="como-funciona"></a>

## 🧭 Como funciona

```mermaid
flowchart LR
    V["📱 Você"] -->|registra leitura| T["🤖 Bot no Telegram"]
    T --> S["📊 Planilha"]
    App["🐛 App da Traça<br/>(este repositório)"] -->|"estado (GET, chave própria)"| A["⚙️ Apps Script"]
    A <--> S
    App -->|"áudio (POST)"| A
    A <-->|ouve e responde| G["✨ Gemini"]
    A <-->|voz da fase| TTS["🔊 Gemini TTS"]
    A -->|texto, depois a voz| App
```

- **Sem servidor próprio:** o app é estático (GitHub Pages) e conversa com a mesma implantação do Apps Script que atende o bot, por uma API com chave separada (`TRACA_SEGREDO`).
- **Rápido:** o estado dela fica guardado por 10 minutos no servidor; quando você aperta MIC, o app já acorda o servidor. A resposta vem em duas partes: o texto (na hora) e a voz (logo depois). Seu áudio sobe em qualidade de telefone, sem o silêncio do começo e do fim.
- **Funciona sem internet** com os últimos dados que abriu (service worker), e guarda as falas no aparelho para tocar na hora.
- **O servidor se atualiza sozinho:** toda versão nova do bot (e da API que este app usa) passa pelo bot de testes e se instala de madrugada no Apps Script; se o teste falhar, ele volta sozinho para a versão anterior. O app avisa no topo quando ele próprio tem versão nova.

---

<a id="privacidade"></a>

## 🔐 Privacidade

- 🙈 **Este repositório não tem dados nem chaves.** Ele é gerado a partir do código do bot por `ferramentas/publicar_app.py`, que troca os dados reais pelos de exemplo e confere que nada pessoal vaza. As imagens acima são dos dados de exemplo.
- 🔑 **O endereço da sua planilha** (com a chave) fica guardado **só no seu aparelho**. Para trocar a chave: `/traca nova chave` no Telegram.
- 🧾 **O diagnóstico** (Ajustes › Copiar diagnóstico) traz só tempos, estados do som e erros, nunca o endereço nem a chave.

---

<a id="problemas"></a>

## 🩺 Solução de problemas

<details>
<summary>🔇 <b>Não toca a voz dela</b></summary>

Confira a chave **SOM** em ON e a chave lateral do iPhone fora do silencioso. Se o iPhone não deixar tocar sozinho, aparece *"Chegou! Toque ▶ para ouvir"*: toque no ▶ do "Último recebido".
</details>

<details>
<summary>🎙️ <b>Não grava</b></summary>

Libere o microfone em **Ajustes › Apps › Safari › Microfone** (no app instalado, em Ajustes do iPhone) e abra o app de novo.
</details>

<details>
<summary>🙉 <b>"Não ouvi nada"</b></summary>

O áudio só tinha silêncio ou barulho. Espere o **"Fale agora"** e fale perto do celular.
</details>

<details>
<summary>⚪ <b>Tela branca ao abrir pelo ícone</b></summary>

Apague o ícone, abra de novo pelo `/traca link` e adicione outra vez à tela de início.
</details>

<details>
<summary>🐞 <b>Qualquer outra coisa</b></summary>

**Ajustes › Copiar diagnóstico** e mande o texto para quem cuida do código.
</details>

---

<div align="center">

Feito com 📚 e muitas páginas · tipografia **Kalam** (licença OFL, em `LICENSE-kalam.txt`)

</div>
