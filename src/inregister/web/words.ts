/* Written out by InRegisterAi from the definition. Do not edit. Change the definition and run generate again. */

/** Every key of the shared words. */
export type WordKey = "card.logo" | "card.viewDetails" | "caseStudies.number" | "caseStudies.title" | "constraint.at-least" | "constraint.at-most" | "constraint.digits" | "constraint.email" | "constraint.file-size" | "constraint.file-type" | "constraint.matches" | "constraint.max-length" | "constraint.min-length" | "constraint.not-below" | "constraint.not-past" | "constraint.open-day" | "constraint.required" | "constraint.url" | "format.missing" | "format.ordinal" | "format.quarter" | "links.github" | "links.linkedin" | "links.newWindow" | "links.resume" | "modal.challenge" | "modal.close" | "modal.live" | "modal.results" | "modal.sections" | "modal.solution" | "modal.source" | "notFound.title" | "page.loading" | "profile.bio" | "profile.headshot" | "profile.name" | "profile.role" | "resume.dates" | "resume.datesPresent" | "resume.degree.ba" | "resume.degree.ma" | "resume.download" | "resume.education" | "resume.email" | "resume.experience" | "resume.jobHeading" | "resume.phone" | "resume.references" | "resume.separator" | "resume.skills" | "resume.skillsUsed" | "resume.softSkills" | "resume.technology" | "sideQuests.intro" | "sideQuests.number" | "sideQuests.title" | "site.description" | "site.title" | "workSamples.number" | "workSamples.title";
/** Every language the definition has. */
export type Language = "en";

type Forms = Readonly<Partial<Record<Intl.LDMLPluralRule, string>>>;
const DEFAULT_LANGUAGE: Language = "en";
const WORDS: Readonly<Record<Language, Readonly<Record<string, string | Forms>>>> = {
  "en": {
    "notFound.title": "404 – Page not found",
    "site.title": "JC Kirwan — Senior Software Engineer",
    "site.description": "JC Kirwan is a senior software engineer with 12+ years building web software, design systems and React platforms. See case studies, work samples and a resume.",
    "profile.name": "JC Kirwan",
    "profile.role": "Senior Software Engineer",
    "profile.headshot": "jc headshot",
    "profile.bio": "I'm a senior software engineer with 12+ years designing, building, and shipping web software — including 8 years building design systems and React component libraries across four organizations. I currently lead the frontend of Tradify's migration from a legacy AngularJS monolith to a React 19 micro-frontend platform, where I built the design system from the ground up and champion AI-assisted engineering practice across the organization. I bring technical depth, architectural vision, and proven leadership to teams that care about craft.",
    "links.linkedin": "LinkedIn",
    "links.github": "GitHub",
    "links.resume": "Resume",
    "caseStudies.title": "Case Studies",
    "workSamples.title": "Work Samples",
    "sideQuests.title": "Side Quests",
    "sideQuests.intro": "Personal projects built outside of work, told the same way as the case studies: the problem, what I built, and where it landed.",
    "card.viewDetails": "View details",
    "card.logo": "Company logo",
    "modal.close": "Close",
    "modal.sections": "Case study sections",
    "modal.challenge": "Challenge",
    "modal.solution": "Solution",
    "modal.results": "Results",
    "modal.live": "View the live project",
    "modal.source": "View the source",
    "resume.skills": "Skills Summary",
    "resume.technology": "Technology:",
    "resume.softSkills": "Soft Skills:",
    "resume.experience": "Relevant Work Experience",
    "resume.skillsUsed": "Skills Utilized:",
    "resume.education": "Education",
    "resume.degree.ma": "MA, Mass Communication, University of Florida, August 2005",
    "resume.degree.ba": "BA, English, University of Florida, December 2000",
    "resume.references": "References",
    "caseStudies.number": "01",
    "workSamples.number": "02",
    "sideQuests.number": "03",
    "resume.email": "jckirwan@gmail.com",
    "resume.download": "Download the resume",
    "resume.separator": "|",
    "resume.jobHeading": "{title} - {organization}",
    "resume.dates": "{start} - {end}",
    "resume.datesPresent": "{start} - Present",
    "links.newWindow": "(opens in a new tab)",
    "resume.phone": "| 352.256.4157",
    "page.loading": "Loading the work",
    "format.missing": "Not known",
    "format.ordinal": {
      "one": "{count}st",
      "two": "{count}nd",
      "few": "{count}rd",
      "other": "{count}th"
    },
    "format.quarter": "Q{quarter} {year}",
    "constraint.required": "Fill in this field.",
    "constraint.min-length": {
      "one": "Type at least {length} character.",
      "other": "Type at least {length} characters."
    },
    "constraint.max-length": {
      "one": "Type at most {length} character.",
      "other": "Type at most {length} characters."
    },
    "constraint.digits": "Use digits only.",
    "constraint.email": "Type an email address, such as name@example.com.",
    "constraint.url": "Type a web address, such as https://example.com.",
    "constraint.at-least": "The least allowed is {min}.",
    "constraint.at-most": "The most allowed is {max}.",
    "constraint.not-past": "Choose today or a later day.",
    "constraint.matches": "These two do not match.",
    "constraint.not-below": "This cannot be less or earlier than the other value.",
    "constraint.open-day": "This day is closed.",
    "constraint.file-type": "This kind of file is not accepted.",
    "constraint.file-size": "This file is too large."
  }
};

let current: Language = DEFAULT_LANGUAGE;

/** Sets the language `word()` reads from now on. */
export function setLanguage(language: Language): void {
  current = language;
}

/**
 * The words for a key, in the language set with `setLanguage`, or the default language when that one lacks the key.
 * `{name}` is filled from `values`. A word with number forms picks its form from `values.count` with the language's plural rules.
 */
export function word(key: WordKey, values: Readonly<Record<string, string | number>> = {}): string {
  const found = WORDS[current][key] ?? WORDS[DEFAULT_LANGUAGE][key];
  let text = '';
  if (typeof found === 'string') text = found;
  else if (found !== undefined) {
    const count = typeof values['count'] === 'number' ? values['count'] : 0;
    text = found[new Intl.PluralRules(current).select(count)] ?? found.other ?? '';
  }
  return text.replace(/\{(\w+)\}/g, (all, name: string) => (values[name] === undefined ? all : String(values[name])));
}
