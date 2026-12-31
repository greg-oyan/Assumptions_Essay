const fallbackImage = "assets/placeholders/cave-paintings.svg";

const modules = [
  {
    id: "caves",
    title: "Cave Paintings",
    image: {
      url: "assets/images/lascaux-painting.jpg",
      fallback: "assets/placeholders/cave-paintings.svg",
      alt: "Large animal figures painted on the wall at Lascaux.",
      title: "Lascaux cave painting",
      credit: "Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg"
    },
    sections: [
      {
        title: "What comes to mind when you think of Cavemen?",
        body: [
          "We picture barbarians, slow and crude, somewhere far back on the road to becoming what we are now. Modern culture has reinforced the idea that cavemen were brutes, cave paintings were the peak of their artistic capacity, and they grunted around campfires between mammoth hunts. That picture is so familiar it must be a reflection of good scientific evidence, but is it?",
          "Take cave paintings. We see artistic depictions of animals drawn by people who watched them closely and worked carefully. Pigments, planning, technique, and imagination liven cave walls. None of that proves the painters were gentle, or noble, or anything like us, but it is also not like the cartoons we remember from childhood.",
          "G.K. Chesterton, a Christian writer from the early 20th century, made the point better than almost anyone. He said the atmosphere of the cave could just as easily feel like a nursery as a savage hunting lodge. Not because he knew it was a nursery, but because the nursery image exposes the assumption. Why do we imagine brutes before we imagine parents, children, sophistication, play, or home? The cave does not force the barbarian picture; instead, we inherited that picture, and once you see that an assumption as foundational as barbaric cavemen comes naturally to you, you may start to wonder what other assumptions you hold that are not necessarily based on good evidence."
        ]
      }
    ],
    closingLine: "The cave did not change. The frame did.",
    interaction: {
      type: "layers",
      intro:
        "The same wall can be interpreted in more than one way.",
      layers: [
        {
          id: "hunters",
          label: "Hunters",
          caption: "A hunting frame turns the wall into practice, memory, pursuit, and animal knowledge.",
          overlayImage: "assets/cave-overlays/hunters.png",
          overlayAlt: "Hunters standing in the cave foreground, studying the painted wall."
        },
        {
          id: "family",
          label: "Family home",
          caption: "A family-home frame turns the wall into teaching, affection, memory, play, and the ordinary life of human beings.",
          overlayImage: "assets/cave-overlays/family.png",
          overlayAlt: "A family group in the cave foreground, adults and children together."
        },
        {
          id: "sacred",
          label: "Sacred space",
          caption: "A sacred-space frame turns the wall into reverence, ritual, memory, and meanings we may no longer know how to read.",
          overlayImage: "assets/cave-overlays/sacred.png",
          overlayAlt: "Two figures in the cave foreground, still and apart, facing the wall."
        }
      ]
    },
    sources: [
      {
        title: "Lascaux image file",
        url: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg",
        note: "Wikimedia Commons file page lists the image as public domain."
      },
      {
        title: "Lascaux dating overview",
        url: "https://archeologie.culture.gouv.fr/lascaux/en/dating-figures-lascaux",
        note: "French Ministry of Culture page on dating the figures at Lascaux."
      },
      {
        title: "Cave art overview",
        url: "https://www.britannica.com/art/cave-art",
        note: "General background on Upper Paleolithic cave art and interpretation."
      }
    ]
  },
  {
    id: "west",
    title: "Wild West",
    image: {
      url: "assets/images/deadwood-1876.jpg",
      fallback: "assets/placeholders/wild-west.svg",
      alt: "Deadwood, Dakota Territory, photographed from a hillside in 1876.",
      title: "Deadwood, Dakota Territory, 1876",
      credit: "Unknown author, Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Deadwood_1876a.jpg"
    },
    sections: [
      {
        title: "What comes to mind when you think of the Wild West?",
        body: [
          "Most of us picture the Wild West through movies. We think of dusty streets, saloons, gunfights, sheriffs, outlaws, and a town that could turn violent at any moment. The frontier is the place where civilization has not quite arrived yet.",
          "There were violent towns and violent people, but much of frontier life was what we might describe as ordinary. Typical Western life included cattle, farms, freight, weather, debt, court records, local rules, and long stretches of boredom. Many towns had gun restrictions, and the famous cattle-drive era was short-lived. Most cowboys were young men doing hard, low-paying work.",
          "Violence made the best stories, so violence became the picture presented to us. Dime novels, touring shows, advertising, and Hollywood did not invent the frontier, but they taught later generations how to imagine it. Gunfights survive in memory better than cattle prices, town ordinances, and dusty boredom."
        ]
      }
    ],
    closingLine: "The frontier did not change. The picture did.",
    interaction: {
      type: "provenance",
      intro:
        "Tap the image to reveal where this version of the West came from. Tap again to move to the next example.",
      items: [
        {
          id: "buffalo-bill",
          image: {
            url: "assets/images/buffalo-bill-wild-west.jpg",
            fallback: "assets/placeholders/wild-west.svg",
            alt: "A color lithograph poster for Buffalo Bill's Wild West and Congress of Rough Riders of the World.",
            title: "Buffalo Bill's Wild West poster",
            credit: "Library of Congress via Wikimedia Commons",
            license: "Public domain",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:Buffalo_Bill%27s_wild_west_and_congress_of_rough_riders_of_the_world_LCCN94513621.jpg"
          },
          label: "The pretend frontier",
          provenance: [
            "Source: Library of Congress poster for Buffalo Bill's Wild West and Congress of Rough Riders of the World.",
            "Year: 1899.",
            "Original purpose: advertising a touring spectacle that packaged frontier life as popular entertainment."
          ]
        },
        {
          id: "great-train",
          image: {
            url: "assets/images/the-great-train-robbery.jpg",
            fallback: "assets/placeholders/wild-west.svg",
            alt: "Screenshot from the 1903 film The Great Train Robbery.",
            title: "The Great Train Robbery",
            credit: "Edwin S. Porter, Wikimedia Commons",
            license: "Public domain in the United States",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Great_Train_Robbery_0017.jpg"
          },
          label: "The cinematic outlaw",
          provenance: [
            "Source: screenshot from The Great Train Robbery.",
            "Year: 1903.",
            "Original purpose: a staged motion-picture drama built around pursuit, crime, and violence."
          ]
        },
        {
          id: "deadwood",
          image: {
            url: "assets/images/deadwood-1876.jpg",
            fallback: "assets/placeholders/wild-west.svg",
            alt: "Deadwood, Dakota Territory, photographed from a hillside in 1876.",
            title: "Deadwood in 1876",
            credit: "Unknown author, Wikimedia Commons",
            license: "Public domain",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:Deadwood_1876a.jpg"
          },
          label: "The historical town",
          provenance: [
            "Source: historical photograph of Deadwood, Dakota Territory.",
            "Year: 1876.",
            "Original context: documentary town view, not a later movie set or advertising image."
          ]
        }
      ]
    },
    sources: [
      {
        title: "Deadwood 1876 image file",
        url: "https://commons.wikimedia.org/wiki/File:Deadwood_1876a.jpg",
        note: "Wikimedia Commons file page lists the image as public domain."
      },
      {
        title: "Deadwood in 1876, National Archives record",
        url: "https://docsteach.org/document/deadwood-in-1876-general-view/",
        note: "National Archives DocsTeach record for a Deadwood 1876 town photograph, public domain."
      },
      {
        title: "Buffalo Bill's Wild West poster",
        url: "https://commons.wikimedia.org/wiki/File:Buffalo_Bill%27s_wild_west_and_congress_of_rough_riders_of_the_world_LCCN94513621.jpg",
        note: "Wikimedia Commons file page for an 1899 Library of Congress poster, public domain."
      },
      {
        title: "The Great Train Robbery still",
        url: "https://commons.wikimedia.org/wiki/File:The_Great_Train_Robbery_0017.jpg",
        note: "Wikimedia Commons file page for a screenshot from Edwin S. Porter's 1903 film."
      },
      {
        title: "Gun control in the Old West",
        url: "https://www.smithsonianmag.com/history/gun-control-old-west-180968013/",
        note: "Smithsonian Magazine summary of firearm restrictions in towns such as Tombstone."
      },
      {
        title: "Cowboys and cattle drives",
        url: "https://www.kansashistory.gov/kansapedia/cowboys/15597",
        note: "Kansas Historical Society overview of the 1866 to 1885 cattle-drive period."
      }
    ]
  },
  {
    id: "wwii-memory",
    title: "WWII Contribution",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/2/26/Stalingrad_aftermath.jpg",
      fallback: "assets/placeholders/wwii-memory.svg",
      alt: "Ruins in Stalingrad after fighting during the Second World War.",
      title: "Stalingrad aftermath",
      credit: "Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Stalingrad_aftermath.jpg"
    },
    sections: [
      {
        title: "What comes to mind when you think of World War II?",
        body: [
          "Ask many Americans today who did the most to defeat Nazi Germany and the answer feels almost automatic. America. Maybe someone would say \"the Allies\" if they are being careful. People picture images of D-Day, GIs liberating villages, Iwo Jima, and the Greatest Generation.",
          "There is good evidence that multiple perspectives are valid when thinking about which country contributed the most toward defeating the Axis powers, and no single answer is 'right'. The Soviet Union paid an almost unimaginable human cost and destroyed most of Germany's army on the Eastern Front. The United States supplied enormous industrial power, equipment, soldiers, and helped finish the war. Britain endured, fought, and held the line before America entered.",
          "Public memory has changed over time. Earlier postwar polling in France gave far more credit to the Soviet Union than people usually do today. Later, the Cold War, movies, textbooks, and politics changed the picture. The question of who won the war partly depends on what you measure, and partly on the generation and country answering it."
        ]
      }
    ],
    closingLine: "The war did not change. The memory did.",
    interaction: {
      type: "timeline",
      intro:
        "This is a French IFOP polling series, not a U.S. series. It is included because it shows how public perception can change over time.",
      note:
        "Sources vary by country and methodology. This chart is meant to show the direction of memory, not produce a perfect apples-to-apples polling series.",
      data: [
        { year: 1945, usa: 20, ussr: 57 },
        { year: 1994, usa: 49, ussr: 25 },
        { year: 2004, usa: 58, ussr: 20 },
        { year: 2014, usa: 49, ussr: 23 },
        { year: 2015, usa: 54, ussr: 23 }
      ]
    },
    sources: [
      {
        title: "Stalingrad aftermath image file",
        url: "https://commons.wikimedia.org/wiki/File:Stalingrad_aftermath.jpg",
        note: "Wikimedia Commons file page lists the image as public domain."
      },
      {
        title: "IFOP 2015 polling report",
        url: "https://www.ifop.com/wp-content/uploads/2018/03/3025-1-study_file.pdf",
        note: "IFOP poll of French respondents asking which nation contributed most to Germany's defeat in 1945."
      },
      {
        title: "Herodote summary of IFOP results",
        url: "https://www.herodote.net/histoire/synthese.php?ID=2566&ID_reac=-1&get_all=1&tout=1",
        note: "Summary reports 1945 and 2015 IFOP figures and discusses memory change."
      }
    ]
  },
  {
    id: "titanic",
    title: "Titanic",
    image: {
      url: "assets/images/rms-titanic.jpg",
      fallback: "assets/placeholders/titanic.svg",
      alt: "RMS Titanic at sea.",
      title: "RMS Titanic",
      credit: "Francis Godolphin Osbourne Stuart via Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg"
    },
    sections: [
      {
        title: "What comes to mind when you think of Titanic?",
        body: [
          "The modern Titanic story is often presented to us as a tale of class-based moral failings and the unsinkable ship brought down by human arrogance. Although the ship had too few lifeboats for everyone aboard, it complied with the regulations of the time. Ice warnings were received by the crew, but similar warnings were common on the route. The ship was moving fast, but not in a way that was unusual or reckless compared to other ships of the era. Calm sea conditions made the iceberg hard to see.",
          "It can be hard for people to accept that freak disasters may be morally neutral. We look for meaning, negligence, arrogance, or moral failure when it may not be present. The famous line, that God himself couldn't sink the ship, wasn't widely repeated before the incident. The line became famous when people went looking for hubris to explain what happened.",
          "A fairer reading is that the collision itself was accidental, and the scale of the tragedy was worsened by outdated lifeboat rules, calm sea conditions, class arrangements, poor decisions, and a nearby ship whose wireless operator was off duty and asleep."
        ]
      }
    ],
    closingLine: "The ship did not change. The story did.",
    interaction: {
      type: "storyShift",
      title: "Same Ship, Different Story",
      intro: "The record stays fixed. Move through time and watch the same disaster become a different kind of story.",
      fixedTitle: "The record",
      fixedItems: [
        "A ship struck an iceberg in calm sea conditions.",
        "There were not enough lifeboats for everyone aboard.",
        "Warnings, regulations, class arrangements, and wireless failures shaped the loss of life.",
        "The collision itself was accidental, while the scale of the tragedy was worsened by human systems and decisions."
      ],
      eras: [
        {
          era: "April 1912",
          frame: "Breaking news",
          artifact: "Newspaper",
          headline: "Titanic Sinks Four Hours After Hitting Iceberg",
          body: "The first story is shock, numbers, wireless calls, rescue by Carpathia, and the count of the dead and the saved.",
          style: "newspaper"
        },
        {
          era: "1912–1920s",
          frame: "Regulatory failure",
          artifact: "Inquiry report",
          headline: "Lifeboats for Half",
          body: "The inquiries shifted attention to lifeboat rules, ice warnings, bridge decisions, and a nearby ship whose wireless was silent.",
          style: "report"
        },
        {
          era: "1955",
          frame: "Heroism and dignity",
          artifact: "Book reconstruction",
          headline: "The Last Hours of a Great Ship",
          body: "Walter Lord's reconstruction used survivor memories to retell the disaster as a story of order, courage, dignity, and the band that played on.",
          style: "book"
        },
        {
          era: "1997",
          frame: "Romance and class",
          artifact: "Film myth",
          headline: "A Love Across the Decks",
          body: "James Cameron's film made Titanic a story about romance, class, access, and who was allowed into the lifeboats.",
          style: "film"
        },
        {
          era: "2010s onward",
          frame: "Systems accident",
          artifact: "Modern analysis",
          headline: "Not Hubris, but a System",
          body: "Recent accounts treat the disaster as a convergence of weather, regulation, design assumptions, commercial pressure, communication failure, and bad luck.",
          style: "modern"
        }
      ]
    },
    sources: [
      {
        title: "RMS Titanic image file",
        url: "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg",
        note: "Wikimedia Commons file page lists the image as public domain."
      },
      {
        title: "U.S. Senate final report page",
        url: "https://www.senate.gov/artandhistory/history/common/image/TitanicHearingReport.htm",
        note: "U.S. Senate Historical Office page for the final report of the Titanic hearings."
      },
      {
        title: "Titanic lifeboat regulations",
        url: "https://blogs.loc.gov/law/2012/04/failure-to-update-the-law-a-titanic-mistake/",
        note: "Library of Congress law blog summarizes the 1912 legal and inquiry record."
      },
      {
        title: "Titanic newspaper timeline",
        url: "https://www.dalnet.org/titanic/datepages/april16.html",
        note: "Detroit Area Library Network list of April 16, 1912 newspaper headlines."
      }
    ]
  },
  {
    id: "renaissance",
    title: "Renaissance",
    image: {
      url: "assets/images/medieval-lecture.jpg",
      fallback: "assets/placeholders/renaissance.svg",
      alt: "Medieval university lecture scene by Laurentius de Voltolina.",
      title: "Liber ethicorum des Henricus de Alemannia",
      credit: "Laurentius de Voltolina via Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Laurentius_de_Voltolina_001.jpg"
    },
    sections: [
      {
        title: "What comes to mind when you think of the Renaissance?",
        body: [
          "The Renaissance is usually thought of as a period of human creativity and flourishing beyond the norm. The Dark Ages stifled art, science, and civilizational progress. Then, with the Renaissance, light: Europe seemingly woke up after a long sleep.",
          "Yet, Medieval Europe already had universities, theology, trade, art, mathematics, engineering, and contact with classical and Islamic learning. Bologna, Paris, and Oxford were active well before the Renaissance. Gothic cathedrals, scholastic philosophy, clocks, eyeglasses, Dante, Aquinas, and academic breakthroughs all complicate the darkness-then-light story.",
          "The Renaissance was real, but it was slower and messier than the common understanding suggests. Darkness, then light is easier to remember than gradual progress, so the binary interpretation has survived. This doesn't mean that the Renaissance wasn't special or distinctive, but merely that it did not appear out of nowhere."
        ]
      }
    ],
    closingLine: "The era did not change. The label did.",
    interaction: {
      type: "hiddenTimeline",
      intro:
        "The Renaissance story depends on the darkness before it. Click the banner and see how the Dark Ages were more active, creative, and continuous than the label suggests.",
      label: "The Dark Ages",
      events: [
        { year: "1088", title: "University of Bologna", detail: "Conventionally treated as the founding year of the Studium of Bologna." },
        { year: "1096", title: "Oxford teaching", detail: "Teaching existed at Oxford in some form by this date." },
        { year: "around 1150", title: "University of Paris", detail: "Paris emerged from the cathedral school milieu as a major teaching corporation." },
        { year: "1163", title: "Notre-Dame begins", detail: "Construction of Notre-Dame de Paris begins in the twelfth century." },
        { year: "1265 to 1273", title: "Aquinas writes the Summa", detail: "Thomas Aquinas composes the Summa Theologiae." },
        { year: "late 1200s to 1300s", title: "Mechanical clocks", detail: "Mechanical clockmaking develops in Europe across the late medieval period." },
        { year: "around 1290", title: "Eyeglasses", detail: "The first eyeglasses are usually placed in northern or central Italy around this period." },
        { year: "1308 to 1321", title: "Dante writes the Comedy", detail: "Britannica dates Dante's poem to about 1308 to 1321." }
      ]
    },
    sources: [
      {
        title: "Medieval lecture image file",
        url: "https://commons.wikimedia.org/wiki/File:Laurentius_de_Voltolina_001.jpg",
        note: "Wikimedia Commons file page lists the image as public domain."
      },
      {
        title: "University of Bologna history",
        url: "https://www.unibo.it/en/university/who-we-are/our-history",
        note: "Official University of Bologna page describes 1088 as the conventional founding year."
      },
      {
        title: "Oxford history",
        url: "https://www.ox.ac.uk/about/organisation/history?wssl=1",
        note: "Official Oxford page says teaching existed by 1096 and developed rapidly from 1167."
      },
      {
        title: "Notre-Dame history",
        url: "https://notre-dame-de-paris.culture.gouv.fr/fr/le-monument",
        note: "Official Notre-Dame page gives 1163 to 1345 as the main construction span."
      },
      {
        title: "University of Paris context",
        url: "https://www.britannica.com/topic/education/Thomist-philosophy",
        note: "Britannica describes the University of Paris as coming formally into being sometime between 1150 and 1170."
      },
      {
        title: "Summa theologiae date",
        url: "https://www.britannica.com/topic/Summa-theologiae",
        note: "Britannica dates the Summa theologiae to about 1265 to 1273."
      },
      {
        title: "Early mechanical clocks",
        url: "https://www.metmuseum.org/art/collection/search/194107",
        note: "The Metropolitan Museum notes late thirteenth-century records of horologia and fourteenth-century mechanical clock survivals."
      },
      {
        title: "Eyeglasses history",
        url: "https://www.britannica.com/science/eyeglasses",
        note: "General source on the history of eyeglasses."
      },
      {
        title: "The Divine Comedy date",
        url: "https://www.britannica.com/topic/The-Divine-Comedy",
        note: "Britannica dates The Divine Comedy to about 1308 to 1321."
      }
    ]
  }
];

const finalPage = {
  heading: "What did you notice?",
  body: [
    "Five pictures. Five inherited stories. In each one, the familiar version was not the only way to arrange the evidence.",
    "The point was never that history is unknowable, but that the version of history in your head got there somehow. Books, movies, school, family, church, and the time and place you grew up in have influenced your idea of what the past was like.",
    "What you picture is not the past, but a frame placed over the past, by people, for reasons.",
    "Once you can see the frame, you can ask where it came from."
  ],
  closingLines: [
    "We inherit pictures, not the past, and sometimes the picture is stronger than the evidence."
  ]
};

const articleUrl = "https://open.substack.com/pub/gregoryoyan/p/an-interactive-essay-about-assumptions?r=1ls4ur&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true";
const subscribeUrl = "https://gregoryoyan.substack.com/subscribe";
const appUrl = "https://greg-oyan.github.io/Assumptions_Essay/";
const shareText = "What Do You See? — an interactive essay about inherited assumptions, historical memory, and the pictures we mistake for the past.";
const shareLinks = {
  x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(articleUrl)}`,
  linkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`,
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`,
  email: `mailto:?subject=${encodeURIComponent("What Do You See?")}&body=${encodeURIComponent(`${shareText}\n\n${articleUrl}`)}`
};

const state = {
  activeModuleIndex: 0,
  caveLayer: "hunters",
  provenanceIndex: 0,
  revealedProvenance: {},
  wwiiPosition: 0,
  titanicStoryIndex: 0,
  hiddenTimelineOpen: false
};

let initialHashHandled = false;

const app = document.querySelector("#app");
const builtInQuestions = window.AssumptionsFirstPictures?.questions || {};
const { minThreshold } = window.AssumptionsFirstPictures || {};
const activeModules = [...modules, ...(window.AssumptionsModuleKit?.getAssumptionModules({
  includeProposed: window.ASSUMPTIONS_CONFIG?.includeProposedModules === true
}) || [])];
const questions = { ...builtInQuestions, ...Object.fromEntries(
  activeModules.filter((module) => module.question).map(({ id, question }) => [id, question])
) };
const answersKey = "assumptions:first-pictures:v1";
const answers = readAnswers();
const totalsEndpoint = configuredTotalsEndpoint();
let totalsGeneration = 0;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderCover() {
  return `
    <section id="cover" class="cover" aria-label="Cover">
      <div class="cover-inner">
        <h1>What Do You See?</h1>
        <button class="button primary" type="button" data-action="go-to" data-target="caves">Begin</button>
        <p class="reading-time">About ${readingMinutes()} min read</p>
      </div>
      <div class="scroll-cue" aria-hidden="true">
        <span>scroll</span>
        <span class="scroll-chevron"></span>
      </div>
      <p class="cover-credit">
        <a href="${escapeHtml(modules[0].image.sourceUrl)}">Lascaux photograph</a> by
        <a href="https://commons.wikimedia.org/wiki/User:Prof_saxx">Prof saxx</a> ·
        <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>
      </p>
    </section>
  `;
}

function readingMinutes() {
  const prose = [
    ...activeModules.flatMap((module) => module.sections.flatMap((section) => [section.title, ...[].concat(section.body)])),
    ...finalPage.body, ...finalPage.closingLines
  ];
  return Math.max(1, Math.ceil(prose.join(" ").split(/\s+/).length / 230));
}

function renderTopbar() {
  const entries = [...activeModules, { id: "final", title: "Closing" }];
  return `
    <header class="topbar" aria-label="Essay progress">
      <a class="topbar-title" href="#cover" data-action="go-to" data-target="cover">What Do You See?</a>
      <div class="progress">
        <div class="progress-label" data-progress-label>Section 1 of ${activeModules.length}: ${escapeHtml(activeModules[0].title)}</div>
        <nav id="section-list" class="track" style="--section-count: ${entries.length}" aria-label="Sections">
          ${entries.map((module, index) => `
            <button
              class="track-step ${index === 0 ? "is-active" : ""}"
              type="button"
              data-action="go-to"
              data-target="${escapeHtml(module.id)}"
              data-progress-index="${index}"
              aria-label="Go to ${escapeHtml(module.title)}"
            ><span>${escapeHtml(module.title)}</span></button>
          `).join("")}
        </nav>
      </div>
      <div class="topbar-tools" data-topbar-tools></div>
      <div class="reading-progress" aria-hidden="true"><span data-reading-progress></span></div>
    </header>
  `;
}

function renderImage(image, className = "hero-figure") {
  return `
    <figure class="${className}">
      <img
        src="${escapeHtml(image.url)}"
        data-fallback="${escapeHtml(image.fallback || fallbackImage)}"
        alt="${escapeHtml(image.alt)}"
        loading="lazy"
      >
      <figcaption>
        <a href="${escapeHtml(image.sourceUrl)}">${escapeHtml(image.title)}</a>.
        ${escapeHtml(image.credit)}.
        ${escapeHtml(image.license)}.
      </figcaption>
    </figure>
  `;
}

function renderTextSections(module) {
  return `
    <div class="module-text">
      ${module.sections.map((section) => `
        <section class="essay-block reveal-on-scroll">
          <h3>${escapeHtml(section.title)}</h3>
          ${Array.isArray(section.body)
            ? section.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")
            : `<p>${escapeHtml(section.body)}</p>`}
        </section>
      `).join("")}
    </div>
  `;
}

function renderLayerInteraction(module) {
  const layers = module.interaction.layers;

  return `
    <section class="interaction layered-interaction reveal-on-scroll" aria-labelledby="${escapeHtml(module.id)}-interaction-title">
      <div class="interaction-intro">
        <h3 id="${escapeHtml(module.id)}-interaction-title">One image, three frames</h3>
        <p>${escapeHtml(module.interaction.intro)}</p>
      </div>
      <div class="layer-controls" role="group" aria-label="Interpretive layers">
        ${layers.map((layer) => `
          <button
            class="layer-button ${layer.id === state.caveLayer ? "is-active" : ""}"
            type="button"
            data-action="set-layer"
            data-layer="${escapeHtml(layer.id)}"
            aria-pressed="${layer.id === state.caveLayer ? "true" : "false"}"
          >${escapeHtml(layer.label)}</button>
        `).join("")}
      </div>
      <figure class="layered-figure">
        <div class="cave-image-container">
          <img
            class="cave-painting"
            src="${escapeHtml(module.image.url)}"
            data-fallback="${escapeHtml(module.image.fallback)}"
            alt="${escapeHtml(module.image.alt)}"
            loading="lazy"
          >
          ${module.interaction.layers.map((layer) => `
            <img
              data-cave-overlay
              data-layer="${escapeHtml(layer.id)}"
              class="cave-overlay ${layer.id === state.caveLayer ? "is-active" : ""}"
              src="${escapeHtml(layer.overlayImage)}"
              alt="${escapeHtml(layer.overlayAlt)}"
              aria-hidden="${layer.id !== state.caveLayer}"
            >
          `).join("")}
        </div>
        <figcaption data-layer-caption aria-live="polite"></figcaption>
      </figure>
    </section>
  `;
}

function renderProvenanceStage(module) {
  const item = module.interaction.items[state.provenanceIndex];
  const isRevealed = Boolean(state.revealedProvenance[item.id]);
  const position = `${state.provenanceIndex + 1} of ${module.interaction.items.length}`;
  return `
    <div class="provenance-stage" data-provenance-stage>
      <p class="provenance-count">${escapeHtml(position)}</p>
      <button
        class="provenance-image-button"
        type="button"
        data-action="advance-provenance"
        aria-label="${isRevealed ? "Show next provenance image" : "Reveal provenance for this image"}"
      >
        <img
          src="${escapeHtml(item.image.url)}"
          data-fallback="${escapeHtml(item.image.fallback)}"
          alt="${escapeHtml(item.image.alt)}"
          loading="lazy"
        >
      </button>
      <div class="provenance-copy" data-provenance-copy>
        <h4>${escapeHtml(item.label)}</h4>
        ${isRevealed ? `
          <ul>
            ${item.provenance.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
          </ul>
          <p><a href="${escapeHtml(item.image.sourceUrl)}">${escapeHtml(item.image.title)}</a>. ${escapeHtml(item.image.license)}.</p>
          <p class="quiet-note">Tap the image again for the next example.</p>
        ` : `
          <p class="quiet-note">Tap the image to reveal its source, year, and original context.</p>
        `}
      </div>
    </div>
  `;
}

function renderProvenanceInteraction(module) {
  return `
    <section class="interaction provenance-interaction reveal-on-scroll" aria-labelledby="${escapeHtml(module.id)}-interaction-title">
      <div class="interaction-intro">
        <h3 id="${escapeHtml(module.id)}-interaction-title">Where the Picture Came From</h3>
        <p>${escapeHtml(module.interaction.intro)}</p>
      </div>
      ${renderProvenanceStage(module)}
      <p class="sr-only" role="status" data-provenance-status></p>
    </section>
  `;
}

function renderTimelineInteraction(module) {
  const points = module.interaction.data;

  return `
    <section class="interaction timeline-interaction reveal-on-scroll" aria-labelledby="${escapeHtml(module.id)}-interaction-title">
      <div class="interaction-intro">
        <h3 id="${escapeHtml(module.id)}-interaction-title">Move the memory</h3>
        <p>${escapeHtml(module.interaction.intro)}</p>
      </div>
      <div class="timeline-readout" aria-live="polite">
        <div>
          <span class="timeline-year" data-wwii-year>${points[0].year}</span>
          <span class="timeline-label">poll year</span>
        </div>
        <div>
          <span class="stat-number" data-wwii-usa>${points[0].usa}%</span>
          <span class="timeline-label">crediting USA</span>
        </div>
        <div>
          <span class="stat-number" data-wwii-ussr>${points[0].ussr}%</span>
          <span class="timeline-label">crediting USSR or Russia</span>
        </div>
      </div>
      <label class="sr-only" for="wwii-slider">Choose a year in the IFOP WWII memory polling series</label>
      <input
        id="wwii-slider"
        class="timeline-slider"
        type="range"
        min="0"
        max="${points.length - 1}"
        step="1"
        value="${state.wwiiPosition}"
        data-action="wwii-slider"
      >
      <div class="timeline-years" aria-hidden="true">
        ${points.map((point) => `<span>${point.year}</span>`).join("")}
      </div>
      <p class="source-inline">${escapeHtml(module.interaction.note)}</p>
      ${renderPollOverview(module)}
    </section>
  `;
}

function renderPollOverview(module) {
  const points = module.interaction.data;
  const series = [["usa", "USA"], ["ussr", "USSR or Russia"]];
  const open = Boolean(answers[module.id]);
  return `
    <div class="poll-overview" data-poll-overview>
      <button class="share-button" type="button" data-action="toggle-poll" aria-expanded="${open}" aria-controls="poll-panel">${pollToggleLabel(open)}</button>
      <div id="poll-panel" class="poll-panel" ${open ? "" : "hidden"}>
        <p class="poll-title">All five polls: share crediting each country</p>
        <p data-poll-own>${pollOwnAnswer(module.id)}</p>
        <div class="share-row" role="group" aria-label="Poll view">
          <button class="share-button" type="button" data-action="poll-view" data-view="chart" aria-pressed="true">Chart</button>
          <button class="share-button" type="button" data-action="poll-view" data-view="table" aria-pressed="false">Table</button>
        </div>
        <div class="poll-chart" data-poll-view="chart" aria-hidden="true">
          <p class="poll-legend">${series.map(([key, label]) => `<span class="poll-key poll-key--${key}">${label}</span>`).join("")}</p>
          ${points.map((point) => `
            <div class="poll-row">
              <span class="poll-year">${point.year}</span>
              <div>
                ${series.map(([key]) => `<span class="poll-bar poll-bar--${key}" style="--share: ${point[key]}%"><i></i><b>${point[key]}%</b></span>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
        <div data-poll-view="table" class="sr-only">
          <table class="poll-table">
            <caption>IFOP polls of French respondents</caption>
            <thead><tr><th scope="col">Year</th>${series.map(([, label]) => `<th scope="col">${label}</th>`).join("")}</tr></thead>
            <tbody>${points.map((point) => `<tr><th scope="row">${point.year}</th>${series.map(([key]) => `<td>${point[key]}%</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function pollOwnAnswer(id) {
  return answers[id] ? `Your first picture: ${escapeHtml(answerLabel(id))}` : "";
}

function pollToggleLabel(open) {
  return open ? "Hide chart & table" : "Show chart & table";
}

function setPollOpen(open) {
  const button = app.querySelector('[data-action="toggle-poll"]');
  if (!button) return;
  button.setAttribute("aria-expanded", String(open));
  button.textContent = pollToggleLabel(open);
  app.querySelector("#poll-panel").hidden = !open;
}

function setPollView(view) {
  app.querySelectorAll('[data-action="poll-view"]').forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  });
  const chart = app.querySelector('[data-poll-view="chart"]');
  const table = app.querySelector('[data-poll-view="table"]');
  chart.hidden = view !== "chart";
  table.classList.toggle("sr-only", view !== "table");
}

function getStoryShiftPoint(module, position = state.titanicStoryIndex) {
  const eras = module.interaction.eras;
  const index = Math.max(0, Math.min(eras.length - 1, Math.round(Number(position))));

  return {
    ...eras[index],
    index,
    progress: eras.length > 1 ? (index / (eras.length - 1)) * 100 : 0
  };
}

function renderStoryPanel(module) {
  const story = getStoryShiftPoint(module);

  return `
    <article class="story-panel story-panel--${escapeHtml(story.style)}" data-story-panel>
      <div class="story-panel-meta">
        <p class="story-era">${escapeHtml(story.era)}</p>
        <p class="story-artifact">${escapeHtml(story.artifact)}</p>
      </div>
      <p class="story-frame"><span>Frame:</span> ${escapeHtml(story.frame)}</p>
      <h4 class="story-headline">${escapeHtml(story.headline)}</h4>
      <p class="story-body">${escapeHtml(story.body)}</p>
    </article>
  `;
}

function renderStoryShiftInteraction(module) {
  const story = getStoryShiftPoint(module);
  const eras = module.interaction.eras;

  return `
    <section class="interaction story-shift reveal-on-scroll" aria-labelledby="${escapeHtml(module.id)}-interaction-title">
      <div class="interaction-intro">
        <h3 id="${escapeHtml(module.id)}-interaction-title">${escapeHtml(module.interaction.title)}</h3>
        <p>${escapeHtml(module.interaction.intro)}</p>
      </div>
      <div class="story-slider-wrap">
        <label class="sr-only" for="titanic-story-slider">Move through Titanic story eras</label>
        <input
          id="titanic-story-slider"
          class="story-slider"
          type="range"
          min="0"
          max="${eras.length - 1}"
          step="1"
          value="${state.titanicStoryIndex}"
          style="--story-progress: ${story.progress}%"
          data-action="titanic-story-slider"
          aria-label="Move through Titanic story eras"
          aria-valuetext="${escapeHtml(story.era)}"
        >
        <div class="story-ticks" aria-hidden="true">
          ${eras.map((era, index) => `
            <span class="${index === state.titanicStoryIndex ? "is-active" : ""}" data-story-tick="${index}">${escapeHtml(era.era)}</span>
          `).join("")}
        </div>
      </div>
      <div class="story-panels">
        <article class="story-fixed-panel">
          <p class="story-panel-label">${escapeHtml(module.interaction.fixedTitle)}</p>
          <ul>
            ${module.interaction.fixedItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
        <div class="story-changing-panel" aria-live="polite">
          <p class="story-panel-label">The frame</p>
          ${renderStoryPanel(module)}
        </div>
      </div>
    </section>
  `;
}

function renderHiddenTimelineInteraction(module) {
  return `
    <section class="interaction hidden-timeline-interaction reveal-on-scroll" aria-labelledby="${escapeHtml(module.id)}-interaction-title">
      <div class="interaction-intro">
        <h3 id="${escapeHtml(module.id)}-interaction-title">Click the banner</h3>
        <p>${escapeHtml(module.interaction.intro)}</p>
        ${module.interaction.instruction ? `<p>${escapeHtml(module.interaction.instruction)}</p>` : ""}
      </div>
      <button
        class="dark-age-bar ${state.hiddenTimelineOpen ? "is-open" : ""}"
        type="button"
        data-action="toggle-hidden-timeline"
        data-hidden-timeline-bar
        aria-controls="hidden-timeline-events"
        aria-expanded="${state.hiddenTimelineOpen ? "true" : "false"}"
      >
        <span>${escapeHtml(module.interaction.label)}</span>
      </button>
      <div id="hidden-timeline-events" class="hidden-events ${state.hiddenTimelineOpen ? "is-open" : ""}" data-hidden-events aria-hidden="${!state.hiddenTimelineOpen}">
        ${module.interaction.events.map((event) => `
          <article>
            <span>${escapeHtml(event.year)}</span>
            <h4>${escapeHtml(event.title)}</h4>
            <p>${escapeHtml(event.detail)}</p>
          </article>
        `).join("")}
      </div>
      <button class="share-button timeline-close" type="button" data-action="close-hidden-timeline" ${state.hiddenTimelineOpen ? "" : "hidden"}>Close timeline</button>
    </section>
  `;
}

function renderInteraction(module) {
  if (!module.interaction) return "";
  if (module.interaction.type === "layers") return renderLayerInteraction(module);
  if (module.interaction.type === "provenance") return renderProvenanceInteraction(module);
  if (module.interaction.type === "timeline") return renderTimelineInteraction(module);
  if (module.interaction.type === "storyShift") return renderStoryShiftInteraction(module);
  if (module.interaction.type === "hiddenTimeline") return renderHiddenTimelineInteraction(module);
  return "";
}

function renderSources(module) {
  return `
    <details class="sources reveal-on-scroll">
      <summary>Sources and image notes</summary>
      <ul>
        ${module.sources.map((source) => `
          <li>
            <a href="${escapeHtml(source.url)}">${escapeHtml(source.title)}</a>
            <span>${escapeHtml(source.note)}</span>
          </li>
        `).join("")}
      </ul>
    </details>
  `;
}

function readAnswers() {
  try {
    const saved = JSON.parse(localStorage.getItem(answersKey));
    return Object.fromEntries(Object.entries(saved || {}).filter(([id, option]) => isActiveAnswer(id, option)));
  } catch {
    return {};
  }
}

function isActiveAnswer(id, option) {
  return typeof option === "string" && Object.hasOwn(questions, id) &&
    Object.hasOwn(questions[id].options, option);
}

function configuredTotalsEndpoint() {
  const value = new URLSearchParams(location.search).get("totalsEndpoint") ||
    window.ASSUMPTIONS_CONFIG?.totalsEndpoint;
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value, location.href);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password
      ? url.href : null;
  } catch {
    return null;
  }
}

function renderTotals(id, record) {
  const target = app.querySelector(`[data-first-question="${id}"] [data-answer-totals]`);
  const options = Object.entries(questions[id].options);
  const counts = options.map(([option]) => record?.counts?.[option]);
  if (record?.available !== true || !Number.isSafeInteger(record.totalCount) ||
      record.totalCount < minThreshold || !counts.every((count) => Number.isSafeInteger(count) && count >= 0) ||
      counts.reduce((sum, count) => sum + count, 0) !== record.totalCount) {
    target.textContent = "Anonymous totals appear after at least 50 responses.";
    return;
  }
  target.innerHTML = `
    <p><strong>Anonymous totals · ${record.totalCount} responses</strong></p>
    <ul class="totals-bars">${options.map(([, label], index) => `<li>${escapeHtml(label)}: ${counts[index]}<span class="totals-bar" style="--share: ${(counts[index] / record.totalCount) * 100}%" aria-hidden="true"></span></li>`).join("")}</ul>
    <p>Readers are not a random sample.</p>
  `;
}

async function loadTotals(moduleId, optionId) {
  if (!totalsEndpoint) return;
  const generation = totalsGeneration;
  const ids = (moduleId ? [moduleId] : Object.keys(answers)).filter((id) => Object.hasOwn(builtInQuestions, id));
  if (!ids.length) return;
  const target = (id) => app.querySelector(`[data-first-question="${id}"] [data-answer-totals]`);
  ids.forEach((id) => { target(id).textContent = "Loading anonymous totals…"; });
  const requestOptions = {
    credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", signal: AbortSignal.timeout(6000)
  };
  try {
    const response = await fetch(totalsEndpoint, optionId !== undefined ? {
      ...requestOptions,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ moduleId, optionId })
    } : requestOptions);
    if (!response.ok) throw new Error("Totals unavailable");
    const data = await response.json();
    if (!data?.modules || data.minThreshold !== minThreshold) throw new Error("Invalid totals");
    if (generation === totalsGeneration) ids.forEach((id) => renderTotals(id, data.modules[id]));
  } catch {
    if (generation === totalsGeneration) ids.forEach((id) => {
      target(id).innerHTML = `<p>Anonymous totals are unavailable. Your answer is still here.</p>
        <button class="share-button" type="button" data-action="retry-totals">Retry</button>`;
    });
  }
}

function saveAnswers() {
  try {
    if (Object.keys(answers).length) localStorage.setItem(answersKey, JSON.stringify(answers));
    else localStorage.removeItem(answersKey);
    return true;
  } catch {
    return false;
  }
}

function answerLabel(id) {
  return questions[id].options[answers[id]] || "Not answered";
}

// With shared totals on, a second choice would be counted twice.
function canChange(id) {
  return Boolean(answers[id]) && !totalsEndpoint;
}

function renderFirstQuestion(id) {
  const { prompt, options } = questions[id];
  return `
    <section class="first-pictures-card" data-first-question="${escapeHtml(id)}" aria-label="First picture question, section ${activeModules.findIndex((module) => module.id === id) + 1}">
      <form data-answer-form ${answers[id] ? "hidden" : ""}>
        <fieldset>
          <legend>${escapeHtml(prompt)}</legend>
          ${totalsEndpoint && Object.hasOwn(builtInQuestions, id) ? '<p class="first-pictures-note">Anonymous totals are on. Tapping an answer sends only that choice to the configured totals server.</p>' : ""}
          <div class="first-picture-options">
            ${Object.entries(options).map(([optionId, label]) =>
              `<button type="submit" class="first-picture-option" name="option" value="${escapeHtml(optionId)}">${escapeHtml(label)}</button>`).join("")}
          </div>
        </fieldset>
      </form>
      <div class="own-answer">
        <p data-own-answer role="status" tabindex="-1">${answers[id] ? `Your answer: ${escapeHtml(answerLabel(id))}` : ""}</p>
        <button type="button" class="text-button" data-action="change-answer" ${canChange(id) ? "" : "hidden"}>Change</button>
      </div>
      <div data-answer-totals aria-live="polite"></div>
    </section>
  `;
}

function renderFirstPictures() {
  return `
    <section class="first-pictures-card" aria-labelledby="first-pictures-title">
      <h3 id="first-pictures-title">Your Five First Pictures</h3>
      <p class="first-pictures-note">${totalsEndpoint
        ? "Your summary stays on this device unless you share or export it. Anonymous totals are on: new choices for the original five modules also go to the configured totals server. Clearing this device does not remove counted responses."
        : "Your answers stay on this device unless you share or export them."}</p>
      <p class="answered-count" data-answered-count>${answeredCount()}</p>
      <dl class="first-pictures-list">
        ${activeModules.map(({ id, title }) => `
          <div class="${answers[id] ? "is-answered" : ""}"><dt><a href="#${escapeHtml(id)}" data-action="go-to" data-target="${escapeHtml(id)}">${escapeHtml(title)}</a></dt><dd data-summary-answer="${escapeHtml(id)}">${escapeHtml(answerLabel(id))}</dd></div>
        `).join("")}
      </dl>
      <div class="share-row" data-answer-actions ${Object.keys(answers).length ? "" : "hidden"}>
        <button class="share-button" type="button" data-action="copy-summary">Copy summary</button>
        ${navigator.share ? '<button class="share-button" type="button" data-action="share-summary">Share summary</button>' : ""}
        <button class="share-button" type="button" data-action="export-answers">Export my answers (JSON)</button>
        <button class="share-button" type="button" data-action="clear-answers">Clear my answers</button>
      </div>
      <p data-summary-status role="status"></p>
      <button class="share-button" type="button" data-action="undo-clear" hidden>Undo</button>
    </section>
  `;
}

function answeredCount() {
  return `${activeModules.filter(({ id }) => answers[id]).length} of ${activeModules.length} answered`;
}

function refreshAnswer(id, warning = "") {
  const section = app.querySelector(`[data-first-question="${id}"]`);
  const form = section.querySelector("form");
  form.hidden = Boolean(answers[id]);
  section.querySelector('[data-action="change-answer"]').hidden = !canChange(id);
  const ownAnswer = section.querySelector("[data-own-answer]");
  ownAnswer.textContent = answers[id] ? `Your answer: ${answerLabel(id)}${warning}` : "";
  const summary = app.querySelector(`[data-summary-answer="${id}"]`);
  summary.textContent = answerLabel(id);
  summary.parentElement.classList.toggle("is-answered", Boolean(answers[id]));
  app.querySelector("[data-answered-count]").textContent = answeredCount();
  app.querySelector("[data-answer-actions]").hidden = !Object.keys(answers).length;
  if (id === "wwii-memory") {
    const own = app.querySelector("[data-poll-own]");
    if (own) own.innerHTML = pollOwnAnswer(id);
    setPollOpen(Boolean(answers[id]));
  }
  return ownAnswer;
}

function answerExport() {
  return activeModules.map(({ id, title }) => ({
    moduleId: id,
    title,
    question: questions[id].prompt,
    optionId: answers[id] || null,
    answer: answers[id] ? answerLabel(id) : null
  }));
}

function summaryStatus(message) {
  app.querySelector("[data-summary-status]").textContent = message;
}

function summaryText() {
  return ["Your Five First Pictures", ...activeModules.map(({ id, title }) =>
    `${title}: ${answerLabel(id)}`), appUrl].join("\n");
}

async function shareSummary() {
  try {
    await navigator.share({ text: summaryText() });
    summaryStatus("Summary shared.");
  } catch (error) {
    if (error.name !== "AbortError") summaryStatus("Couldn’t share the summary. You can copy it instead.");
  }
}

async function copySummary() {
  try {
    await navigator.clipboard.writeText(summaryText());
    summaryStatus("Summary copied.");
  } catch {
    summaryStatus("Couldn’t copy the summary. You can export your answers instead.");
  }
}

let clearedAnswers = null;

function setUndo(previous) {
  clearedAnswers = previous;
  app.querySelector('[data-action="undo-clear"]').hidden = !previous;
}

function undoClear() {
  Object.assign(answers, clearedAnswers);
  const saved = saveAnswers();
  for (const { id } of activeModules) refreshAnswer(id);
  setUndo(null);
  loadTotals();
  summaryStatus(saved ? "Answers restored." : "Answers restored in this tab only.");
  app.querySelector('[data-action="clear-answers"]').focus();
}

function clearAnswers() {
  totalsGeneration++;
  const previous = Object.keys(answers).length ? { ...answers } : clearedAnswers;
  for (const { id } of activeModules) delete answers[id];
  const saved = saveAnswers();
  for (const { id } of activeModules) refreshAnswer(id);
  app.querySelectorAll("[data-answer-totals]").forEach((target) => { target.textContent = ""; });
  summaryStatus(saved ? "Answers cleared on this device." : "Answers cleared in this tab. Saved answers could not be removed.");
  setUndo(previous);
  app.querySelector('[data-action="undo-clear"]').focus();
}

function renderModule(module, index) {
  return `
    <section
      id="${escapeHtml(module.id)}"
      class="module-section"
      data-observed-section
      data-module-index="${index}"
      aria-labelledby="${escapeHtml(module.id)}-title"
    >
      <div class="module-inner">
        <p class="eyebrow">Section ${index + 1}</p>
        <h2 id="${escapeHtml(module.id)}-title">${escapeHtml(module.title)}</h2>
        ${module.status === "proposed" ? '<p class="first-pictures-note">Status: proposed / pending Greg’s approval</p>' : ""}
        ${renderFirstQuestion(module.id)}
        ${renderImage(module.image)}
        ${renderTextSections(module)}
        ${renderInteraction(module)}
        ${module.closingLine ? `<p class="closing-line reveal-on-scroll">${escapeHtml(module.closingLine)}</p>` : ""}
        ${renderSources(module)}
      </div>
    </section>
  `;
}

function renderFinal() {
  return `
    <section id="final" class="final-section" data-observed-section data-module-index="${activeModules.length}">
      <div class="final-inner reveal-on-scroll">
        <h2>${escapeHtml(finalPage.heading)}</h2>
        <div class="final-copy">
          ${finalPage.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
        </div>
        <div class="spine-lines">
          ${finalPage.closingLines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
        </div>
        ${renderFirstPictures()}
        <div class="final-actions" aria-label="Next steps">
          <a
            class="final-action primary"
            href="${escapeHtml(articleUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >Read the article</a>
          <a
            class="final-action secondary"
            href="${escapeHtml(subscribeUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >Subscribe</a>
        </div>
        <div class="final-share" aria-labelledby="final-share-label">
          <p class="final-share-label" id="final-share-label">Share</p>
          <div class="share-row">
            <a
              class="share-button"
              href="${escapeHtml(shareLinks.x)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
            >X</a>
            <a
              class="share-button"
              href="${escapeHtml(shareLinks.linkedIn)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="in — Share on LinkedIn"
            >in</a>
            <a
              class="share-button"
              href="${escapeHtml(shareLinks.facebook)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
            >f</a>
            <a
              class="share-button"
              href="${escapeHtml(shareLinks.email)}"
              aria-label="Share by email"
            >Email</a>
            <button
              class="share-button copy"
              type="button"
              data-action="copy-article-link"
              aria-label="Copy link to the article"
            >Copy link</button>
          </div>
        </div>
        <div>
          <button class="share-button" type="button" data-action="export-progress">Export my progress (JSON)</button>
          <p data-export-error role="alert" hidden>Progress couldn’t be exported. Try again.</p>
          <p><a href="teachers.html">Teacher’s Guide</a></p>
          <p data-room-status role="status" hidden></p>
        </div>
      </div>
    </section>
  `;
}

function render() {
  app.innerHTML = `
    <div class="essay-shell">
      ${renderCover()}
      ${renderTopbar()}
      <main>
        ${activeModules.map(renderModule).join("")}
        ${renderFinal()}
      </main>
    </div>
  `;

  updateCaveLayer(state.caveLayer);
  updateWwiiTimeline(state.wwiiPosition);
  updateProgress(state.activeModuleIndex);
  initializeImageFallbacks();
  initializeObservers();
  loadTotals();
  showRoomStatus();
  if (!initialHashHandled) {
    initialHashHandled = true;
    requestAnimationFrame(scrollToInitialHash);
  }
}

async function showRoomStatus() {
  const result = await window.AssumptionsRoomMode?.connectRoomMode({
    config: window.ASSUMPTIONS_CONFIG?.roomMode,
    search: location.search,
    client: window.ASSUMPTIONS_CONFIG?.roomClient
  });
  const messages = {
    invalid: "Enter a valid room code to join. You can still read the essay on your own.",
    unavailable: "Room mode is unavailable. You can still read the essay on your own.",
    joined: "Room joined."
  };
  if (!Object.hasOwn(messages, result)) return;
  const status = app.querySelector("[data-room-status]");
  status.hidden = false;
  status.textContent = messages[result];
}

function getCaveModule() {
  return modules.find((module) => module.id === "caves");
}

function getWwiiModule() {
  return modules.find((module) => module.id === "wwii-memory");
}

function getTitanicModule() {
  return modules.find((module) => module.id === "titanic");
}

function getRenaissanceModule() {
  return modules.find((module) => module.id === "renaissance");
}

function getLayerById(layerId) {
  const layers = getCaveModule().interaction.layers;
  return layers.find((layer) => layer.id === layerId) || layers[0];
}

function updateCaveLayer(layerId) {
  state.caveLayer = layerId;
  const layer = getLayerById(layerId);
  const overlays = app.querySelectorAll("[data-cave-overlay]");
  const caption = app.querySelector("[data-layer-caption]");

  app.querySelectorAll('[data-action="set-layer"]').forEach((button) => {
    const isActive = button.dataset.layer === layerId;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  overlays.forEach((overlay) => {
    const isActive = overlay.dataset.layer === layerId;
    overlay.classList.toggle("is-active", isActive);
    overlay.setAttribute("aria-hidden", String(!isActive));
  });

  if (caption) {
    caption.textContent = layer.caption;
  }
}

function advanceProvenance() {
  const west = modules.find((module) => module.id === "west");
  const item = west.interaction.items[state.provenanceIndex];
  const stage = app.querySelector("[data-provenance-stage]");
  const scrollLeft = window.scrollX;
  const scrollTop = window.scrollY;

  if (!state.revealedProvenance[item.id]) {
    state.revealedProvenance[item.id] = true;
  } else {
    state.provenanceIndex = (state.provenanceIndex + 1) % west.interaction.items.length;
  }

  if (stage) {
    const hadFocus = stage.contains(document.activeElement);
    stage.outerHTML = renderProvenanceStage(west);
    initializeImageFallbacks();
    if (hadFocus) app.querySelector('[data-action="advance-provenance"]').focus({ preventScroll: true });
    const status = app.querySelector("[data-provenance-status]");
    const copy = app.querySelector("[data-provenance-copy]");
    status.textContent = copy.querySelector("ul")?.innerText || copy.querySelector("h4").textContent;
    window.scrollTo(scrollLeft, scrollTop);
  }
}

function getTimelinePoint(position) {
  const points = getWwiiModule().interaction.data;
  const index = Math.max(0, Math.min(points.length - 1, Math.round(Number(position))));
  const point = points[index];

  return {
    ...point,
    index,
    progress: (index / (points.length - 1)) * 100
  };
}

function updateWwiiTimeline(position) {
  const values = getTimelinePoint(position);
  state.wwiiPosition = values.index;
  const slider = app.querySelector("[data-action='wwii-slider']");
  const year = app.querySelector("[data-wwii-year]");
  const usa = app.querySelector("[data-wwii-usa]");
  const ussr = app.querySelector("[data-wwii-ussr]");

  if (slider) {
    slider.value = state.wwiiPosition;
    slider.setAttribute("aria-valuetext", String(values.year));
    slider.style.setProperty("--slider-progress", `${values.progress}%`);
  }
  if (year) year.textContent = values.year;
  if (usa) usa.textContent = `${values.usa}%`;
  if (ussr) ussr.textContent = `${values.ussr}%`;
}

function setTitanicStory(index) {
  const titanic = getTitanicModule();
  const story = getStoryShiftPoint(titanic, index);
  const slider = app.querySelector("[data-action='titanic-story-slider']");
  const panel = app.querySelector("[data-story-panel]");
  const scrollLeft = window.scrollX;
  const scrollTop = window.scrollY;

  state.titanicStoryIndex = story.index;

  if (slider) {
    slider.value = state.titanicStoryIndex;
    slider.setAttribute("aria-valuetext", story.era);
    slider.style.setProperty("--story-progress", `${story.progress}%`);
  }

  app.querySelectorAll("[data-story-tick]").forEach((tick) => {
    tick.classList.toggle("is-active", Number(tick.dataset.storyTick) === state.titanicStoryIndex);
  });

  if (panel) {
    panel.outerHTML = renderStoryPanel(titanic);
    window.scrollTo(scrollLeft, scrollTop);
  }
}

function setHiddenTimeline(open) {
  state.hiddenTimelineOpen = open;
  const bar = app.querySelector("[data-hidden-timeline-bar]");
  const events = app.querySelector("[data-hidden-events]");

  if (bar) {
    bar.classList.toggle("is-open", open);
    bar.setAttribute("aria-expanded", String(open));
  }
  if (events) {
    events.classList.toggle("is-open", open);
    events.setAttribute("aria-hidden", String(!open));
  }
  const close = app.querySelector('[data-action="close-hidden-timeline"]');
  if (close) close.hidden = !open;
}

function closeHiddenTimeline() {
  setHiddenTimeline(false);
  app.querySelector("[data-hidden-timeline-bar]").focus();
}

async function copyArticleLink(button) {
  try {
    await navigator.clipboard.writeText(articleUrl);
    button.textContent = "Copied";
    button.setAttribute("aria-label", "Copied — copy link to the article");
    window.setTimeout(() => {
      button.textContent = "Copy link";
      button.setAttribute("aria-label", "Copy link to the article");
    }, 1500);
  } catch {
    window.prompt("Copy this link:", articleUrl);
  }
}

function downloadJson(filename, data) {
  const file = new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json" });
  const url = URL.createObjectURL(file);
  try {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

function exportProgress() {
  const error = app.querySelector("[data-export-error]");
  error.hidden = true;
  try {
    downloadJson("essay-progress.json", { ...state, answers: answerExport() });
  } catch {
    error.hidden = false;
  }
}

function updateOfflineStatus() {
  document.getElementById("offline-status").textContent = navigator.onLine
    ? ""
    : "You’re offline. Some images and external links may be unavailable.";
}

function goTo(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;

  history.pushState(null, "", `#${targetId}`);
  const heading = target.querySelector("h1, h2");
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  if (target.hasAttribute("data-module-index")) updateProgress(target.dataset.moduleIndex);
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
}

function scrollToInitialHash() {
  const targetId = window.location.hash.replace("#", "");
  if (!targetId) return;
  const target = document.getElementById(targetId);
  if (target) target.scrollIntoView({ block: "start" });
}

function updateProgress(index) {
  const normalizedIndex = Math.max(0, Math.min(activeModules.length, Number(index)));
  state.activeModuleIndex = normalizedIndex;
  const label = app.querySelector("[data-progress-label]");
  const activeModule = activeModules[normalizedIndex];

  if (label) {
    label.textContent = activeModule
      ? `Section ${normalizedIndex + 1} of ${activeModules.length}: ${activeModule.title}`
      : "Closing";
  }

  app.querySelectorAll("[data-progress-index]").forEach((step) => {
    const stepIndex = Number(step.dataset.progressIndex);
    step.classList.toggle("is-active", stepIndex === normalizedIndex);
    step.classList.toggle("is-past", stepIndex < normalizedIndex);
    if (stepIndex === normalizedIndex) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
}

function initializeImageFallbacks() {
  app.querySelectorAll("img[data-fallback]:not([data-fallback-ready])").forEach((image) => {
    image.dataset.fallbackReady = "";
    const useFallback = () => {
      image.src = image.dataset.fallback || fallbackImage;
    };
    if (image.complete && image.naturalWidth === 0) useFallback();
    else image.addEventListener("error", useFallback, { once: true });
  });
}

function syncProgressToScroll() {
  const sections = app.querySelectorAll("[data-observed-section]");
  const line = window.innerHeight * 0.4;
  let index = 0;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) index = Number(section.dataset.moduleIndex);
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) index = activeModules.length;
  if (index !== state.activeModuleIndex) updateProgress(index);
  const bar = app.querySelector("[data-reading-progress]");
  const range = document.documentElement.scrollHeight - window.innerHeight;
  if (bar) bar.style.transform = `scaleX(${range > 0 ? Math.min(1, window.scrollY / range) : 0})`;
}

let progressFrame = 0;

function scheduleProgressSync() {
  if (progressFrame) return;
  progressFrame = requestAnimationFrame(() => {
    progressFrame = 0;
    syncProgressToScroll();
  });
}

function initializeObservers() {
  const animatedItems = app.querySelectorAll(".reveal-on-scroll");
  window.addEventListener("scroll", scheduleProgressSync, { passive: true });
  window.addEventListener("resize", scheduleProgressSync);
  if (typeof window.ResizeObserver === "function") {
    new window.ResizeObserver(scheduleProgressSync).observe(document.body);
  } else {
    app.addEventListener("toggle", scheduleProgressSync, true);
    app.addEventListener("click", scheduleProgressSync);
  }
  scheduleProgressSync();

  if (typeof window.IntersectionObserver !== "function") {
    animatedItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const animationObserver = new window.IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          animationObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.14 }
  );

  animatedItems.forEach((item) => animationObserver.observe(item));
}

app.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  const action = actionTarget.dataset.action;
  if (actionTarget.matches("a") && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) return;
  if (action === "go-to") {
    event.preventDefault();
    goTo(actionTarget.dataset.target);
  }
  if (action === "set-layer") {
    updateCaveLayer(actionTarget.dataset.layer);
  }
  if (action === "advance-provenance") {
    advanceProvenance();
  }
  if (action === "toggle-hidden-timeline") {
    setHiddenTimeline(true);
  }
  if (action === "close-hidden-timeline") closeHiddenTimeline();
  if (action === "toggle-poll") setPollOpen(actionTarget.getAttribute("aria-expanded") !== "true");
  if (action === "poll-view") setPollView(actionTarget.dataset.view);
  if (action === "share-summary") shareSummary();
  if (action === "undo-clear") undoClear();
  if (action === "copy-article-link") {
    copyArticleLink(actionTarget);
  }
  if (action === "export-progress") exportProgress();
  if (action === "copy-summary") copySummary();
  if (action === "clear-answers") clearAnswers();
  if (action === "change-answer") {
    const id = actionTarget.closest("[data-first-question]").dataset.firstQuestion;
    const previous = answers[id];
    delete answers[id];
    saveAnswers();
    refreshAnswer(id);
    app.querySelector(`[data-first-question="${id}"] [value="${previous}"]`).focus({ preventScroll: true });
  }
  if (action === "retry-totals") {
    const section = actionTarget.closest("[data-first-question]");
    if (actionTarget === document.activeElement) section.querySelector("[data-own-answer]").focus({ preventScroll: true });
    loadTotals(section.dataset.firstQuestion);
  }
  if (action === "export-answers") {
    try {
      downloadJson("essay-answers.json", { answers: answerExport() });
      summaryStatus("Answers exported.");
    } catch {
      summaryStatus("Answers couldn’t be exported. Try again.");
    }
  }
});

app.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-answer-form]");
  if (!form) return;
  event.preventDefault();
  const id = form.closest("[data-first-question]").dataset.firstQuestion;
  const option = event.submitter?.value;
  if (answers[id] || !isActiveAnswer(id, option)) return;
  answers[id] = option;
  const saved = saveAnswers();
  setUndo(null);
  refreshAnswer(id, saved ? "" : " (Saved in this tab only.)").focus({ preventScroll: true });
  loadTotals(id, option);
});

app.addEventListener("input", (event) => {
  const wwiiSlider = event.target.closest("[data-action='wwii-slider']");
  if (wwiiSlider) updateWwiiTimeline(wwiiSlider.value);

  const titanicStorySlider = event.target.closest("[data-action='titanic-story-slider']");
  if (titanicStorySlider) setTitanicStory(titanicStorySlider.value);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.hiddenTimelineOpen && event.target.closest(".hidden-timeline-interaction")) {
    closeHiddenTimeline();
    return;
  }
  const layerControls = event.target.closest(".layer-controls");
  if (!layerControls) return;

  const buttons = [...layerControls.querySelectorAll("[data-layer]")];
  const currentIndex = buttons.findIndex((button) => button.dataset.layer === state.caveLayer);
  let nextIndex = currentIndex;

  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % buttons.length;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    nextIndex = currentIndex <= 0 ? buttons.length - 1 : currentIndex - 1;
  } else {
    return;
  }

  event.preventDefault();
  buttons[nextIndex].focus();
  updateCaveLayer(buttons[nextIndex].dataset.layer);
});

window.addEventListener("hashchange", () => {
  const targetId = window.location.hash.replace("#", "");
  const index = activeModules.findIndex((module) => module.id === targetId);
  if (index >= 0) updateProgress(index);
  if (targetId === "final") updateProgress(activeModules.length);
});

window.addEventListener("online", updateOfflineStatus);
window.addEventListener("offline", updateOfflineStatus);
updateOfflineStatus();
try {
  render();
} catch {
  document.getElementById("app-error").hidden = false;
}
