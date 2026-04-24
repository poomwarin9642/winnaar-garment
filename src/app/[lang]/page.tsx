import { getDictionary, Locale } from "@/lib/dictionary";

export default async function HomePage({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const dict = await getDictionary(lang);

  return (
    <main className="flex min-h-[calc(100vh-72px)] flex-col items-center justify-center p-8 bg-slate-50">
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
          {dict.home.hero_title}
        </h1>
        <p className="text-xl md:text-2xl text-slate-600">
          {dict.home.hero_subtitle}
        </p>
        
        <div className="pt-8">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            {dict.home.cta_button}
          </button>
        </div>
      </div>
    </main>
  );
}