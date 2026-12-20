const { fetchRepos } = require('./fetchRepos');
const { classifyRepos } = require('./classify');
const { scanStubs } = require('./scanStubs');

async function getRepositoryReport(login, { reportYear = 2026, fetchImpl, signal } = {}) {
  const retrieval = await fetchRepos(login, { fetchImpl, signal });
  const report = classifyRepos(retrieval, { reportYear, login });
  return {
    ...report,
    searchAllowlist: retrieval.repositories
      .map((repository) => repository.full_name)
      .sort(compareText)
  };
}

function compareText(left, right) {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

module.exports = { getRepositoryReport, scanStubs };
