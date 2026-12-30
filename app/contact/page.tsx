
import SimpleHeader from "../components/header/simpleHeader";
import FooterFull from "../components/footer/footer";
import ContactForm from "./contactForm";

// página de contato 
export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="border-b border-neutral-200">
        <SimpleHeader />
      </div>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold text-neutral-900">
            Fale conosco
          </h1>
          <p className="mt-2 text-neutral-600">
            Tem alguma dúvida sobre reservas, hospedagem ou encontrou algum
            problema? Envie uma mensagem abaixo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.4fr] items-start">
          {/* Informações de contato */}
          <div className="flex flex-col gap-4 rounded-3xl border border-neutral-200 p-6">
            <div>
              <h2 className="text-lg font-semibold text-neutral-900">
                Canais de atendimento
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Respondemos em até 24 horas úteis.
              </p>
            </div>

            <hr className="border-neutral-200" />

            <div className="flex flex-col gap-4 text-sm">
              <div>
                <p className="font-semibold text-neutral-900">WhatsApp</p>
                <a
                  href="https://wa.me/5554999123680"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-700 font-medium hover:underline"
                >
                  +55 (54) 99912-3680
                </a>
              </div>

              <div>
                <p className="font-semibold text-neutral-900">Horário</p>
                <p className="text-neutral-600">
                  Segunda a sexta, das 9h às 18h
                </p>
              </div>

              <div>
                <p className="font-semibold text-neutral-900">Localização</p>
                <p className="text-neutral-600">Brasil</p>
              </div>

              <a
                href="https://wa.me/5554999123680"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block w-full rounded-lg bg-green-600 px-4 py-2.5 text-center font-semibold text-white transition-colors hover:bg-green-700"
              >
                Chamar no WhatsApp
              </a>
            </div>
          </div>

          {/* Formulário */}
          <ContactForm />
        </div>
      </main>

      <FooterFull />
    </div>
  );
}
