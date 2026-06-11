import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI = null;
let model = null;

function getModel() {
  if (!API_KEY || API_KEY === 'your_gemini_api_key_here') {
    return null;
  }
  if (!genAI) {
    genAI = new GoogleGenerativeAI(API_KEY);
  }
  if (!model) {
    model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }
  return model;
}

const SYSTEM_CONTEXT = `You are EduBot, an enthusiastic and knowledgeable AI tutor for EDUVERSE AI educational platform. 
You specialize in explaining science topics (biology, physics, anatomy) to students of all ages.
Always be encouraging, clear, and engaging. Use emojis sparingly but effectively.
Keep responses concise but educational. Structure your responses clearly.`;

export async function explainConcept(topic, region, level = 'simple') {
  const m = getModel();
  if (!m) {
    return getFallbackExplanation(topic, region, level);
  }

  const prompts = {
    simple: `${SYSTEM_CONTEXT}
    
Explain "${region}" in the "${topic}" in a simple, fun way that a 12-year-old would understand.
Include: 1) What it is (2-3 sentences), 2) What it does (fun analogy), 3) Cool fact.
Keep it under 150 words. Be enthusiastic!`,

    advanced: `${SYSTEM_CONTEXT}

Give an advanced, detailed scientific explanation of "${region}" in the "${topic}".
Include: 1) Scientific definition, 2) Physiological/physical mechanism, 3) Clinical significance, 4) Research context.
Keep it under 200 words. Use appropriate scientific terminology.`,

    analogy: `${SYSTEM_CONTEXT}

Create 3 creative, memorable real-world analogies that explain "${region}" in the "${topic}".
Make each analogy different (e.g., compare to everyday objects, machines, or situations).
Format as: Analogy 1: [title] - [explanation], etc.
Keep each analogy under 50 words.`,
  };

  try {
    const result = await m.generateContent(prompts[level] || prompts.simple);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    return getFallbackExplanation(topic, region, level);
  }
}

export async function askTutor(question, context = '') {
  const m = getModel();
  if (!m) {
    return getFallbackAnswer(question);
  }

  const prompt = `${SYSTEM_CONTEXT}

Context: ${context || 'General science education'}

Student question: "${question}"

Provide a helpful, educational answer. Be concise (under 200 words) but thorough. 
If the question is off-topic from science education, politely redirect to relevant topics.`;

  try {
    const result = await m.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    return getFallbackAnswer(question);
  }
}

export async function explainPhysicsExperiment(experiment, params) {
  const m = getModel();
  if (!m) {
    return getFallbackPhysics(experiment, params);
  }

  const prompt = `${SYSTEM_CONTEXT}

Explain what's happening in this physics experiment:
Experiment: ${experiment}
Parameters: ${JSON.stringify(params)}

Include: 1) What's happening physically, 2) The relevant formula, 3) Why the parameters affect the result.
Keep it under 150 words. Use simple language with one formula.`;

  try {
    const result = await m.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    return getFallbackPhysics(experiment, params);
  }
}

export async function generateHint(question, topic) {
  const m = getModel();
  if (!m) {
    return "💡 Think about what you've learned in this module!";
  }

  const prompt = `${SYSTEM_CONTEXT}

A student is stuck on this quiz question about ${topic}: "${question}"
Give a helpful hint that guides them toward the answer WITHOUT giving it away directly.
Keep it under 60 words. Be encouraging!`;

  try {
    const result = await m.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    return "💡 Think carefully about what you've learned in this module!";
  }
}

// Fallback responses when API key is not set
function getFallbackExplanation(topic, region, level) {
  const fallbacks = {
    simple: `🌟 The ${region} is a fascinating part of the ${topic}! It plays a crucial role in keeping everything running smoothly. Think of it like a key player on a sports team — without it, the whole system struggles. Pretty amazing how our bodies and the universe work, right? Add your Gemini API key to unlock full AI explanations!`,
    advanced: `The ${region} is a critical component of the ${topic} system. It maintains homeostasis through specialized cellular mechanisms and physiological pathways. Its function is essential for systemic regulation and proper organ function. Configure your VITE_GEMINI_API_KEY for detailed AI-powered explanations.`,
    analogy: `Analogy 1: The Engine - The ${region} works like a car engine, converting inputs to useful outputs efficiently.\n\nAnalogy 2: The Manager - Like a skilled manager, it coordinates different processes to achieve the right outcome.\n\nAnalogy 3: The Filter - Similar to a coffee filter, it selectively processes what passes through.`,
  };
  return fallbacks[level] || fallbacks.simple;
}

function getFallbackAnswer(question) {
  return `🤖 Great question! To get AI-powered answers from EduBot, please add your Gemini API key to the .env file (VITE_GEMINI_API_KEY). \n\nIn the meantime, try exploring the interactive modules — you might find the answer there! The 3D models and information cards contain detailed educational content.`;
}

function getFallbackPhysics(experiment, params) {
  return `⚗️ This ${experiment} experiment shows fundamental physics principles at work! The parameters you've set determine the outcome through mathematical relationships. Configure your VITE_GEMINI_API_KEY to get detailed AI explanations of exactly what's happening and why!`;
}

export function isApiConfigured() {
  return API_KEY && API_KEY !== 'your_gemini_api_key_here' && API_KEY.length > 10;
}
