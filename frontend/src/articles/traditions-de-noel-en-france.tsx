// src/articles/traditions-de-noel.tsx
export const metadata = {
  slug: "traditions-de-noel",
  title:
    "Les Traditions de Noël : Chaussettes, 13 Desserts en Provence, Bûche & Coutumes (2026)",
  description:
    "Guide complet sur les traditions de Noël : pourquoi on accroche une chaussette sur la cheminée, l'histoire des 13 desserts en Provence, la bûche, le sapin, la crèche et les rituels du réveillon.",
  date: "1er décembre 2026",
  image: "/images/blog/traditions-de-noel.png",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "Les Traditions de Noël : Chaussettes, 13 Desserts en Provence, Bûche & Coutumes (2026)",
        description:
          "Guide complet sur les traditions de Noël : pourquoi on accroche une chaussette sur la cheminée, l'histoire des 13 desserts en Provence, la bûche, le sapin, la crèche et les rituels du réveillon.",
        image:
          "https://www.permisduperenoel.fr/images/blog/traditions-de-noel.png",
        datePublished: "2026-12-01T19:00:00+01:00",
        author: {
          "@type": "Organization",
          name: "La Fabrique Magique",
          url: "https://www.permisduperenoel.fr",
        },
        publisher: {
          "@type": "Organization",
          name: "Permis du Père Noël",
          url: "https://www.permisduperenoel.fr",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Pourquoi accroche-t-on une chaussette près de la cheminée à Noël ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "La chaussette de Noël s'inspire de récits liés à Saint Nicolas où de petits présents ou pièces étaient glissés dans des bas ou chaussettes laissés près du foyer. Aujourd'hui, c'est un rituel visuel très apprécié pour glisser de petites attentions ou des indices au réveil.",
            },
          },
          {
            "@type": "Question",
            name: "Quels sont les 13 desserts traditionnels de Noël en Provence ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Après le gros souper du réveillon en Provence, on dresse les 13 desserts : pompe à l'huile, nougat noir et nougat blanc, les quatre mendiants (noix, noisettes, figues sèches, raisins secs), dattes, mandarines ou oranges, calissons ou pâtes de fruits selon les familles.",
            },
          },
          {
            "@type": "Question",
            name: "D'où vient la tradition de la bûche de Noël ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Elle provient d'une ancienne coutume où l'on brûlait une grosse bûche de bois dans la cheminée pendant plusieurs jours pour apporter prospérité et protection au foyer. Au fil du temps, le gâteau roulé en forme de bûche a remplacé la bûche de bois sur les tables de fête.",
            },
          },
        ],
      },
    ],
  },
};

export default function ArticleContent() {
  return (
    <>
      <p className="text-lg text-slate-300 mb-6 leading-relaxed">
        Noël rassemble un ensemble de rites anciens, de coutumes régionales et
        de petits gestes répétés d&apos;année en année. Certains viennent de
        l&apos;histoire religieuse ou rurale, d&apos;autres des régions comme la
        Provence ou l&apos;Est de la France, et beaucoup ont évolué pour
        devenir des moments forts de partage en famille.
      </p>

      {/* SOMMAIRE AVEC ANCRES */}
      <nav
        aria-label="Sommaire des traditions de Noël"
        className="bg-slate-900/80 border border-amber-400/30 rounded-2xl p-6 my-8"
      >
        <h2 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">
          Sommaire — Accéder à une tradition
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-200">
          <li>
            <a
              href="#chaussette-cheminee"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              1. La chaussette près de la cheminée
            </a>
          </li>
          <li>
            <a
              href="#treize-desserts-provence"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              2. Les 13 desserts en Provence
            </a>
          </li>
          <li>
            <a
              href="#buche-de-noel"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              3. L&apos;histoire de la bûche de Noël
            </a>
          </li>
          <li>
            <a
              href="#sapin-et-creche"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              4. Le sapin et la crèche de Noël
            </a>
          </li>
          <li>
            <a
              href="#saint-nicolas-et-lutins"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              5. Saint-Nicolas, marchés et lutins de décembre
            </a>
          </li>
          <li>
            <a
              href="#reveillon-et-minuit"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              6. Le réveillon et les rituels du 24 au soir
            </a>
          </li>
          <li>
            <a
              href="#faq-traditions"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              7. Questions fréquentes
            </a>
          </li>
        </ul>
      </nav>

      {/* 1. CHAUSSETTE SUR LA CHEMINÉE */}
      <h2
        id="chaussette-cheminee"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        1. La chaussette près de la cheminée
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Accrocher une chaussette au manteau de la cheminée (ou au pied du sapin
        ou sur une rampe d&apos;escalier lorsqu&apos;il n&apos;y a pas de
        cheminée) est l&apos;un des repères visuels les plus connus de
        Noël. À l&apos;origine, cette coutume s&apos;inspire de récits
        populaires autour de Saint Nicolas, où de petites pièces ou des douceurs
        étaient glissées dans des bas ou chaussettes séchant près du feu.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Dans la tradition contemporaine, chaque membre de la famille — et
        surtout les enfants — peut avoir sa propre chaussette marquée à son
        prénom. On y glisse généralement des friandises, de petits objets, des
        clémentines ou un petit mot au réveil, créant un rituel simple dès le
        matin du 25 décembre.
      </p>

      {/* 2. LES 13 DESSERTS EN PROVENCE */}
      <h2
        id="treize-desserts-provence"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        2. Les 13 desserts en Provence
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        En Provence, le repas du réveillon se conclut traditionnellement par le
        service des <strong>13 desserts</strong>, juste après le &laquo; gros
        souper &raquo; (un repas souvent composé de sept plats maigres à base de
        poisson ou de légumes). Le chiffre treize renvoie symboliquement à
        Jésus et aux douze apôtres réunis lors de la Cène, et la coutume veut
        que l&apos;on goûte un peu de chacune des douceurs présentes sur la
        table.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        La composition exacte varie selon les villages et les familles, mais on
        retrouve classiquement :
      </p>
      <ul className="list-disc list-inside space-y-1.5 text-slate-300 mb-4 pl-2 leading-relaxed">
        <li>
          <strong>La pompe à l&apos;huile</strong> (ou fougasse d&apos;Arles),
          une brioche parfumée à la fleur d&apos;oranger et à l&apos;huile
          d&apos;olive.
        </li>
        <li>
          <strong>Le nougat noir</strong> (aux amandes caramélisées) et le{" "}
          <strong>nougat blanc</strong> (au miel, blancs d&apos;œufs, amandes et
          pistaches).
        </li>
        <li>
          <strong>Les quatre mendiants</strong> (noix, noisettes, figues sèches
          et raisins secs), qui rappellent les ordres religieux mendiants.
        </li>
        <li>
          <strong>Les fruits frais et secs</strong> : mandarines ou oranges,
          dattes, raisins de table, pâtes de fruits ou calissons selon les
          maisons.
        </li>
      </ul>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Selon la tradition provençale, ces desserts restent sur la table
        jusqu&apos;au lendemain (ou pendant les jours de fête) pour accueillir
        les proches et les visiteurs.
      </p>

      {/* 3. LA BÛCHE DE NOËL */}
      <h2
        id="buche-de-noel"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        3. L&apos;histoire de la bûche de Noël
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Avant d&apos;être un dessert pâtissier, la bûche de Noël était une
        véritable grosse bûche de bois — souvent d&apos;arbre fruitier ou de
        chêne — que l&apos;on faisait brûler lentement dans le foyer à partir
        de la veillée de Noël. Elle symbolisait la chaleur, la lumière face à
        l&apos;hiver et la prospérité pour l&apos;année à venir. On conservait
        parfois un peu de cendre ou un morceau non consumé pour protéger la
        maison.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Avec la disparition progressive des grandes cheminées dans les foyers
        urbains au XIXe siècle, les pâtissiers ont transposé cette forme en
        gâteau roulé décoré pour rappeler l&apos;écorce du bois. Aujourd&apos;hui,
        qu&apos;elle soit au chocolat, au praliné, aux marrons ou aux fruits, la
        bûche reste le dessert emblématique des repas de Noël.
      </p>

      {/* 4. LE SAPIN ET LA CRÈCHE */}
      <h2
        id="sapin-et-creche"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        4. Le sapin et la crèche de Noël
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        L&apos;arbre vert reste un symbole ancien de vie et de résistance au
        cœur de l&apos;hiver. Les premiers sapins décorés apparaissent dans les
        régions germaniques et en Alsace dès la fin du Moyen Âge et à la
        Renaissance, avant de se diffuser largement en France au XIXe siècle.
        Guirlandes, boules, étoile au sommet et cadeaux déposés à son pied en
        ont fait le décor central du salon.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        À côté ou à la place du sapin, la crèche met en scène la nativité avec
        ses santons (notamment en Provence) et ses figurines. Dans de nombreuses
        familles, on installe le décor début décembre et on ajoute certains
        éléments progressivement jusqu&apos;à Noël, puis l&apos;arrivée des
        Rois mages début janvier.
      </p>

      {/* 5. SAINT-NICOLAS, MARCHÉS ET LUTINS DE DÉCEMBRE */}
      <h2
        id="saint-nicolas-et-lutins"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        5. Saint-Nicolas, marchés et lutins de décembre
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Le mois de décembre s&apos;ouvre souvent sur la{" "}
        <strong>Saint-Nicolas</strong> (le 6 décembre), très célébrée dans
        l&apos;Est de la France (notamment en Lorraine) et dans plusieurs pays
        européens, avec des pain d&apos;épices, des manalas/mannala (petites
        brioches en forme de bonhomme) et des histoires autour de l&apos;évêque
        et du Père Fouettard.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Les <strong>marchés de Noël</strong> — héritiers des marchés d&apos;hiver
        d&apos;Alsace et d&apos;Allemagne — rythment les week-ends de décembre
        avec l&apos;artisanat, les décorations, les épices et les balades en
        famille. Plus récemment, de nombreux foyers ont adopté des rituels
        quotidiens comme le calendrier de l&apos;Avent, l&apos;envoi de lettres
        au Père Noël ou l&apos;arrivée de petits lutins espiègles qui laissent
        des mots ou des défis aux enfants.
      </p>

      {/* 6. LE RÉVEILLON ET LES RITUELS DU 24 AU SOIR */}
      <h2
        id="reveillon-et-minuit"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        6. Le réveillon et les rituels du 24 au soir
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Le soir du <strong>24 décembre</strong> marque le passage vers le jour de
        Noël. Selon les familles, le réveillon prend la forme d&apos;un grand
        dîner festif, d&apos;un moment plus calme avec les enfants, ou
        d&apos;une veillée accompagnée de chants et de lectures.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Avant le coucher, les plus jeunes perpétuent souvent de petits rituels :
        poser un verre, un biscuit ou une clémentine pour le Père Noël, laisser
        un peu d&apos;eau ou une carotte pour les rennes, et vérifier que tout
        est prêt pour la nuit. Certains ouvrent les cadeaux le 24 au soir après
        le repas, d&apos;autres attendent le matin du 25 décembre pour garder le
        mystère intact au réveil.
      </p>

      {/* 7. FAQ */}
      <h2
        id="faq-traditions"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        7. Questions fréquentes
      </h2>

      <div className="space-y-4 my-6">
        <div>
          <h3 className="text-base font-bold text-amber-300">
            Pourquoi accroche-t-on une chaussette près de la cheminée ?
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mt-1">
            La coutume vient d&apos;anciens récits autour de Saint Nicolas où
            des présents étaient glissés dans des chaussettes ou des bas placés
            près du foyer. Aujourd&apos;hui, c&apos;est surtout un repère festif
            pour glisser de petites surprises ou des mots au matin de Noël.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-amber-300">
            Quels sont les 13 desserts en Provence ?
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mt-1">
            Ils réunissent traditionnellement la pompe à l&apos;huile, les
            nougats noir et blanc, les quatre mendiants (noix, noisettes, figues
            sèches, raisins secs) ainsi que des fruits frais et secs comme les
            mandarines, oranges ou dattes.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-amber-300">
            Quelle différence entre le 24 au soir et le 25 décembre ?
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mt-1">
            Le 24 au soir correspond au réveillon et à la veillée qui précède la
            nuit de Noël, tandis que le 25 décembre est le jour de Noël lui-même,
            souvent marqué par le réveil des enfants, l&apos;ouverture des
            cadeaux et le repas de fête en famille.
          </p>
        </div>
      </div>
    </>
  );
}