// src/articles/traditions-de-noel.tsx
export const metadata = {
  slug: "traditions-de-noel",
  title:
    "Les Traditions de Noël : Chaussettes, 13 Desserts en Provence, Huîtres, Sapin, Gui & Coutumes (2026)",
  description:
    "Guide complet sur les traditions de Noël : chaussette sur la cheminée, 13 desserts en Provence, huîtres et repas de fête, bûche, sapin, crèche, marchés de Noël, gui, chants, pulls moches et rituels du réveillon.",
  date: "1er décembre 2026",
  image: "/images/blog/traditions-de-noel.png",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "Les Traditions de Noël : Chaussettes, 13 Desserts en Provence, Huîtres, Sapin, Gui & Coutumes (2026)",
        description:
          "Guide complet sur les traditions de Noël : chaussette sur la cheminée, 13 desserts en Provence, huîtres et repas de fête, bûche, sapin, crèche, marchés de Noël, gui, chants, pulls moches et rituels du réveillon.",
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
            name: "Pourquoi mange-t-on des huîtres à Noël ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Les huîtres sont à leur plein en hiver et se sont imposées sur les tables de fête en France avec l'essor de l'ostréiculture, du transport et de la réfrigération comme un mets festif idéal pour ouvrir le repas du réveillon ou du 25 décembre.",
            },
          },
          {
            "@type": "Question",
            name: "Pourquoi accroche-t-on une chaussette près de la cheminée à Noël ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "La chaussette de Noël s'inspire de récits liés à Saint Nicolas où de petits présents ou pièces étaient glissés dans des bas ou chaussettes laissés près du foyer. Aujourd'hui, c'est un repère visuel très apprécié pour glisser de petites attentions ou des indices au réveil.",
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
        Noël rassemble un ensemble de rites anciens, de coutumes régionales, de
        plats emblématiques et de petits gestes répétés d&apos;année en année.
        Entre les décorations dans le salon, les balades sur les marchés de Noël,
        les plateaux d&apos;huîtres, la bûche, les 13 desserts en Provence, le
        gui, les chants, les pulls moches et les rituels du 24 au soir, chaque
        famille compose sa propre tradition.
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
              href="#sapin-et-creche"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              1. Le sapin de Noël et la crèche
            </a>
          </li>
          <li>
            <a
              href="#marches-et-saint-nicolas"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              2. Marchés de Noël et Saint-Nicolas
            </a>
          </li>
          <li>
            <a
              href="#chaussette-cheminee"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              3. La chaussette près de la cheminée
            </a>
          </li>
          <li>
            <a
              href="#huitres-et-plats-de-fete"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              4. Pourquoi on mange des huîtres et des mets de fête
            </a>
          </li>
          <li>
            <a
              href="#buche-de-noel"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              5. L&apos;histoire de la bûche de Noël
            </a>
          </li>
          <li>
            <a
              href="#treize-desserts-provence"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              6. Les 13 desserts en Provence
            </a>
          </li>
          <li>
            <a
              href="#gui-chants-pulls-moches"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              7. Gui, houx, chants de Noël et pulls moches
            </a>
          </li>
          <li>
            <a
              href="#avent-lettres-et-lutins"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              8. Calendrier de l&apos;Avent, lettres et lutins
            </a>
          </li>
          <li>
            <a
              href="#reveillon-et-25-decembre"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              9. Le réveillon du 24 au soir et le matin du 25
            </a>
          </li>
          <li>
            <a
              href="#faq-traditions"
              className="hover:text-amber-300 underline decoration-amber-400/40"
            >
              10. Questions fréquentes
            </a>
          </li>
        </ul>
      </nav>

      {/* 1. SAPIN ET CRÈCHE */}
      <h2
        id="sapin-et-creche"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        1. Le sapin de Noël et la crèche
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        L&apos;arbre vert qui garde ses aiguilles en plein hiver est un symbole
        ancien de vie et de renouveau. Les premiers sapins décorés apparaissent
        dans les régions germaniques et en Alsace dès la fin du Moyen Âge et à la
        Renaissance — souvent ornés de pommes, de sucreries, de fleurs en
        papier puis de boules et de guirlandes — avant de se répandre en France
        au XIXe siècle.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        À côté ou à la place du sapin, la crèche met en scène la nativité avec
        ses personnages et ses santons (particulièrement vivants en Provence).
        Dans beaucoup de foyers, on installe le décor début décembre et on
        ajoute quelques éléments au fil des jours jusqu&apos;à Noël, puis
        l&apos;arrivée des Rois mages début janvier.
      </p>

      {/* 2. MARCHÉS DE NOËL ET SAINT-NICOLAS */}
      <h2
        id="marches-et-saint-nicolas"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        2. Marchés de Noël et Saint-Nicolas
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Les <strong>marchés de Noël</strong> puisent leurs racines dans les
        marchés d&apos;hiver d&apos;Alsace, d&apos;Allemagne et de l&apos;Est
        de la France, où l&apos;on venait acheter des provisions, des
        décorations, des bougies et des douceurs avant les grands froids.
        Aujourd&apos;hui, presque chaque ville a le sien, mêlant chalets en
        bois, illuminations, chocolat chaud ou boissons chaudes, bretzels, pain
        d&apos;épices et idées cadeaux.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Autour du <strong>6 décembre</strong>, la <strong>Saint-Nicolas</strong>{" "}
        reste une tradition très marquée dans l&apos;Est (notamment en
        Lorraine) et dans plusieurs pays voisins, avec des brioches en forme de
        bonhomme (manalas ou mannala), des clémentines, du pain d&apos;épices
        et des histoires autour de Saint Nicolas.
      </p>

      {/* 3. CHAUSSETTE SUR LA CHEMINÉE */}
      <h2
        id="chaussette-cheminee"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        3. La chaussette près de la cheminée
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Accrocher une chaussette au manteau de la cheminée (ou au pied du sapin
        ou sur une rampe d&apos;escalier lorsqu&apos;il n&apos;y a pas de
        cheminée) est l&apos;un des repères visuels les plus connus de
        Noël. À l&apos;origine, cette coutume s&apos;inspire de récits
        populaires autour de Saint Nicolas, où de petites pièces ou des douceurs
        étaient glissées dans des bas ou chaussettes séchant près du foyer.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Aujourd&apos;hui, chaque membre de la famille — et surtout les enfants —
        a souvent sa propre chaussette à son prénom. On y glisse des
        friandises, de petits objets, des clémentines ou un petit mot au
        réveil, créant un rituel simple dès le matin du 25 décembre.
      </p>

      {/* 4. HUÎTRES ET PLATS DE FÊTE */}
      <h2
        id="huitres-et-plats-de-fete"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        4. Pourquoi on mange des huîtres et des mets de fête
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Les <strong>huîtres</strong> sont devenues un classique des tables de
        Noël et du réveillon en France à partir des XIXe et XXe siècles, avec
        l&apos;essor de l&apos;ostréiculture, l&apos;arrivée du train et la
        chaîne du froid qui ont permis de les acheminer partout dans le pays.
        Comme elles sont à leur plein en hiver — et qu&apos;elles étaient
        autrefois perçues comme un mets raffiné réservé aux grandes occasions —
        elles se sont naturellement installées au début du repas de fête.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Autour d&apos;elles se sont ajoutés d&apos;autres grands classiques de
        fin d&apos;année selon les régions et les envies : saumon fumé, foie
        gras, plateaux de fruits de mer, volaille festive (chapon, dinde ou oie)
        ou spécialités locales comme la choucroute en Alsace.
      </p>

      {/* 5. LA BÛCHE DE NOËL */}
      <h2
        id="buche-de-noel"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        5. L&apos;histoire de la bûche de Noël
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

      {/* 6. LES 13 DESSERTS EN PROVENCE */}
      <h2
        id="treize-desserts-provence"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        6. Les 13 desserts en Provence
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

      {/* 7. GUI, CHANTS ET PULLS MOCHES */}
      <h2
        id="gui-chants-pulls-moches"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        7. Gui, houx, chants de Noël et pulls moches
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        D&apos;autres coutumes font partie du décor et de l&apos;ambiance de
        fin d&apos;année : accrocher du <strong>gui</strong> au-dessus
        d&apos;une porte (associé aux vœux de bonheur et de chance), utiliser le{" "}
        <strong>houx</strong> et les couronnes végétales dans les décorations,
        ou lancer une playlist de{" "}
        <a
          href="/blog/chansons-noel-tubes-mariah-carey-intemporelles"
          className="text-amber-400 underline hover:text-amber-300 font-medium"
        >
          chansons de Noël cultes
        </a>{" "}
        en famille[cite: 11].
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Plus récente mais désormais bien installée en décembre, la mode du{" "}
        <a
          href="/blog/pull-moche-de-noel"
          className="text-amber-400 underline hover:text-amber-300 font-medium"
        >
          pull moche de Noël
        </a>{" "}
        apporte une touche décalée et conviviale au bureau, à l&apos;école ou
        lors d&apos;un repas entre amis — avec souvent un concours du modèle le
        plus kitch ou fabriqué maison[cite: 17].
      </p>

      {/* 8. AVENT, LETTRES ET LUTINS */}
      <h2
        id="avent-lettres-et-lutins"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        8. Calendrier de l&apos;Avent, lettres et lutins
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Pour faire patienter les enfants du 1er au 24 décembre, le{" "}
        <strong>calendrier de l&apos;Avent</strong> s&apos;est imposé dans la
        plupart des maisons : chocolat, petites surprises, énigmes ou{" "}
        <a
          href="/tickets-avent"
          className="text-amber-400 underline hover:text-amber-300 font-medium"
        >
          24 tickets d&apos;Avent gratuits à imprimer
        </a>{" "}
        avec petits mots et défis à découvrir chaque jour[cite: 8]. À cela
        s&apos;ajoute la{" "}
        <a
          href="/liste-noel"
          className="text-amber-400 underline hover:text-amber-300 font-medium"
        >
          lettre au Père Noël
        </a>
        , souvent écrite ou dessinée en novembre ou début décembre[cite: 11].
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        De nombreuses familles ont aussi adopté la tradition des{" "}
        <strong>lutins de Noël</strong> : de petits personnages qui apparaissent
        en décembre, laissent des bêtises rigolotes, des défis de rangement ou
        des mots d&apos;encouragement au réveil.
      </p>

      {/* ENCADRÉ OFFRE PACK 4-EN-1 */}
      <div className="bg-indigo-950/75 border border-amber-400/40 rounded-2xl p-5 my-8 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md shadow-lg">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎁</span>
          <div>
            <h4 className="text-sm font-bold text-amber-300">
              Envie de créer un rituel personnalisé avec votre enfant ?
            </h4>
            <p className="text-xs text-slate-300">
              Générez en 2 minutes le{" "}
              <strong className="text-amber-200">
                Pack Magique 4-en-1 à 1,99 €
              </strong>{" "}
              (Permis de Traîneau, Passeport du Pôle Nord, Diplôme A4 et Lettre
              personnalisée — aperçu gratuit avant paiement).
            </p>
          </div>
        </div>
        <a
          href="/?utm_source=blog&utm_medium=article&utm_campaign=traditions-de-noel"
          className="shrink-0 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md"
        >
          Aperçu gratuit (1,99 €) &rarr;
        </a>
      </div>

      {/* 9. LE RÉVEILLON ET LE 25 DÉCEMBRE */}
      <h2
        id="reveillon-et-25-decembre"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        9. Le réveillon du 24 au soir et le matin du 25
      </h2>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Le soir du <strong>24 décembre</strong> marque le passage vers le jour de
        Noël. Selon les foyers, le réveillon prend la forme d&apos;un grand
        repas festif, d&apos;une soirée plus calme avec les enfants ou d&apos;une
        veillée en famille.
      </p>
      <p className="text-slate-300 mb-4 leading-relaxed">
        Avant d&apos;aller se coucher, les enfants perpétuent souvent de petits
        rituels : laisser un biscuit, un verre ou une clémentine pour le Père
        Noël, et une carotte ou un peu d&apos;eau pour{" "}
        <a
          href="/blog/noms-rennes-pere-noel"
          className="text-amber-400 underline hover:text-amber-300 font-medium"
        >
          les rennes du Père Noël
        </a>{" "}
       [cite: 15]. Dans certaines familles, on ouvre les cadeaux le 24 au soir
        après le repas ; dans d&apos;autres, on attend le matin du{" "}
        <strong>25 décembre</strong> pour garder intacte la surprise au réveil
        et laisser des{" "}
        <a
          href="/blog/preuves-passage-pere-noel"
          className="text-amber-400 underline hover:text-amber-300 font-medium"
        >
          preuves du passage du Père Noël
        </a>{" "}
        près du sapin[cite: 16].
      </p>

      {/* 10. FAQ */}
      <h2
        id="faq-traditions"
        className="text-2xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24"
      >
        10. Questions fréquentes
      </h2>

      <div className="space-y-4 my-6">
        <div>
          <h3 className="text-base font-bold text-amber-300">
            Pourquoi mange-t-on des huîtres à Noël ?
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mt-1">
            Parce qu&apos;elles sont à leur plein en hiver et qu&apos;elles se
            sont imposées avec le développement de l&apos;ostréiculture et du
            transport comme un mets festif idéal pour ouvrir le repas du
            réveillon ou du 25 décembre.
          </p>
        </div>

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

      {/* CTA FINAL */}
      <div className="bg-indigo-900/40 border border-amber-400/30 rounded-2xl p-6 my-8 text-center backdrop-blur-md">
        <h3 className="text-xl font-bold text-amber-300 mb-2">
          🎄 Prolongez la magie des traditions avec votre enfant
        </h3>
        <p className="text-slate-300 text-sm mb-4">
          Créez en 2 minutes le{" "}
          <strong className="text-amber-200">
            Pack Magique 4-en-1 à 1,99 €
          </strong>{" "}
          (Permis de Traîneau, Passeport du Pôle Nord, Diplôme A4 et Lettre
          personnalisée — aperçu gratuit avant paiement).
        </p>
        <a
          href="/?utm_source=blog&utm_medium=article&utm_campaign=traditions-de-noel"
          className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-md transition-all"
        >
          Voir l&apos;aperçu gratuit (1,99 €) &rarr;
        </a>
      </div>
    </>
  );
}