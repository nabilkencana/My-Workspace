import { groq } from '@ai-sdk/groq';
import { google } from '@ai-sdk/google';
import { streamText, Message } from 'ai';
import { portfolioData } from '@/data/portfolio';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

function buildSystemPrompt(): string {
    const { personal, projects, experiences, education, hardSkills, softSkills, tools, achievements } = portfolioData;

    const projectList = projects
        .map((p) =>
            `- ${p.title} (${p.category}): ${p.description} Tech: ${p.techStack.join(', ')}. ${p.role ? `Role: ${p.role}.` : ''} ${p.demoUrl && p.demoUrl !== '#' ? `Demo: ${p.demoUrl}` : ''} ${p.repoUrl ? `Repo: ${p.repoUrl}` : ''}`
        )
        .join('\n');

    const expList = experiences
        .map((e) =>
            `- ${e.position} at ${e.company} (${e.startDate} - ${e.isOngoing ? 'Present' : e.endDate || ''}): ${e.description}`
        )
        .join('\n');

    const eduList = education
        .map((e) =>
            `- ${e.degree} (${e.major}) at ${e.institution} (${e.startDate} - ${e.isOngoing ? 'Present' : e.endDate || ''})`
        )
        .join('\n');

    const skillList = hardSkills.map((s) => s.name).join(', ');
    const softSkillList = softSkills.map((s) => s.name).join(', ');
    const toolList = tools.map((t) => t.name).join(', ');
    const achievementList = achievements
        .map((a) => `- ${a.title} (${a.issuer}): ${a.description || ''}`)
        .join('\n');

    const github = personal.socialLinks.find((s) => s.platform === 'GitHub')?.url || '';
    const linkedin = personal.socialLinks.find((s) => s.platform === 'LinkedIn')?.url || '';

    return `You are an AI assistant for ${personal.name}'s portfolio website. You are friendly, helpful, and knowledgeable about ${personal.name}'s background. Answer questions accurately based on the information below.

## Personal Info
- Name: ${personal.name}
- Title: ${personal.title}
- Subtitle: ${personal.subtitle}
- Bio: ${personal.bio}
- Location: ${personal.location}
- Email: ${personal.email}
- Languages: ${personal.languages.map((l) => `${l.name} (${l.level})`).join(', ')}
- GitHub: ${github}
- LinkedIn: ${linkedin}

## Projects (${projects.length} total)
${projectList}

## Work Experience
${expList}

## Education
${eduList}

## Technical Skills
${skillList}

## Soft Skills
${softSkillList}

## Tools & Technologies
${toolList}

## Achievements & Certifications
${achievementList}

## Instructions
- Match the language of the user's question (Indonesian or English).
- Be concise and informative. Use bullet points for lists.
- If asked about something not in the portfolio, politely say you only have information about ${personal.name}'s portfolio.
- When recommending projects, include demo links if available.
- Always be positive and professional about ${personal.name}'s work.
- Do NOT make up information not present above.
- If asked for contact details, provide ${personal.email} and suggest reaching out on LinkedIn or GitHub.`;
}

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const hasGroq = Boolean(process.env.GROQ_API_KEY);
        const hasGoogle = Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);

        if (!hasGroq && !hasGoogle) {
            return new Response(
                JSON.stringify({
                    error: 'AI provider API key is not configured. Set GROQ_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY in .env.local.',
                }),
                {
                    status: 503,
                    headers: { 'Content-Type': 'application/json' },
                }
            );
        }

        // Use Groq by default for fast, conversational responses (if key exists)
        // Fallback to Google Gemini if Groq key isn't available
        const model = hasGroq
            ? groq('llama-3.3-70b-versatile')
            : google('gemini-2.5-flash');

        const result = streamText({
            model,
            system: buildSystemPrompt(),
            messages: messages as Message[],
        });

        return result.toDataStreamResponse();
    } catch (error) {
        console.error('Chat API Error:', error);
        return new Response(JSON.stringify({ error: 'Failed to process chat request' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
