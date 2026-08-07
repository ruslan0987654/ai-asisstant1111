const {GoogleGenAI} =require("@google/genai")

const ai = new GoogleGenAI({
     apiKey : process.env.GEMINI_API_KEY,
})

async function generateCodeWithAi(codeData) {
   const {code} = codeData
    const prompt = `
 Review ONLY the following code snippet.

${code}

The snippet may be incomplete.
Never assume missing code is an error.
Review only the code that is shown.

Start by explaining what this snippet does in 1-2 sentences.

Then:

- Critical Issues (only if they actually break the code)
- Logic Issues (only if important)
- Important Improvements (optional)

Rules:
- Do not rewrite the whole snippet.
- Show only the corrected lines if a fix is needed.
- Ignore formatting preferences.
- Ignore missing surrounding code.
- If the snippet is correct, simply say so.
- Keep the entire response under 150 words unless there is a critical issue.`

const respon = await ai.models.generateContent({
     model :"gemini-flash-latest",
        contents :prompt,
})
return respon.text
}


async function generateInterviewAi(interviewData) {
      const { role, level, count } = interviewData;
    const prompt = `
    Generate ${count} interview questions for a ${level} ${role}.
    Return only questions.
    Do not write answers.
    `
    const respon = await ai.models.generateContent({
        model :"gemini-flash-latest",
        contents :prompt,
    })
    return respon.text
}

async function generateResumeWithAi(resumeData) {
   const prompt = `
You are a professional resume writer and ATS optimization expert.

Your task is to create a complete, modern, ATS-friendly resume.

Rules:
- Use ONLY the information provided below.
- Do NOT use placeholders like [Your Name], [Company], or [Project].
- If any information is missing, simply skip that section.
- Write in a professional tone.
- Make the resume clean and well structured.
- Use Markdown headings.
- Add a Professional Summary.
- Add Skills.
- Add Experience.
- Add Projects.
- Add Education.
- Do not explain anything outside the resume.

Candidate Information

Name: ${resumeData.name}

Profession:
${resumeData.profession}

Skills:
${resumeData.skills}

Experience:
${resumeData.experience}

Projects:
${resumeData.projects}

Education:
${resumeData.education}
`;
    const response = await ai.models.generateContent({
        model :"gemini-flash-latest",
        contents :prompt,
    });
    return response.text
   /*  const models = await ai.models.list(

    )
    console.log(models)
    return "ok" */
}
/* async function generatesuggestion() {
    const prompt = `You are an AI career mentor.

Generate exactly 3 practical career improvement suggestions for a software developer.

Rules:
- Return exactly 3 suggestions.
- Each suggestion must be 1-2 sentences.
- Keep each suggestion under 30 words.
- Focus on programming, interviews, resumes, coding skills, GitHub, portfolio, problem-solving, and career growth.
- Make the suggestions actionable.

Output format:
- Return ONLY ONE valid JSON array.
- Do not wrap the array inside another array.
- Do not repeat the array.
- Do not add explanations or markdown.
- Do not use code fences.
- The response must look exactly like this:

[
  "Suggestion 1",
  "Suggestion 2",
  "Suggestion 3"
]`
    const respon = await ai.models.generateContent({
     model :"gemini-flash-latest",
        contents :prompt,
})
console.log("Gemini cavabı:");
console.log(respon.text);
return  JSON.parse(respon.text);
} */
module.exports={
    generateResumeWithAi,
    generateInterviewAi,
    generateCodeWithAi,
   /*  generatesuggestion */
}