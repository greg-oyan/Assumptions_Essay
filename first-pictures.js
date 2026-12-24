(function () {
  const questions = {
    caves: {
      prompt: "Who do you first picture painting the cave wall?",
      options: {
        hunters: "Hunters",
        families: "Families",
        ritual: "People preparing a ritual",
        unsure: "I’m not sure"
      }
    },
    west: {
      prompt: "What do you first picture when you think of the Wild West?",
      options: {
        outlaws: "Outlaws and gunfights",
        cowboys: "Cowboys and cattle drives",
        town: "A busy frontier town",
        unsure: "I’m not sure"
      }
    },
    "wwii-memory": {
      prompt: "Which country comes to mind first when you think of Germany’s defeat in World War II?",
      options: {
        usa: "United States",
        ussr: "Soviet Union",
        uk: "United Kingdom",
        other: "Another country or not sure"
      }
    },
    titanic: {
      prompt: "What comes to mind first when you picture Titanic?",
      options: {
        iceberg: "The iceberg",
        lifeboats: "The lifeboats",
        film: "A scene from a film",
        luxury: "The ship’s luxury"
      }
    },
    renaissance: {
      prompt: "What do you first picture when you think of the Renaissance?",
      options: {
        artists: "Painters and their workshops",
        books: "Books and new ideas",
        cities: "Growing cities",
        unsure: "I’m not sure"
      }
    }
  };
  const minThreshold = 50;

  function isAnswer(moduleId, optionId) {
    return typeof moduleId === "string" && typeof optionId === "string" &&
      Object.hasOwn(questions, moduleId) && Object.hasOwn(questions[moduleId].options, optionId);
  }

  const data = { questions, minThreshold, isAnswer };
  if (typeof module === "object" && module.exports) module.exports = data;
  else window.AssumptionsFirstPictures = data;
})();
