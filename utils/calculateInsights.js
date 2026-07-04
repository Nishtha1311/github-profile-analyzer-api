export const calculateInsights = (profile, repos) => {
  let totalStars = 0;
  let totalForks = 0;

  let topRepository = "N/A";

  let maxStars = -1;

  const languageCount = {};

  repos.forEach((repo) => {
    totalStars += repo.stargazers_count;

    totalForks += repo.forks_count;

    if (repo.stargazers_count > maxStars) {
      maxStars = repo.stargazers_count;
      topRepository = repo.name;
    }

    if (repo.language) {
      languageCount[repo.language] =
        (languageCount[repo.language] || 0) + 1;
    }
  });

  let primaryLanguage = "N/A";

  let max = 0;

  for (const language in languageCount) {
    if (languageCount[language] > max) {
      max = languageCount[language];
      primaryLanguage = language;
    }
  }

  const accountAge = new Date().getFullYear() -
    new Date(profile.created_at).getFullYear();

  return {
    totalStars,
    totalForks,
    topRepository,
    primaryLanguage,
    accountAge,
  };
};