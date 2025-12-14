// app/api/generate/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const data = await req.json();
        const { nome, cognome, email, telefono, role, personality, languages, numberQuiz } = data;

        // Prompt principale: introduzione del portfolio
        const mainPrompt = `
Crea un testo introduttivo professionale e chiaro per un portfolio di un developer:

Nome: ${nome}
Cognome: ${cognome}
Email: ${email}
Telefono: ${telefono}
Ruolo: ${role}
Personalità: ${personality}
Linguaggi: ${languages.join(', ')}
Quiz numerico: ${numberQuiz}

Solo testo coerente, senza JSON o elenchi.
`;

        // Prompt aggiuntivi: tre domande specifiche
        const questionPrompts = [
            `1️⃣ Esperienze: Descrivi brevemente le principali esperienze lavorative o progetti rilevanti per questo candidato. Rispondi solo con il contenuto relativo.`,

            `2️⃣ Competenze tecniche: Elenca e descrivi le competenze tecniche del candidato basate su linguaggi, personalità e quiz. Solo contenuto concreto, chiaro e professionale.`,

            `3️⃣ Obiettivi professionali: Scrivi gli obiettivi e aspirazioni future del candidato. Solo contenuto coerente, senza informazioni extra.`
        ];

        // Funzione helper per chiamare LLM
        const callLLM = async (prompt: string) => {
            const res = await fetch('http://127.0.0.1:5000/v1/completions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'Llama 3.2 3B Instruct',
                    prompt,
                    max_tokens: 400,
                    temperature: 0.3
                })
            });
            const llmData = await res.json();
            return llmData.choices?.[0]?.text?.trim() || '';
        };

        // Chiamata LLM principale
        const intro = await callLLM(mainPrompt);

        // Chiamate LLM per le 3 domande
        const sections = [];
        for (const qPrompt of questionPrompts) {
            sections.push(await callLLM(`${mainPrompt}\n\n${qPrompt}`));
        }

        return NextResponse.json({ intro, sections });

    } catch (err: any) {
        return NextResponse.json({ error: 'Errore chiamata LLM', details: err.message }, { status: 500 });
    }
}