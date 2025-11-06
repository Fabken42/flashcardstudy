'use client';

import React from 'react';
import { useFlashcardStore } from '../stores/flashcardStore';
import { FlashcardItem } from './FlashcardItem';

export const FlashcardList: React.FC = () => {
  const { flashcards, currentListId, lists } = useFlashcardStore();
  
  const currentList = lists.find(list => list.id === currentListId);
  const currentFlashcards = flashcards.filter(card => card.listId === currentListId);

  if (!currentListId) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-200">
        <p className="text-gray-500 dark:text-gray-400 text-center">
          Selecione uma lista para ver os flashcards
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Flashcards - {currentList?.name}
        </h2>
        <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
          {currentFlashcards.length} / 200
        </span>
      </div>
      
      {currentFlashcards.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
          Nenhum flashcard nesta lista. Adicione o primeiro flashcard!
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {currentFlashcards.map((flashcard) => (
            <FlashcardItem key={flashcard.id} flashcard={flashcard} />
          ))}
        </div>
      )}
    </div>
  );
};