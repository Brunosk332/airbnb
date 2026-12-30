import User from "./users";
import Header from "@/app/components/header/header";
// Página principal, pega o id da página
export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // id da página
  const { id } = await params;
  // JSX 
  return(
    <div>
    <header className="bg-neutral-100 border-2 border-neutral-200 shadow-sm">
    <Header />
  </header>
   <User id={id} />;
   </div>
)
}