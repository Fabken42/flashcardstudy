export interface Flashcard {
  id: string;
  front: string;
  back: string;
  status: 0 | 1 | 2 | 3;
  listId: string;
}

export interface FlashcardList {
  id: string;
  name: string;
  createdAt: Date;
}

export interface FlashcardStore {
  lists: FlashcardList[];
  flashcards: Flashcard[];
  currentListId: string | null;
  
  // List actions
  createList: (name: string) => void;
  updateList: (id: string, name: string) => void;
  deleteList: (id: string) => void;
  setCurrentList: (id: string) => void;
  
  // Flashcard actions
  addFlashcard: (front: string, back: string) => void;
  updateFlashcard: (id: string, front: string, back: string) => void;
  deleteFlashcard: (id: string) => void;
  answerFlashcard: (id: string, correct: boolean) => void;
  
  // Local storage
  loadFromLocalStorage: () => void;
  saveToLocalStorage: () => void;
}