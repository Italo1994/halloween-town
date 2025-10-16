// /app/page.tsx
import ProductsClient from "@/ProductsClient/ProductsClients";

export default function Page() {
  return (
    <main className="bg-[#2e0549] min-h-screen">
      <h1>Página de teste</h1>
      <div className="w-full">
        <ProductsClient />
      </div>
    </main>
  );
}
