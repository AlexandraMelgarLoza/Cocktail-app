import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  const drinks = ["margarita", "mojito", "daiquiri", "water", "beer", "wine"];

  // Obtener datos de cada bebida
  const results = await Promise.all(
    drinks.map(async (drink) => {
      const res = await fetch(
        `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${drink}`
      );
      const data = await res.json();
      return data.drinks?.[0];
    })
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-black p-10">
      
      <h1 className="text-4xl font-bold text-white text-center mb-10">
        Cocktail Recepies 
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {results.map((drink) => (
          <Link key={drink.idDrink} href={`/categories/${drink.strDrink.toLowerCase()}`}>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl overflow-hidden shadow-lg hover:scale-105 transition cursor-pointer">
              
              <Image
                src={drink.strDrinkThumb}
                alt={drink.strDrink}
                width={300}
                height={300}
                className="w-full h-64 object-cover"
              />

              <div className="p-4 text-center text-white">
                <h2 className="text-lg font-semibold capitalize">
                  {drink.strDrink}
                </h2>
              </div>

            </div>

          </Link>
        ))}
      </div>

    </div>
  );
}