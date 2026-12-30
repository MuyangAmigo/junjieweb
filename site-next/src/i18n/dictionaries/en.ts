const dict = {
  nav: {
    home: "Home",
    about: "About",
    work: "Work",
    posts: "Posts",
  },
  home: {
    heroHeading: "Developer tools for 1M+ engineers",
    heroSubtitle:
      "Senior Product Manager at Microsoft CoreAI. Former Apple software engineer building AI and Microsoft 365 extensions for VS Code.",
    exploreWork: "View projects",
    readResume: "Read resume",
    totalInstalls: "Total installs",
    peakUsers: "Peak monthly users",
    toolkitsShipped: "Toolkits shipped",
    selectedWork: "Selected work",
    viewAllProjects: "View all projects",
    recentWriting: "Recent writing",
    viewAllPosts: "View all posts",
    aiToolkitSummary:
      "Model catalog, agent builder, debugger, and cloud deployment inside VS Code.",
    m365ToolkitSummary:
      "Project scaffolding, authentication, local debugging, and deployment for Teams, Copilot, and Outlook agents.",
  },
  about: {
    title: "About",
    introduction: "Overview",
    workExperience: "Experience",
    education: "Education",
    technicalSkills: "Skills",
    writing: "Writing",
    sendEmail: "Send email",
    gpa: "GPA",
  },
  work: {
    projects: "Projects",
    subtitle: "Case studies from Microsoft CoreAI and Microsoft 365 developer tools",
    allProjects: "All projects",
    relatedProjects: "Other project",
    problemStatement: "Problem",
    userPersonas: "Users",
    userJourney: "Workflow",
    userStories: "User stories",
    features: "Features",
    technicalArchitecture: "Architecture",
    primaryUser: "Primary user",
    secondaryUser: "Secondary user",
    additionalUser: "Additional user",
    challenge: "Challenge",
    installInVsCode: "Install in VS Code",
    viewSource: "View source on GitHub",
  },
  posts: {
    title: "Posts",
    subtitle: "Articles published on Microsoft developer blogs",
    latest: "Latest",
    allTags: "All",
    filterByTag: "Filter posts by topic",
    noMatchingPosts: "No posts match this filter",
    noMatchingDetail: "No article has the tag \"{tag}\". Reset the filter to view all posts.",
    clearFilter: "Clear filter",
    tableTitle: "Title",
    tableTag: "Category",
    tableDate: "Date",
    allPosts: "All posts",
    tags: {
      Release: "Release",
      Feature: "Feature",
      Tutorial: "Tutorial",
      Integration: "Integration",
      Announcement: "Announcement",
    },
  },
  common: {
    backToHome: "Back to home",
    skipToContent: "Skip to content",
    appearanceAndLanguage: "Theme and language",
    language: "Language",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    githubProfile: "GitHub profile",
    linkedinProfile: "LinkedIn profile",
    scrollToTop: "Back to top",
  },
};

type DeepStringify<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepStringify<T[K]>;
};

export type Dictionary = DeepStringify<typeof dict>;
export default dict as Dictionary;
