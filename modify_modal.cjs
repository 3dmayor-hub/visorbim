const fs = require('fs');
const path = require('path');

const srcPath = 'G:/Mi unidad/2026/curso app con IA/APPS EDRU/APPS EDRU/src/App.tsx';
const destPath = 'G:/Mi unidad/2026/curso app con IA/bim-4d-viewer/src/components/NomenclatureModal.tsx';

let content = fs.readFileSync(srcPath, 'utf8');

// Replace "export default function App()" with "export function NomenclatureModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {"
content = content.replace('export default function App() {', 'export function NomenclatureModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {\n  if (!isOpen) return null;');

// Add 'X' to lucide-react imports if not there
content = content.replace('import { \n  Trash2,', 'import { \n  X,\n  Trash2,');
if (!content.includes('import { X,')) {
    content = content.replace('import {', 'import { X,');
}

// Replace min-h-screen container with Modal container
content = content.replace('<div className="min-h-screen bg-[#f7f8fa] text-slate-900 font-sans pb-12">', 
`<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm overflow-y-auto p-4">
      <div className="bg-[#f7f8fa] w-full max-w-[1400px] min-h-[80vh] max-h-[95vh] rounded-2xl shadow-2xl relative overflow-y-auto edru-naming-app animate-in fade-in zoom-in-95 duration-200 text-slate-900 font-sans pb-12">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors z-10 shadow-sm"
        >
          <X className="w-6 h-6" />
        </button>`);

// Close the new modal div at the end
const lastDivIndex = content.lastIndexOf('</div>');
content = content.substring(0, lastDivIndex) + '      </div>\n    </div>\n  );\n}';

// Write to NomenclatureModal.tsx
fs.writeFileSync(destPath, content);
console.log('Modified modal successfully written to', destPath);
