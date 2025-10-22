
import React from 'react';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { SaveIcon } from './icons/SaveIcon';
import { BoldIcon } from './icons/BoldIcon';
import { ItalicIcon } from './icons/ItalicIcon';
import { UnderlineIcon } from './icons/UnderlineIcon';
import { ListOrderedIcon } from './icons/ListOrderedIcon';
import { ListUnorderedIcon } from './icons/ListUnorderedIcon';
import { ImageIcon } from './icons/ImageIcon';
import { LinkIcon } from './icons/LinkIcon';
import { UnlinkIcon } from './icons/UnlinkIcon';
import { MicIcon } from './icons/MicIcon';


interface ToolbarProps {
  onFormat: (command: string, value?: string) => void;
  onBack: () => void;
  onSave: () => void;
  onImageUpload: () => void;
  onAddLink: () => void;
  onVoiceInput: () => void;
  isListening: boolean;
}

const ToolbarButton: React.FC<{ onClick?: () => void; children: React.ReactNode; tooltip: string; isActive?: boolean, className?: string }> = ({ onClick, children, tooltip, isActive, className }) => (
    <button
        onMouseDown={e => {
            e.preventDefault(); // This is the key fix to prevent editor focus loss
            if (onClick) onClick();
        }}
        className={`relative group p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isActive ? 'bg-gray-200 dark:bg-gray-600' : ''} ${className}`}
    >
        {children}
        <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {tooltip}
        </span>
    </button>
);

const Toolbar: React.FC<ToolbarProps> = ({ onFormat, onBack, onSave, onImageUpload, onAddLink, onVoiceInput, isListening }) => {
  const fonts = ["Arial", "Verdana", "Georgia", "Times New Roman", "Courier New"];

  return (
    <header className="bg-white dark:bg-gray-700 shadow-md p-2 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto flex items-center flex-wrap gap-x-2">
        <ToolbarButton onClick={onBack} tooltip="Back">
          <ArrowLeftIcon />
        </ToolbarButton>
        <ToolbarButton onClick={onSave} tooltip="Save">
          <SaveIcon />
        </ToolbarButton>

        <div className="h-6 w-px bg-gray-300 dark:bg-gray-500 mx-2"></div>
        
        <select 
            onChange={(e) => onFormat('fontName', e.target.value)} 
            className="p-1.5 border-gray-300 rounded-md bg-transparent dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Select font"
        >
            {fonts.map(font => <option key={font} value={font}>{font}</option>)}
        </select>
        
        <div className="h-6 w-px bg-gray-300 dark:bg-gray-500 mx-2"></div>

        <ToolbarButton onClick={() => onFormat('bold')} tooltip="Bold (Ctrl+B)">
          <BoldIcon />
        </ToolbarButton>
        <ToolbarButton onClick={() => onFormat('italic')} tooltip="Italic (Ctrl+I)">
          <ItalicIcon />
        </ToolbarButton>
        <ToolbarButton onClick={() => onFormat('underline')} tooltip="Underline (Ctrl+U)">
          <UnderlineIcon />
        </ToolbarButton>

        <div className="relative group p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600">
            <input type="color" className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" onChange={(e) => onFormat('foreColor', e.target.value)} aria-label="Text color"/>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" stroke="currentColor" fill="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v16a1 1 0 01-1 1H7zM9 18h6" stroke="none" /></svg>
            <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Text Color</span>
        </div>
         <div className="relative group p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600">
            <input type="color" className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" onChange={(e) => onFormat('backColor', e.target.value)} aria-label="Highlight color"/>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>
            <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Highlight Color</span>
        </div>
        
        <div className="h-6 w-px bg-gray-300 dark:bg-gray-500 mx-2"></div>

        <ToolbarButton onClick={() => onFormat('insertUnorderedList')} tooltip="Bulleted list">
          <ListUnorderedIcon />
        </ToolbarButton>
        <ToolbarButton onClick={() => onFormat('insertOrderedList')} tooltip="Numbered list">
          <ListOrderedIcon />
        </ToolbarButton>
        
        <div className="h-6 w-px bg-gray-300 dark:bg-gray-500 mx-2"></div>

        <ToolbarButton onClick={onAddLink} tooltip="Insert Link">
          <LinkIcon />
        </ToolbarButton>
         <ToolbarButton onClick={() => onFormat('unlink')} tooltip="Remove Link">
          <UnlinkIcon />
        </ToolbarButton>
        <ToolbarButton onClick={onImageUpload} tooltip="Insert Image">
          <ImageIcon />
        </ToolbarButton>
        <ToolbarButton onClick={onVoiceInput} tooltip="Voice Typing" isActive={isListening} className={isListening ? 'text-red-500' : ''}>
            <MicIcon />
        </ToolbarButton>
      </div>
    </header>
  );
};

export default Toolbar;