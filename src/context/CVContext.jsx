import { createContext, useContext, useReducer, useEffect, useRef } from 'react';

const CVContext = createContext();

const initialState = {
  currentCV: null,
  cvList: [],
  currentStep: 0,
  selectedTemplate: 'template1',
};

function cvReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_CV':
      return { ...state, currentCV: action.payload };
    case 'UPDATE_CV_DATA':
      return {
        ...state,
        currentCV: { ...state.currentCV, ...action.payload },
      };
    case 'SAVE_CV':
      const updatedList = [...state.cvList];
      const existingIndex = updatedList.findIndex(cv => cv.id === action.payload.id);
      if (existingIndex >= 0) {
        updatedList[existingIndex] = action.payload;
      } else {
        updatedList.push(action.payload);
      }
      return { ...state, cvList: updatedList };
    case 'DELETE_CV':
      return {
        ...state,
        cvList: state.cvList.filter(cv => cv.id !== action.payload),
      };
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'SELECT_TEMPLATE':
      return { ...state, selectedTemplate: action.payload };
    case 'LOAD_CVS':
      return { ...state, cvList: action.payload };
    default:
      return state;
  }
}

export function CVProvider({ children }) {
  const [state, dispatch] = useReducer(cvReducer, initialState);
  const isFirstRender = useRef(true);

  // Load CVs from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('cvin_cvs');
    if (stored) {
      try {
        const cvs = JSON.parse(stored);
        if (Array.isArray(cvs)) {
          dispatch({ type: 'LOAD_CVS', payload: cvs });
        }
      } catch (error) {
        console.error('Error loading CVs:', error);
      }
    }
  }, []);

  // Save CVs to localStorage whenever cvList changes (but not on first render)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (state.cvList.length > 0) {
      localStorage.setItem('cvin_cvs', JSON.stringify(state.cvList));
    }
  }, [state.cvList]);

  return (
    <CVContext.Provider value={{ state, dispatch }}>
      {children}
    </CVContext.Provider>
  );
}

export function useCV() {
  const context = useContext(CVContext);
  if (!context) {
    throw new Error('useCV must be used within CVProvider');
  }
  return context;
}
