Portfolio Generator Hackathon App
Descrizione

Questa applicazione permette agli utenti di generare un portfolio professionale personalizzato basato sui propri dati (nome, cognome, email, telefono), ruolo e caratteristiche personali. L’utente può compilare un modulo specifico (per i developer: personalità, linguaggi e quiz numerico).

L’app invia i dati a un LLM locale (ad esempio GPT4All con modello LLaMA) per generare automaticamente il contenuto del portfolio in quattro sezioni:

Profilo introduttivo

Esperienze professionali

Competenze tecniche

Obiettivi professionali

Il risultato viene visualizzato in una pagina web elegante, pronta per essere letta o condivisa.

Tecnologie utilizzate

Next.js 13+ (app directory)

React + TypeScript

CSS Module per Custom Select

GPT4All (LLaMA) locale per generazione automatica del portfolio

Installazione

Clonare il repository

git clone https://github.com/tuo-username/portfolio-hackathon.git
cd portfolio-hackathon


Installare le dipendenze

npm install


o

yarn install


Installare e configurare GPT4All con modello LLaMA

Scaricare GPT4All: https://gpt4all.io/

Scaricare un modello compatibile LLaMA (es. ggml-model-q4_0.bin)

Avviare GPT4All in locale sulla porta 5000:

gpt4all-lora --model percorso_al_modello/ggml-model-q4_0.bin --host 127.0.0.1 --port 5000

Avvio dell’app

Avviare Next.js in modalità sviluppo:

npm run dev


Aprire il browser su: http://localhost:3000

La pagina principale mostrerà un modulo step-by-step:

Come usare l’app

Step 1: Inserimento dati

Compilare nome, cognome, email e numero di telefono.

Step 2: Selezione ruolo

Per ora disponibile solo “Developer”.

Gli altri ruoli mostrano un alert “non disponibile per il momento”.

Step 3: Modulo Developer

Selezionare la personalità tramite la Custom Select con tooltip.

Selezionare i linguaggi di programmazione tramite checkbox.

Rispondere al quiz numerico (esempio: 2,4,6, ?).

Step 4: Generazione portfolio

L’app invia i dati al modello GPT4All locale (LLaMA) per generare automaticamente il portfolio diviso in 4 sezioni.

Il risultato appare direttamente in pagina, stilizzato e pronto da leggere.

Struttura dei file principali
app/
├─ component/
│  ├─ CustomSelect.tsx           # Select personalizzata con tooltip
│  └─ customerSelect.module.css
├─ api/
│  └─ generate/route.ts          # Endpoint API per chiamare GPT4All locale
├─ page.tsx                      # Pagina principale Home con step 1-4
├─ page.css                      # Stili generali dell’app