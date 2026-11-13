import Confetti from "./confetti";

// Página regenerada em segundo plano (ISR) no máximo a cada 60 segundos:
// os visitantes recebem HTML já pronto em vez de esperar a API do TabNews.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { next: { revalidate }, signal: AbortSignal.timeout(5000) },
    );

    if (!response.ok) {
      throw new Error(`A API do TabNews respondeu ${response.status}`);
    }

    const total = parseInt(response.headers.get("x-pagination-total-rows"), 10);

    if (Number.isNaN(total)) {
      throw new Error("A API do TabNews não informou o total de conteúdos");
    }

    return total;
  } catch (error) {
    console.error("Falha ao buscar o total de conteúdos:", error);
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos nesse exato momento reconstruindo o TabNews, um lugar para quem
        trabalha com tecnologia e precisa consumir conteúdos com valor concreto
      </p>
      {totalContents === null ? (
        <p className="total">
          Não foi possível carregar o total de conteúdos agora.
        </p>
      ) : (
        <p className="total">
          <strong>{totalContents.toLocaleString("pt-BR")}</strong> conteúdos
          publicados no TabNews
        </p>
      )}
      <a href={TABNEWS_URL}>Acesse o site oficial do TabNews</a>
    </main>
  );
}
