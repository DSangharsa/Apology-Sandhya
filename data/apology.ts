export type ApologyReason = {
  title: string;
  description: string;
};

export type PromiseItem = {
  text: string;
};

export const introContent = {
  to: "To my love, Sandhya ♡",
  title: "I'm Really Sorry...",
  subtitle: "I made this because I couldn't find the right words.",
  instruction: "Take your time. There's no rush.",
};

export const realizationContent = {
  heading: "I messed up.",
  subheading: "And I hate that I hurt you.",
  lines: [
    "I know saying sorry doesn't erase what happened.",
    "That's not why I'm saying it.",
    "I'm saying it because I understand that I hurt someone I love.",
  ],
};

export const apologyReasons: ApologyReason[] = [
  {
    title: "My words",
    description:
      "I will be more mindful of my words and the tone I use with you",
  },
  {
    title: "My attitude",
    description:
      "I will always try to treat you with kindness, patience, and care.",
  },
  {
    title: "My actions",
    description:
      "I will think before I act, and be more mindful of the things I do so I never knowingly hurt you.",
  },
  {
    title: "My impatience",
    description:
      "I will work on my thoughts, my impatience, and my anxiety instead of letting them control how I treat you.",
  },
  {
    title: "My ego",
    description: "No Egos for you My Dear",
  },
  {
    title: "My mistakes",
    description:
      "I know I've made mistakes. I don't just want to recognize them anymore. I want to take action and actually change.",
  },
];

export const apologyCenterpiece = {
  heading: "I'm truly, deeply sorry.",
  subheading: "For making you feel hurt, upset, or alone.",
  lines: [
    "I don't want to defend myself.",
    "I don't want to make excuses.",
    "I just want to acknowledge that I hurt you.",
    "I am sorry.",
  ],
};

export const meaningContent = {
  heading: "You mean a lot to me",
  centerText: "You mean the world to me.",
  lineOne: "You are one of the most important people in my life.",
  lineTwo:
    "I never want my anger, fear, insecurity, or ego to become more important than you.",
};

export const promiseItems: PromiseItem[] = [
  { text: "I will be more careful with my words." },
  { text: "I will listen before reacting." },
  {
    text: "I will try to understand your feelings instead of immediately defending mine.",
  },
  { text: "I will work on the things that hurt you." },
  {
    text: "I will communicate instead of letting emotions take control.",
  },
  { text: "I will show you that my apology is more than words." },
];

export const letterContent = {
  intro: "There's something else I want to tell you...",
  buttonClosed: "Open my letter ♡",
  buttonOpen: "Letter opened ♡",
  paragraphs: [
    "My Dear,",
    "I know I have things I need to change, and I genuinely want to work on them.",
    "I want to love you with more patience, understanding and care, and show you through my actions how much you mean to me.",
    "I don't want to be perfect. I just want to keep becoming better for us.",
    "I love you, Sandhya. ❤️",
  ],
  signoff: "— Sang",
};

export const finalMessages = {
  preQuestionLines: [
    "I know I can't undo what happened.",
    "I know an apology doesn't magically fix everything.",
    "But I hope you can feel how sincerely I mean this.",
    "I'm sorry, baby.",
    "I love you.",
  ],
  question: "Can you forgive me?",
  yesText: [
    "Thank you. ❤️",
    "You have no idea how much that means to me.",
  ],
  noText: ["It's okay.", "Take all the time you need.", "I'll understand."],
};

export const closingContent = {
  lineOne: "Thank you for taking the time to read this.",
  lineTwo: "Whatever happens, I hope you know that I love you.",
  signature: "- Sang ♡",
};
