'use client';

import React, { useState } from 'react';
import { Flashcard } from '../types/flashcard';
import { useFlashcardStore } from '../stores/flashcardStore';
import toast from 'react-hot-toast';

interface FlashcardItemProps {
  flashcard: Flashcard;
}

export const FlashcardItem: React.FC<FlashcardItemProps> = ({ flashcard }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [front, setFront] = useState(flashcard.front);
  const [back, setBack] = useState(flashcard.back);
  
  const { updateFlashcard, deleteFlashcard } = useFlashcardStore();

  const handleSave = () => {
    if (front.trim() && back.trim()) {
      updateFlashcard(flashcard.id, front.trim(), back.trim());
      setIsEditing(false);
      toast.success('Flashcard atualizado com sucesso!');
    } else {
      toast.error('Preencha ambos os campos!');
    }
  };

  const handleCancel = () => {
    setFront(flashcard.front);
    setBack(flashcard.back);
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteFlashcard(flashcard.id);
    toast.success('Flashcard excluído com sucesso!');
  };

  const statusColors = {
    0: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    1: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    2: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    3: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm transition-colors duration-200">
      {isEditing ? (
        <div className="space-y-3">
          <textarea
            value={front}
            onChange={(e) => setFront(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg"
            rows={2}
          />
          <textarea
            value={back}
            onChange={(e) => setBack(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg"
            rows={2}
          />
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-green-500 text-white py-1 px-3 rounded text-sm hover:bg-green-600 transition-colors duration-200"
            >
              Salvar
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-500 text-white py-1 px-3 rounded text-sm hover:bg-gray-600 transition-colors duration-200"
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <p className="font-medium text-gray-900 dark:text-white text-lg">{flashcard.front}</p>
              <p className="text-gray-600 dark:text-gray-300 mt-1 text-lg">{flashcard.back}</p>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[flashcard.status]}`}>
              Nível {flashcard.status}
            </span>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 bg-blue-500 text-white py-1 px-3 rounded text-sm hover:bg-blue-600 transition-colors duration-200"
            >
              Editar
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-500 text-white py-1 px-3 rounded text-sm hover:bg-red-600 transition-colors duration-200"
            >
              Excluir
            </button>
          </div>
        </div>
      )}
    </div>
  );
};