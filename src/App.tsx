import { useState, useEffect } from 'react';
import { ExpertEngine } from './lib/engine';

function App() {
  const [engine] = useState(new ExpertEngine());
  const [knowledge, setKnowledge] = useState<any>(null);
  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";

  useEffect(() => {
    // Portfolio Context: Tell the AI who you are and what this project is
    setKnowledge({ 
      id: "portfolio-kb", 
      content: `This Expert.ai system was developed by an AI Engineer. 
                Technical Stack: React, Vite, TypeScript, and Google Gemini 3 Flash.
                Features: Decoupled architecture, environment-based security, and grounded AI responses.
                Goal: To demonstrate professional-grade AI integration for potential clients.` 
    });
  }, []);

  useEffect(() => {
    if (knowledge && apiKey) {
      engine.initialize(apiKey, knowledge);
    }
  }, [knowledge, apiKey, engine]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();

    // --- THE FIX: EMPTY INPUT STRESS TEST ---
    // This prevents the function from running if the user hasn't typed anything.
    if (!userInput.trim()) {
      return; 
    }

    setLoading(true);
    setResponse("The Expert is analyzing...");
    
    try {
      const res = await engine.ask(userInput);
      setResponse(res);
    } catch (err) {
      setResponse("System Error: Could not reach the Expert Engine.");
    } finally {
      setLoading(false);
      setUserInput(""); // Clear input after success
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#0f172a', 
      color: '#f8fafc', 
      minHeight: '100vh', 
      padding: '40px', 
      fontFamily: 'system-ui, -apple-system, sans-serif' 
    }}>
      <header style={{ maxWidth: '700px', margin: '0 auto 50px', textAlign: 'left' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#38bdf8', marginBottom: '10px' }}>Expert.ai Engine</h1>
        <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '20px', backgroundColor: '#1e293b', fontSize: '0.8rem', color: '#94a3b8', border: '1px solid #334155' }}>
          Portfolio Project v1.0
        </div>
      </header>

      <main style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ 
          backgroundColor: '#1e293b', 
          padding: '30px', 
          borderRadius: '16px', 
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
          border: '1px solid #334155' 
        }}>
          <form onSubmit={handleAsk} style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
            <input 
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask me about this system..."
              style={{ 
                flex: 1, 
                padding: '14px', 
                borderRadius: '8px', 
                border: '1px solid #334155', 
                backgroundColor: '#0f172a', 
                color: 'white',
                outline: 'none',
                fontSize: '1rem'
              }}
            />
            <button 
              type="submit" 
              disabled={loading || !userInput.trim()}
              style={{ 
                padding: '0 24px', 
                borderRadius: '8px', 
                backgroundColor: loading || !userInput.trim() ? '#475569' : '#38bdf8', 
                color: '#0f172a', 
                fontWeight: 'bold', 
                border: 'none', 
                cursor: loading || !userInput.trim() ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {loading ? "..." : "Ask"}
            </button>
          </form>

          <div style={{ textAlign: 'left', borderTop: '1px solid #334155', paddingTop: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: loading ? '#f59e0b' : '#10b981' }}></div>
              <small style={{ color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>
                Engine Output
              </small>
            </div>
            <p style={{ lineHeight: '1.7', color: '#cbd5e1', fontSize: '1.05rem', minHeight: '60px' }}>
              {response || "System standby. I am ready to answer questions about the architecture and capabilities of this AI project."}
            </p>
          </div>
        </div>
      </main>

      <footer style={{ marginTop: '60px', opacity: 0.5, fontSize: '0.9rem' }}>
        Built with Google Gemini 3 Flash & TypeScript
      </footer>
    </div>
  );
}

export default App;