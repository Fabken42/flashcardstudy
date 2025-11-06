'use client';

import React, { useState, useEffect } from 'react';
import { useFlashcardStore } from '../stores/flashcardStore';
import toast from 'react-hot-toast';

export const StudyMode: React.FC = () => {
    const [isStudying, setIsStudying] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);
    const [studyFlashcards, setStudyFlashcards] = useState<any[]>([]);
    const [isFlipping, setIsFlipping] = useState(false);

    const { flashcards, currentListId, answerFlashcard, lists } = useFlashcardStore();

    const currentList = lists.find(list => list.id === currentListId);
    const currentListFlashcards = flashcards.filter(card => card.listId === currentListId);

    const startStudy = () => {
        if (currentListFlashcards.length === 0) {
            toast.error('Não há flashcards para estudar nesta lista!');
            return;
        }

        // Shuffle flashcards
        const shuffled = [...currentListFlashcards].sort(() => Math.random() - 0.5);
        setStudyFlashcards(shuffled);
        setCurrentIndex(0);
        setShowAnswer(false);
        setIsStudying(true);
    };

    const handleAnswer = (correct: boolean) => {
        if (studyFlashcards.length === 0) return;

        const currentCard = studyFlashcards[currentIndex];
        answerFlashcard(currentCard.id, correct);

        if (currentIndex < studyFlashcards.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setShowAnswer(false);
        } else {
            // Finished all cards
            setIsStudying(false);
            toast.success('Parabéns! Você completou todos os flashcards! 🎊');
        }
    };

    const handleCardClick = () => {
        if (!isFlipping) {
            setIsFlipping(true);
            setTimeout(() => {
                setShowAnswer(!showAnswer);
                setIsFlipping(false);
            }, 150);
        }
    };

    const getProgress = () => {
        if (studyFlashcards.length === 0) return 0;
        return ((currentIndex + 1) / studyFlashcards.length) * 100;
    };

    if (!currentListId) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors duration-200">
                <p className="text-gray-500 dark:text-gray-400 text-center">
                    Selecione uma lista para estudar
                </p>
            </div>
        );
    }

    if (!isStudying) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors duration-200">
                <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Modo de Estudo</h2>
                <div className="text-center space-y-4">
                    <p className="text-gray-600 dark:text-gray-300">
                        Estude os flashcards da lista <strong className="text-blue-600 dark:text-blue-400">{currentList?.name}</strong>
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {currentListFlashcards.length} flashcards disponíveis
                    </p>
                    <button
                        onClick={startStudy}
                        className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors duration-200 text-lg font-medium"
                    >
                        Iniciar Estudo
                    </button>
                </div>
            </div>
        );
    }

    const currentCard = studyFlashcards[currentIndex];

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors duration-200">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Modo de Estudo</h2>
                <button
                    onClick={() => setIsStudying(false)}
                    className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200"
                >
                    Sair
                </button>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
                <div
                    className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${getProgress()}%` }}
                ></div>
            </div>

            <div className="text-center mb-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                    {currentIndex + 1} de {studyFlashcards.length}
                </span>
            </div>

            {/* Flashcard */}
            <div
                className={`bg-gray-50 dark:bg-gray-700 rounded-lg p-8 mb-6 min-h-[300px] flex items-center justify-center cursor-pointer transition-all duration-300 ${isFlipping ? 'scale-95 opacity-80' : 'scale-100 opacity-100'
                    }`}
                onClick={handleCardClick}
            >
                <div className="text-center">
                    <h3 className={`text-2xl font-semibold mb-4 transition-all duration-300 text-gray-800 dark:text-white
                        }`}>
                        {showAnswer ? currentCard.back : currentCard.front}
                    </h3>
                    <p className="text-blue-500 dark:text-blue-400 text-sm mt-4">
                        {showAnswer ? 'Clique para ver a pergunta' : 'Clique para ver a resposta'}
                    </p>
                </div>
            </div>

            {/* Answer buttons - Agora sempre visíveis após o primeiro clique */}
            {studyFlashcards.length > 0 && (
                <div className="flex space-x-4">
                    <button
                        onClick={() => handleAnswer(false)}
                        className="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors duration-200 text-lg font-medium"
                    >
                        Errei
                    </button>
                    <button
                        onClick={() => handleAnswer(true)}
                        className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors duration-200 text-lg font-medium"
                    >
                        Acertei
                    </button>
                </div>
            )}
        </div>
    );
};