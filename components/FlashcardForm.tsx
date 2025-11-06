'use client';

import React, { useState } from 'react';
import { useFlashcardStore } from '../stores/flashcardStore';
import toast from 'react-hot-toast';

export const FlashcardForm: React.FC = () => {
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  
  const { currentListId, addFlashcard } = useFlashcardStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (front.trim() && back.trim()) {
      addFlashcard(front.trim(), back.trim());
      setFront('');
      setBack('');
      toast.success('Flashcard adicionado com sucesso!');
    } else {
      toast.error('Preencha ambos os campos!');
    }
  };

  if (!currentListId) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors duration-200">
        <p className="text-gray-500 dark:text-gray-400 text-center">
          Selecione uma lista para adicionar flashcards
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors duration-200">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Adicionar Flashcard</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Frente (Pergunta/Termo)
          </label>
          <textarea
            value={front}
            onChange={(e) => setFront(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg"
            rows={3}
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Verso (Resposta/Definição)
          </label>
          <textarea
            value={back}
            onChange={(e) => setBack(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg"
            rows={3}
            required
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors duration-200"
        >
          Adicionar Flashcard
        </button>
      </form>
    </div>
  );
};