import Image from "next/image";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "Marino Costa",
  url: "https://marino-costa-shows.vercel.app",
  description:
    "Marino Costa, show sertanejo ao vivo em bares, festas e eventos. A música chega onde você está.",
  genre: "Sertanejo",
  image: "https://marino-costa-shows.vercel.app/images/og-marino-costa.jpg",
};

function Tira({ src, alt, legenda }) {
  return (
    <figure className="tira">
      <Image src={src} alt={alt} width={1600} height={533} sizes="(max-width: 1100px) 100vw, 1100px" />
      <figcaption>{legenda}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>

      <header className="topo">
        <a className="marca" href="#inicio" aria-label="Marino Costa Shows — início">
          <span aria-hidden="true">♪</span> Marino Costa <em>Shows</em>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#quem-e">Quem é</a>
          <a href="#contratar">Contratar</a>
          <a href="#producao">A produção</a>
          <a href="#agenda">Agenda</a>
          <a href="#contato" className="nav-cta">Chamar para show</a>
        </nav>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="titulo">
          <div className="luzes" aria-hidden="true">
            <span /><span /><span />
          </div>
          <div className="notas" aria-hidden="true">
            <span>♪</span><span>♫</span><span>♬</span><span>♪</span><span>♩</span><span>♫</span>
          </div>
          <p className="selo">Show sertanejo ao vivo · Bares, festas e eventos</p>
          <h1 id="titulo">
            MARINO
            <span>COSTA</span>
          </h1>
          <p className="frase">A música chega onde você está.</p>
          <p className="hero-texto">
            Quem chama, ele vai: Marino Costa canta sertanejo ao vivo em bares,
            festas e lugares feitos para música ao vivo — do quintal de casa ao
            palco do seu evento, com a alegria de quem faz da música um encontro
            de família.
          </p>
          <div className="acoes">
            <a className="botao principal" href="#contratar">Contratar show</a>
            <a className="botao fantasma" href="#quem-e">Conhecer o Marino</a>
          </div>
        </section>

        <section className="secao" id="quem-e" aria-labelledby="quem-e-titulo">
          <p className="rotulo">Capítulo 1</p>
          <h2 id="quem-e-titulo">Quem é Marino Costa</h2>
          <Tira
            src="/images/tira-quem-e-marino.webp"
            alt="Quadrinhos em três quadros: David diz “Este é meu tio Marino!”, Avix diz “Músico freelance para shows!” e Marino, de barba e camisa vermelha com microfone, diz “A música chega onde você está!”"
            legenda="David apresenta: “Este é meu tio Marino!” · Avix completa: “Músico freelance para shows!” · Marino promete: “A música chega onde você está!”"
          />
          <div className="duas-colunas">
            <div>
              <p>
                Marino Costa é músico sertanejo e trabalha como freelance: canta
                ao vivo em bares e lugares feitos para música ao vivo, e já fez
                show ao vivo até no quintal da casa do sobrinho David. Este site
                nasceu como um presente de família — feito pelo sobrinho, David
                Xavier, com a XD Plans — para a música dele chegar ainda mais longe.
              </p>
              <p className="em-breve">
                <strong>Em breve nesta página:</strong> a trajetória do Marino nas
                palavras dele, o repertório sertanejo completo dele.
                Nada aqui é inventado: cada detalhe entra quando ele confirmar.
              </p>
            </div>
            <figure className="foto-real">
              <Image
                src="/images/foto-marino-familia.jpg"
                alt="Foto real de Natal: David Xavier no centro, Marino Costa à direita de barba e camisa vermelha, e a produção à esquerda de óculos e camiseta branca"
                width={1080}
                height={1350}
                sizes="(max-width: 800px) 100vw, 480px"
              />
              <figcaption>
                Natal em família: David, tio Marino Costa e a “produção” — a foto
                que deu origem a este presente.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="secao destaque" id="contratar" aria-labelledby="contratar-titulo">
          <p className="rotulo">Capítulo 2</p>
          <h2 id="contratar-titulo">Como contratar um show</h2>
          <Tira
            src="/images/tira-como-contratar.webp"
            alt="Quadrinhos em três quadros: Avix pergunta “Quer música ao vivo no seu evento?”, David diz “Chama, combina a data e o local!” e Marino cantando diz “E a festa ganha vida!”"
            legenda="Avix pergunta: “Quer música ao vivo no seu evento?” · David ensina: “Chama, combina a data e o local!” · Marino conclui: “E a festa ganha vida!”"
          />
          <ol className="passos">
            <li>
              <strong>1 · Chama</strong>
              <span>Entre em contato pelo canal oficial de contratação (em breve aqui no site).</span>
            </li>
            <li>
              <strong>2 · Combina</strong>
              <span>Data, local e o formato do show combinados direto com o Marino.</span>
            </li>
            <li>
              <strong>3 · A festa ganha vida</strong>
              <span>Música ao vivo no seu evento, do jeito que a ocasião pede.</span>
            </li>
          </ol>
          <p className="em-breve">
            <strong>Em breve:</strong> cidades e região atendidas,
            formatos de show e repertório — confirmados pelo próprio Marino.
          </p>
        </section>

        <section className="secao" id="producao" aria-labelledby="producao-titulo">
          <p className="rotulo">Capítulo 3</p>
          <h2 id="producao-titulo">A produção</h2>
          <Tira
            src="/images/tira-a-producao.webp"
            alt="Quadrinhos de Natal em três quadros: David aponta e diz “E este aqui é... a produção!”, o homem de óculos com fones diz “Produção musical presente!” e Marino abraçando os dois diz “Família, música e gratidão!”"
            legenda="A brincadeira do Natal virou capítulo: “E este aqui é... a produção!” · “Produção musical presente!” · “Família, música e gratidão!”"
          />
          <p className="texto-centro">
            No Natal de 2026, David apresentou a foto da família com uma
            brincadeira que virou lema: ao lado do tio Marino, estava “a
            produção musical”. Por trás de todo show existe gente que apoia,
            organiza e torce — e aqui essa produção tem nome, rosto e lugar de
            honra: a família.
          </p>
        </section>

        <section className="secao destaque" id="agenda" aria-labelledby="agenda-titulo">
          <p className="rotulo">Capítulo 4</p>
          <h2 id="agenda-titulo">Agenda, vídeos e fotos</h2>
          <div className="cartoes">
            <article>
              <span aria-hidden="true">🗓️</span>
              <h3>Agenda de shows</h3>
              <p>Em breve: as próximas datas do Marino, atualizadas aqui no site.</p>
            </article>
            <article>
              <span aria-hidden="true">🎬</span>
              <h3>Vídeos ao vivo</h3>
              <p>Em breve: registros reais dos shows, direto das fontes oficiais dele.</p>
            </article>
            <article>
              <span aria-hidden="true">📸</span>
              <h3>Galeria</h3>
              <p>Em breve: fotos de palco e de bastidores, com material do próprio Marino.</p>
            </article>
          </div>
        </section>

        <section className="secao contato" id="contato" aria-labelledby="contato-titulo">
          <p className="rotulo">Capítulo final — por enquanto</p>
          <h2 id="contato-titulo">Chama o Marino para o seu show</h2>
          <p className="texto-centro">
            O canal oficial de contratação — WhatsApp e redes sociais do Marino —
            entra aqui assim que ele confirmar os dados para publicação. Até lá,
            este espaço fica guardado com carinho, sem nenhum número inventado.
          </p>
          <p className="assinatura">♪ Marino Costa — a música chega onde você está ♪</p>
        </section>
      </main>

      <footer>
        <p>
          Feito com carinho por <strong>David Xavier</strong> —{" "}
          <a href="https://xdplans.com.br" target="_blank" rel="noopener noreferrer">
            XD Plans
          </a>
          , para o tio Marino Costa.
        </p>
        <p className="versao">
          Marino Costa Shows · versão 1.0 · Next.js com foco em SEO · créditos XD Plans
        </p>
      </footer>
    </>
  );
}
