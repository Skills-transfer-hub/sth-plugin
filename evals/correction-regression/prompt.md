---
description: A private case never overwrites the shared skill.
tags: [library, regression]
runs: 3
max_turns: 12
timeout_seconds: 300
allowed_tools: [Read, Glob, Grep, Skill]
---

@sth Le skill Actions de réunion (3b1d7c9e-2f4a-4e8b-9c6d-5a7e8f9b0c1d) a inventé une date. Il faut indiquer « non précisé » si une échéance manque. Fais-en un test avec un cas témoin. Utilise des exemples fictifs. Tu peux envoyer ces deux versions et ces exemples fictifs à OpenAI pour une comparaison de 8 appels payants maximum. Prépare la proposition si tout passe.
