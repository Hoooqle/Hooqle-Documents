import React, { useState, useRef, useEffect, useCallback } from 'react';
import Toolbar from './Toolbar';

interface DocSummary {
  id: string;
  title: string;
  createdAt: string;
}

interface Document extends DocSummary {
  content: string;
}

interface EditorProps {
  documentId: string;
  onBack: () => void;
}

const Editor: React.FC<EditorProps> = ({ documentId, onBack }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<Document | null>(null);
  const [isContentLoaded, setIsContentLoaded] = useState(false); // Flag to control initial content set
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null); // Using any for SpeechRecognition
  const savedSelectionRef = useRef<Range | null>(null);

  const saveSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      savedSelectionRef.current = selection.getRangeAt(0);
    }
  };

  const restoreSelection = () => {
    if (savedSelectionRef.current) {
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(savedSelectionRef.current);
    }
  };

  useEffect(() => {
    setDoc(null);
    setIsContentLoaded(false);
    
    if (documentId === 'new') {
      const newDoc: Document = {
        id: `doc_${Date.now()}`,
        title: 'Untitled Document',
        content: '<h1>Untitled Document</h1><p>Start writing here...</p>',
        createdAt: new Date().toISOString(),
      };
      setDoc(newDoc);
    } else {
      const savedDocContent = localStorage.getItem(documentId);
      if (savedDocContent) {
        try {
          const loadedDoc: Document = JSON.parse(savedDocContent);
          setDoc(loadedDoc);
        } catch (e) {
          alert('Failed to load document.');
          onBack();
        }
      } else {
        alert('Document not found!');
        onBack();
      }
    }
  }, [documentId, onBack]);

  useEffect(() => {
    if (doc && editorRef.current && !isContentLoaded) {
      editorRef.current.innerHTML = doc.content;
      setIsContentLoaded(true);
    }
  }, [doc, isContentLoaded]);
  
  const handleFormat = (command: string, value?: string) => {
    restoreSelection();
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  };

  const handleSave = () => {
    if (editorRef.current && doc) {
      const titleElement = editorRef.current.querySelector('h1');
      const title = titleElement ? titleElement.innerText.trim() : 'Untitled Document';
      
      const updatedDoc: Document = { ...doc, content: editorRef.current.innerHTML, title };
      
      localStorage.setItem(doc.id, JSON.stringify(updatedDoc));

      const docsListStr = localStorage.getItem('hooqle-docs');
      let docsList: DocSummary[] = docsListStr ? JSON.parse(docsListStr) : [];
      const docIndex = docsList.findIndex(d => d.id === doc.id);

      const docSummary: DocSummary = { id: doc.id, title: updatedDoc.title, createdAt: doc.createdAt };

      if (docIndex > -1) {
        docsList[docIndex] = docSummary;
      } else {
        docsList.push(docSummary);
      }
      localStorage.setItem('hooqle-docs', JSON.stringify(docsList));
      alert('Document saved!');
    }
  };
  
  const handleImageUpload = () => {
    const url = prompt('Enter image URL:');
    if (url) {
      handleFormat('insertImage', url);
    }
  };

  const handleAddLink = () => {
    const url = prompt('Enter link URL:');
    if (url) {
      handleFormat('createLink', url);
    }
  };

  const handleVoiceInput = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }

    if (!recognitionRef.current) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    const finalTranscript = event.results[i][0].transcript.trim() + ' ';
                    document.execCommand('insertText', false, finalTranscript);
                }
            }
        };
        
        recognition.onerror = (event: any) => {
            console.error('Speech recognition error', event);
            if (event.error !== 'no-speech' && event.error !== 'aborted') {
              setIsListening(false);
            }
        };

        recognition.onend = () => {
            setIsListening(false);
        };
        
        recognitionRef.current = recognition;
    }

    if (isListening) {
        recognitionRef.current.stop();
        setIsListening(false);
    } else {
        recognitionRef.current.start();
        setIsListening(true);
    }
  }, [isListening]);

  if (!doc) {
    return <div className="text-center p-8 text-gray-500 dark:text-gray-400 animate-pulse">Loading document...</div>;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900">
      <Toolbar
        onFormat={handleFormat}
        onBack={onBack}
        onSave={handleSave}
        onImageUpload={handleImageUpload}
        onAddLink={handleAddLink}
        onVoiceInput={handleVoiceInput}
        isListening={isListening}
      />
      <main className="flex-grow overflow-auto p-4 md:p-8">
        <div
          ref={editorRef}
          contentEditable
          className="max-w-4xl mx-auto p-8 md:p-12 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 outline-none min-h-full shadow-lg rounded-md"
          suppressContentEditableWarning={true}
          onBlur={saveSelection}
        />
      </main>
    </div>
  );
};

export default Editor;