'use client';

import React, { useState } from 'react';
import { useFlashcardStore } from '../stores/flashcardStore';
import toast from 'react-hot-toast';

interface ListManagerProps {
    setActiveTab: (tab: 'manage' | 'study' | 'cards') => void;
}

export const ListManager: React.FC<ListManagerProps> = ({ setActiveTab }) => {
    const [newListName, setNewListName] = useState('');
    const [editingListId, setEditingListId] = useState<string | null>(null);
    const [editingName, setEditingName] = useState('');

    const { lists, currentListId, createList, updateList, deleteList, setCurrentList, flashcards } = useFlashcardStore();

    const handleCreateList = () => {
        if (newListName.trim()) {
            createList(newListName.trim());
            setNewListName('');
            toast.success('Lista criada com sucesso!');
        } else {
            toast.error('Digite um nome para a lista');
        }
    };

    const startEditing = (list: any) => {
        setEditingListId(list.id);
        setEditingName(list.name);
    };

    const saveEdit = () => {
        if (editingListId && editingName.trim()) {
            updateList(editingListId, editingName.trim());
            setEditingListId(null);
            setEditingName('');
            toast.success('Lista atualizada com sucesso!');
        }
    };

    const cancelEdit = () => {
        setEditingListId(null);
        setEditingName('');
    };

    const handleSetCurrentList = (listId: string) => {
        setCurrentList(listId);
    };

    const handleNavigateToFlashcards = (listId: string) => {
        handleSetCurrentList(listId);
        setActiveTab('cards');
    };

    const handleNavigateToStudy = (listId: string) => {
        handleSetCurrentList(listId);
        setActiveTab('study');
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors duration-200">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Gerenciar Listas</h2>

            {/* Create new list */}
            <div className="flex gap-2 mb-6">
                <input
                    type="text"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="Nome da nova lista"
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    onKeyPress={(e) => e.key === 'Enter' && handleCreateList()}
                />
                <button
                    onClick={handleCreateList}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                >
                    Criar Lista
                </button>
            </div>

            {/* Lists */}
            <div className="space-y-3">
                {lists.map((list) => (
                    <div
                        key={list.id}
                        onClick={() => handleSetCurrentList(list.id)}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-md transition-colors duration-200 cursor-pointer ${currentListId === list.id
                                ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20'
                                : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                            }`}
                    >
                        <div className="flex items-center justify-between sm:justify-start sm:space-x-3 flex-1 mb-2 sm:mb-0">
                            {/* Botões Editar e Excluir à esquerda */}
                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        startEditing(list);
                                    }}
                                    className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600 transition-colors duration-200"
                                >
                                    Renomear
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        deleteList(list.id);
                                    }}
                                    className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors duration-200"
                                >
                                    Excluir
                                </button>
                            </div>

                            {/* Nome da lista e informações */}
                            <div className="flex items-center space-x-4 flex-1 justify-end sm:justify-start">
                                {editingListId === list.id ? (
                                    <input
                                        type="text"
                                        value={editingName}
                                        onChange={(e) => setEditingName(e.target.value)}
                                        onClick={(e) => e.stopPropagation()}
                                        className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                                        onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                                    />
                                ) : (
                                    <>
                                        <span className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">{list.name}</span>
                                        <span className="text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-600 px-2 py-1 rounded">
                                            {flashcards.filter(card => card.listId === list.id).length} termos
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Botões Flashcards e Estudar - empilhados em mobile */}
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                            {editingListId === list.id ? (
                                <>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            saveEdit();
                                        }}
                                        className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors duration-200"
                                    >
                                        Salvar
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            cancelEdit();
                                        }}
                                        className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors duration-200"
                                    >
                                        Cancelar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleNavigateToFlashcards(list.id);
                                        }}
                                        className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors duration-200"
                                    >
                                        Editar
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleNavigateToStudy(list.id);
                                        }}
                                        className="px-3 py-1 bg-purple-500 text-white text-sm rounded hover:bg-purple-600 transition-colors duration-200"
                                    >
                                        Estudar
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                ))}

                {lists.length === 0 && (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                        Nenhuma lista criada. Crie sua primeira lista acima!
                    </p>
                )}
            </div>
        </div>
    );
};