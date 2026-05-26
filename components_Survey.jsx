'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import './Survey.css';

const QUESTIONS = [
  {
    id: 1,
    text: '¿Cuál es tu color favorito?',
    options: ['Rojo', 'Azul', 'Verde', 'Amarillo']
  },
  {
    id: 2,
    text: '¿Prefieres café o té?',
    options: ['Café', 'Té', 'Ambos', 'Ninguno']
  },
  {
    id: 3,
    text: '¿Eres madrugador o trasnochador?',
    options: ['Madrugador', 'Trasnochador', 'Intermedio', 'No importa']
  },
  {
    id: 4,
    text: '¿Cuál es tu estación favorita?',
    options: ['Primavera', 'Verano', 'Otoño', 'Invierno']
  },
  {
    id: 5,
    text: '¿Prefieres montaña o playa?',
    options: ['Montaña', 'Playa', 'Ciudad', 'Bosque']
  }
];

export default function Survey({ userId }) {
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadResponses();
  }, [userId]);

  const loadResponses = async () => {
    try {
      const docRef = doc(db, 'surveys', userId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setResponses(docSnap.data().responses || {});
      }
    } catch (error) {
      console.error('Error loading responses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (questionId, answer) => {
    const updatedResponses = {
      ...responses,
      [questionId]: answer
    };
    
    setResponses(updatedResponses);
    setSaved(false);

    try {
      const docRef = doc(db, 'surveys', userId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        await updateDoc(docRef, {
          responses: updatedResponses,
          lastUpdated: new Date().toISOString()
        });
      } else {
        await setDoc(docRef, {
          responses: updatedResponses,
          createdAt: new Date().toISOString(),
          lastUpdated: new Date().toISOString()
        });
      }
      
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Error saving response:', error);
    }
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  const completedCount = Object.keys(responses).length;
  const progress = (completedCount / QUESTIONS.length) * 100;

  return (
    <div className="survey-container">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="progress-text">{completedCount} de {QUESTIONS.length} respondidas</p>

      <div className="questions-grid">
        {QUESTIONS.map((question) => (
          <div key={question.id} className="question-card">
            <h3>{question.text}</h3>
            <div className="options">
              {question.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(question.id, option)}
                  className={`option-btn ${responses[question.id] === option ? 'selected' : ''}`}
                >
                  {option}
                  {responses[question.id] === option && <span className="checkmark">✓</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {saved && (
        <div className="save-notification">
          ✓ Guardado automáticamente
        </div>
      )}

      {completedCount === QUESTIONS.length && (
        <div className="completion-message">
          ✓ ¡Encuesta completada!
        </div>
      )}
    </div>
  );
}
