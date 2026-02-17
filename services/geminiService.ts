
import { GoogleGenAI, Modality } from "@google/genai";

export const analyzeStrategicDecision = async (prompt: string, context: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `
      Contexto de la Agencia: ${JSON.stringify(context)}
      Petición del Manager: ${prompt}
      
      Actúa como el Executive Manager Orchestrator. 
      Analiza la viabilidad, el ROI proyectado, el riesgo legal y la coherencia estratégica.
      Responde de forma estructurada y ejecutiva.
    `,
    config: {
      thinkingConfig: { thinkingBudget: 32768 }
    }
  });
  return response.text;
};

export const simulateTourFinance = async (artistName: string, cities: string[], technicalRider: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `
      Actúa como FinanceAgent especializado en la industria musical.
      Realiza un balance financiero proyectado para una gira.
      
      ARTISTA: ${artistName}
      RUTA: ${cities.join(', ')}
      NIVEL TÉCNICO: ${technicalRider}
      
      Considera costos de transporte (Van 15pax, Diesel, Casetas), alojamiento (3* staff, 4* artista), viáticos y producción local.
      Devuelve un desglose de gastos estimados, ingresos sugeridos (fee) y ROI proyectado.
      Responde de forma ejecutiva y estructurada con Markdown.
    `,
    config: {
      thinkingConfig: { thinkingBudget: 15000 }
    }
  });
  return response.text;
};

export const scoutFestivalCalls = async (category: string, scope: string, genres: string[], useThinking: boolean = false) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const categoryPrompts: Record<string, string> = {
    'festivals': 'FESTIVALES PRIVADOS Y CIRCUITOS COMERCIALES. Enfócate en lineups, fechas de aplicación y perfiles de talento.',
    'calls': 'CONVOCATORIAS ABIERTAS PARA ARTISTAS (Showcases, Mercados, Ferias). Enfócate en fechas límite y beneficios.',
    'culture_offices': 'OFICINAS DE CULTURA Y CONVOCATORIAS GUBERNAMENTALES/MUNICIPALES. Enfócate en Secretarías de Cultura y fondos públicos.',
    'grants': 'FONDOS DE FINANCIAMIENTO Y BECAS (Tipo FONCA, Ibermúsicas, Arts Council). Enfócate en becas de gira y producción.',
    'legal_ip': 'OFICINAS DE PROPIEDAD INTELECTUAL Y REGISTRO (Tipo IMPI, INDAUTOR, WIPO). Enfócate en periodos de registro y protección de marca.',
  };

  const model = useThinking ? 'gemini-3-pro-preview' : 'gemini-2.5-flash-lite-latest';
  const config: any = useThinking ? { thinkingConfig: { thinkingBudget: 32768 } } : {};

  const response = await ai.models.generateContent({
    model: model,
    contents: `
      Actúa como Strategic Scout Agent especializado en la industria musical. 
      Tu misión es realizar un rastreo estratégico de oportunidades de alto impacto.
      
      CRITERIO TEMPORAL CRÍTICO: Busca información actualizada para el año 2026 en adelante. Si no hay fechas confirmadas para 2026, utiliza ciclos históricos para proyectar convocatorias anuales que abrirán en ese periodo.
      
      CATEGORÍA DE BÚSQUEDA: ${categoryPrompts[category] || 'Oportunidades generales'}
      ALCANCE GEOGRÁFICO: ${scope === 'national' ? 'NACIONAL (Enfocado en México y LATAM)' : 'GLOBAL (Internacional: USA, Europa, Asia, etc.)'}
      GÉNEROS DE INTERÉS: ${genres.join(', ')}
      
      REGLAS DEL REPORTE:
      1. Solo incluye información RELEVANTE para una agencia de management profesional enfocada en 2026.
      2. REQUISITO OBLIGATORIO: Para cada oportunidad, debes incluir el ENLACE (URL) oficial y, si está disponible, un CORREO ELECTRÓNICO de contacto.
      3. Indica claramente la FECHA LÍMITE (estimada o confirmada para 2026).
      4. Organiza la información en una tabla o lista estructurada con Markdown.
      5. Añade una breve "Nota de Inteligencia" sobre por qué esta oportunidad es clave para el roster.
      
      Responde de forma ejecutiva.
    `,
    config: config
  });
  return response.text;
};

export const detectLegalRedFlags = async (contractText: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `
      Actúa como LegalAgent Senior especializado en la industria musical.
      Analiza el siguiente extracto o descripción de contrato:
      
      "${contractText}"
      
      Busca específicamente RED FLAGS en:
      - Comisiones abusivas (>20% en management o >15% en booking).
      - Cláusulas de salida (inexistentes o excesivamente difíciles).
      - Propiedad Intelectual (cesión perpetua de másters o publishing).
      - Territorios ambiguos ("Universo" vs regiones específicas).
      - Duración excesiva sin hitos de desempeño.
      
      Devuelve un reporte de Semáforo (Verde/Amarillo/Rojo) con una lista de puntos críticos.
    `,
    config: {
      thinkingConfig: { thinkingBudget: 15000 }
    }
  });
  return response.text;
};

export const generateSpeech = async (text: string, voice: string = 'Kore') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voice },
        },
      },
    },
  });
  return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
};
