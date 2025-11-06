'use client';

import { useEffect, useState } from 'react';
import { ListManager } from '../components/ListManager';
import { FlashcardForm } from '../components/FlashcardForm';
import { FlashcardList } from '../components/FlashcardList';
import { StudyMode } from '../components/StudyMode';
import { useFlashcardStore } from '../stores/flashcardStore';
import { Toaster } from 'react-hot-toast';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'manage' | 'study' | 'cards'>('manage');
  const { loadFromLocalStorage, currentListId } = useFlashcardStore();

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 transition-colors duration-200">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            Flashcard Study
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Crie, estude e gerencie seus flashcards de forma eficiente
          </p>
        </header>

        {/* Navigation */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
          <button
            onClick={() => setActiveTab('manage')}
            className={`flex-1 py-3 font-medium ${
              activeTab === 'manage'
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            Gerenciar Listas
          </button>
          <button
            onClick={() => setActiveTab('cards')}
            className={`flex-1 py-3 font-medium ${
              activeTab === 'cards'
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
            disabled={!currentListId}
          >
            Flashcards
          </button>
          <button
            onClick={() => setActiveTab('study')}
            className={`flex-1 py-3 font-medium ${
              activeTab === 'study'
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
            disabled={!currentListId}
          >
            Estudar
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'manage' && <ListManager setActiveTab={setActiveTab} />}
          
          {activeTab === 'cards' && currentListId && (
            <>
              <FlashcardForm />
              <FlashcardList />
            </>
          )}
          
          {activeTab === 'study' && currentListId && <StudyMode />}
          
          {!currentListId && (activeTab === 'cards' || activeTab === 'study') && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
              <p className="text-gray-500 dark:text-gray-400">
                Selecione uma lista primeiro na aba "Gerenciar Listas"
              </p>
            </div>
          )}
        </div>
      </div>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1f2937',
            color: '#fff',
          },
        }}
      />
    </div>
  );
}