import { create } from 'zustand';
import { Flashcard, FlashcardList, FlashcardStore } from '../types/flashcard';
import toast from 'react-hot-toast';

export const useFlashcardStore = create<FlashcardStore>((set, get) => ({
  lists: [],
  flashcards: [],
  currentListId: null,

  createList: (name: string) => {
    const { lists, saveToLocalStorage } = get();
    
    if (lists.length >= 10) {
      toast.error('Limite máximo de 10 listas atingido!');
      return;
    }

    const newList: FlashcardList = {
      id: Date.now().toString(),
      name,
      createdAt: new Date(),
    };

    set((state) => ({
      lists: [...state.lists, newList],
      currentListId: newList.id,
    }));
    
    saveToLocalStorage();
  },

  updateList: (id: string, name: string) => {
    const { saveToLocalStorage } = get();
    
    set((state) => ({
      lists: state.lists.map(list =>
        list.id === id ? { ...list, name } : list
      ),
    }));
    
    saveToLocalStorage();
  },

  deleteList: (id: string) => {
    if(!window.confirm('Tem certeza que deseja excluir esta lista e todos os seus flashcards?')) {
      return;
    }
    const { flashcards, saveToLocalStorage } = get();
    
    set((state) => ({
      lists: state.lists.filter(list => list.id !== id),
      flashcards: flashcards.filter(card => card.listId !== id),
      currentListId: state.currentListId === id ? null : state.currentListId,
    }));
    
    saveToLocalStorage();
    toast.success('Lista excluída com sucesso!');
  },

  setCurrentList: (id: string) => {
    set({ currentListId: id });
  },

  addFlashcard: (front: string, back: string) => {
    const { flashcards, currentListId, saveToLocalStorage } = get();
    
    if (!currentListId) {
      toast.error('Selecione uma lista primeiro!');
      return;
    }

    const currentListFlashcards = flashcards.filter(card => card.listId === currentListId);
    if (currentListFlashcards.length >= 200) {
      toast.error('Limite máximo de 200 flashcards por lista atingido!');
      return;
    }

    const newFlashcard: Flashcard = {
      id: Date.now().toString(),
      front,
      back,
      status: 0,
      listId: currentListId,
    };

    set((state) => ({
      flashcards: [...state.flashcards, newFlashcard],
    }));
    
    saveToLocalStorage();
  },

  updateFlashcard: (id: string, front: string, back: string) => {
    const { saveToLocalStorage } = get();
    
    set((state) => ({
      flashcards: state.flashcards.map(card =>
        card.id === id ? { ...card, front, back } : card
      ),
    }));
    
    saveToLocalStorage();
  },

  deleteFlashcard: (id: string) => {
    const { saveToLocalStorage } = get();
    
    set((state) => ({
      flashcards: state.flashcards.filter(card => card.id !== id),
    }));
    
    saveToLocalStorage();
  },

  answerFlashcard: (id: string, correct: boolean) => {
    const { saveToLocalStorage } = get();
    
    set((state) => ({
      flashcards: state.flashcards.map(card => {
        if (card.id === id) {
          if (correct) {
            const newStatus = Math.min(card.status + 1, 3) as 0 | 1 | 2 | 3;
            return { ...card, status: newStatus };
          }
        }
        return card;
      }),
    }));
    
    // Remove flashcards with status 3
    setTimeout(() => {
      const { flashcards } = get();
      const updatedFlashcards = flashcards.filter(card => 
        !(card.id === id && card.status === 3 && correct)
      );
      
      if (updatedFlashcards.length !== flashcards.length) {
        set({ flashcards: updatedFlashcards });
        saveToLocalStorage();
      }
    }, 0);
  },

  loadFromLocalStorage: () => {
    if (typeof window === 'undefined') return;

    try {
      const storedLists = localStorage.getItem('flashcard-lists');
      const storedFlashcards = localStorage.getItem('flashcards');

      if (storedLists) {
        const lists = JSON.parse(storedLists).map((list: any) => ({
          ...list,
          createdAt: new Date(list.createdAt),
        }));
        set({ lists });
      }

      if (storedFlashcards) {
        set({ flashcards: JSON.parse(storedFlashcards) });
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  },

  saveToLocalStorage: () => {
    if (typeof window === 'undefined') return;

    const { lists, flashcards } = get();
    localStorage.setItem('flashcard-lists', JSON.stringify(lists));
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
  },
}));