import { generateJson } from './services/gemini.js';
import { extractResumeText } from './services/resume.js';
import { withSteelPage } from './services/steel.js';
import { z } from 'zod';

const RESUME_PROMPT = (text) => `
You are a resume parser. Extract structured information from the resume text below.

Return JSON with these fields:
- "skills": array of technical skills (strings)
- "experienceYears": number (estimated total years of experience)
- "role": primary job title (string)
- "preferredCountries": array of country codes (e.g. ["US", "UK"])
- "industries": array of industries (strings)

Resume text:
"""
${text}
"""
`;

const QUERY_PROMPT = (profile) => `
You are a job-search strategist. Given this candidate profile, generate 3 Google search queries to find startups in the US or UK with fewer than 50 employees that are likely hiring for the candidate's skills.

Candidate profile:
- Skills: ${profile.skills.join(', ')}
- Role: ${profile.role}
- Experience: ${profile.experienceYears} years
- Industries: ${profile.industries.join(', ')}

Return JSON: { "queries": ["query1", "query2", "query3"] }
Make queries target sites like Wellfound, LinkedIn, Crunchbase, or company career pages.
`;

const EXTRACT_PROMPT = (pageText) => `
Extract company information from the search results page text below.
Only include companies that are likely based in the US or UK and appear to have fewer than 50 employees.

Return JSON:
{
  "companies": [
    {
      "name": "Company name",
      "website": "https://...",
      "location": "City, Country",
      "employeeRange": "e.g. 10-50",
      "hiring": true,
      "snippet": "short reason why this looks relevant"
    }
  ]
}
If no relevant companies are found, return { "companies": [] }.

Page text:
"""
${pageText}
"""
`;

const profileSchema = z.object({
  skills: z.array(z.string()),
  experienceYears: z.number(),
  role: z.string(),
  preferredCountries: z.array(z.string()),
  industries: z.array(z.string()),
});

const querySchema = z.object({ queries: z.array(z.string()).length(3) });

const companySchema = z.object({
  companies: z.array(
    z.object({
      name: z.string(),
      website: z.string().optional(),
      location: z.string().optional(),
      employeeRange: z.string().optional(),
      hiring: z.boolean().optional(),
      snippet: z.string().optional(),
    })
  ),
});

export async function findCompanies(resumePath) {
  const resumeText = await extractResumeText(resumePath);
  const profile = profileSchema.parse(await generateJson(RESUME_PROMPT(resumeText)));

  const { queries } = querySchema.parse(await generateJson(QUERY_PROMPT(profile)));

  const allCompanies = [];
  for (const query of queries) {
    const pageText = await withSteelPage(async (page) => {
      const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
      await page.goto(url, { timeout: 60000 });
      await page.waitForTimeout(2000);
      return page.innerText('body');
    });

    if (!pageText) continue;

    const result = companySchema.parse(
      await generateJson(EXTRACT_PROMPT(pageText.slice(0, 12000)))
    );
    allCompanies.push(...result.companies);
  }

  const seen = new Set();
  return allCompanies.filter((c) => {
    const key = c.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
