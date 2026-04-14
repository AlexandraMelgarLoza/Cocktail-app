import Image from "next/image";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const res = await fetch(
    `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${slug}`
  );
  const data = await res.json();
  const drink = data?.drinks?.[0];

  if (!drink) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-black">
        No se encontró la bebida 😢
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-black flex items-center justify-center p-6">
      
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6 max-w-md text-center text-white">
        
        <h1 className="text-3xl font-bold mb-4">
          {drink.strDrink}
        </h1>

        <Image
          src={drink.strDrinkThumb}
          alt={drink.strDrink}
          width={300}
          height={300}
          className="rounded-xl mx-auto mb-4"
        />

        <p className="text-sm leading-relaxed">
          {drink.strInstructions}
        </p>

      </div>
    </div>
  );
}