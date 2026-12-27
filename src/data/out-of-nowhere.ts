import { asset } from "@/lib/site";

/**
 * Data for "Out of Nowhere". Update progress numbers here; the project page,
 * the project/character landing cards, and the character page all read from it.
 */
export const outOfNowhere = {
  title: "Out of Nowhere",
  genre: "Fantasy Novel",
  summary:
    "A fantasy novel following a young scholar in over her head and a magic academy professor facing the return of one of his greatest students... turned murderer.",
  projectPath: "/projects/fantasy-novel",
  charactersPath: "/characters/fantasy-novel",

  firstDraft: {
    wordCount: 134675,
    targetWordCount: 120000,
    started: "May 2024",
  },

  developmentalEditingOne: {
    currentChapter: 75,
    totalChapters: 66,
    started: "July 2025",
  },

  developmentalEditingTwo: {
    currentChapter: 13,
    totalChapters: 75,
    started: "December 2026",
  },

  characters: [
    {
      name: "Kate",
      role: "The Student",
      description:
        "A young scholar whose ambition leads her into a world of danger and discovery. She wants acceptance, but she's forced to cross the line.",
      imageSrc: asset("/characters/Kate.webp"),
      imageAlt: "Kate, a determined student, in a character portrait",
    },
    {
      name: "Luko",
      role: "The Professor / The Lord of Illusion",
      description:
        "A respected professor at the magic academy whose greatest student returns with deadly intent. He's dutiful but petty, protective but strict, and forced to face the hardest decision of his life.",
      imageSrc: asset("/characters/Luko.webp"),
      imageAlt: "Luko, a distinguished professor, in a character portrait",
    },
    {
      name: "Nikolas",
      role: "The Mentor / The Lord of the Dead",
      description:
        "Wholesome at times and frightening at others. Nikolas is deeply entangled with Luko and his former student. He's the greatest protector the city has left, but he's haunted... and afraid to admit that he might not be enough to save them.",
      imageSrc: asset("/characters/Nikolas.webp"),
      imageAlt: "Nikolas, the Lord of the Dead, in a detailed character portrait",
    },
  ],
};
