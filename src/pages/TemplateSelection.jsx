import { useNavigate } from 'react-router-dom';
import { useCV } from '../context/CVContext';
import Card from '../components/common/Card';

const templates = [
  { 
    id: 'template1', 
    name: 'Classic', 
    isPremium: false, 
    description: 'Template profesional klasik dengan accent biru',
    preview: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="white"/>
        <rect x="8" y="8" width="104" height="20" fill="#4A90E2"/>
        <rect x="8" y="35" width="25" height="4" fill="#333"/>
        <rect x="8" y="43" width="40" height="2" fill="#666"/>
        <rect x="8" y="50" width="30" height="2" fill="#666"/>
        <rect x="8" y="58" width="104" height="1" fill="#ddd"/>
        <rect x="8" y="65" width="18" height="3" fill="#4A90E2"/>
        <rect x="8" y="72" width="70" height="2" fill="#666"/>
        <rect x="8" y="80" width="50" height="2" fill="#666"/>
        <rect x="8" y="88" width="104" height="1" fill="#ddd"/>
        <rect x="8" y="95" width="18" height="3" fill="#4A90E2"/>
        <rect x="8" y="102" width="60" height="2" fill="#666"/>
      </svg>
    )
  },
  { 
    id: 'template2', 
    name: 'Modern Sidebar', 
    isPremium: false, 
    description: 'Template modern dengan sidebar gelap',
    preview: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="white"/>
        <rect x="0" y="0" width="35" height="160" fill="#2d3748"/>
        <rect x="45" y="15" width="25" height="25" rx="12.5" fill="#4A90E2"/>
        <rect x="45" y="50" width="55" height="5" fill="#2d3748"/>
        <rect x="45" y="60" width="40" height="3" fill="#666"/>
        <rect x="45" y="70" width="50" height="1" fill="#e5e5e5"/>
        <rect x="45" y="80" width="12" height="3" fill="#4A90E2"/>
        <rect x="45" y="88" width="45" height="2" fill="#999"/>
        <rect x="45" y="95" width="35" height="2" fill="#999"/>
        <rect x="45" y="105" width="50" height="1" fill="#e5e5e5"/>
        <rect x="45" y="115" width="12" height="3" fill="#4A90E2"/>
        <rect x="45" y="123" width="40" height="2" fill="#999"/>
      </svg>
    )
  },
  { 
    id: 'template3', 
    name: 'Creative', 
    isPremium: false, 
    description: 'Template kreatif warna gradient',
    preview: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="white"/>
        <rect x="0" y="0" width="120" height="45" fill="url(#grad3)"/>
        <circle cx="60" cy="22" r="12" fill="white"/>
        <defs>
          <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6"/>
            <stop offset="100%" stopColor="#EC4899"/>
          </linearGradient>
        </defs>
        <rect x="10" y="55" width="100" height="3" fill="#8B5CF6"/>
        <rect x="10" y="65" width="70" height="2" fill="#666"/>
        <rect x="10" y="72" width="50" height="2" fill="#666"/>
        <rect x="10" y="85" width="100" height="3" fill="#EC4899"/>
        <rect x="10" y="95" width="40" height="2" fill="#666"/>
        <rect x="10" y="102" width="60" height="2" fill="#666"/>
      </svg>
    )
  },
  { 
    id: 'template4', 
    name: 'Executive', 
    isPremium: false, 
    description: 'Template eksekutif gelap elegan',
    preview: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="#1a1a2e"/>
        <rect x="0" y="0" width="120" height="50" fill="#16213e"/>
        <circle cx="60" cy="25" r="12" fill="#e5e5e5"/>
        <rect x="35" y="55" width="50" height="2" fill="#c9a227"/>
        <rect x="10" y="65" width="100" height="1" fill="#333"/>
        <rect x="10" y="75" width="10" height="3" fill="#c9a227"/>
        <rect x="10" y="83" width="60" height="2" fill="#888"/>
        <rect x="10" y="90" width="50" height="2" fill="#888"/>
        <rect x="10" y="100" width="100" height="1" fill="#333"/>
        <rect x="10" y="110" width="10" height="3" fill="#c9a227"/>
        <rect x="10" y="118" width="40" height="2" fill="#888"/>
      </svg>
    )
  },
  { 
    id: 'template5', 
    name: 'Minimalist', 
    isPremium: false, 
    description: 'Template minimalis bersih',
    preview: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="white"/>
        <rect x="20" y="15" width="80" height="4" fill="#333"/>
        <rect x="35" y="25" width="50" height="2" fill="#666"/>
        <rect x="45" y="32" width="30" height="1" fill="#999"/>
        <rect x="30" y="50" width="60" height="1" fill="#e5e5e5"/>
        <rect x="30" y="60" width="15" height="2" fill="#333"/>
        <rect x="30" y="66" width="40" height="1" fill="#999"/>
        <rect x="30" y="75" width="50" height="1" fill="#666"/>
        <rect x="30" y="85" width="60" height="1" fill="#e5e5e5"/>
        <rect x="30" y="95" width="15" height="2" fill="#333"/>
        <rect x="30" y="101" width="40" height="1" fill="#999"/>
        <rect x="30" y="110" width="50" height="1" fill="#666"/>
      </svg>
    )
  },
  { 
    id: 'template6', 
    name: 'Elegant', 
    isPremium: false, 
    description: 'Template elegan dengan accent emas',
    preview: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="#fffbeb"/>
        <rect x="0" y="0" width="25" height="160" fill="#f59e0b"/>
        <rect x="35" y="20" width="50" height="3" fill="#333"/>
        <rect x="35" y="28" width="40" height="2" fill="#666"/>
        <rect x="35" y="35" width="30" height="1" fill="#999"/>
        <rect x="35" y="50" width="70" height="1" fill="#e5e5e5"/>
        <rect x="35" y="60" width="12" height="2" fill="#f59e0b"/>
        <rect x="35" y="66" width="50" height="1" fill="#999"/>
        <rect x="35" y="80" width="50" height="1" fill="#e5e5e5"/>
        <rect x="35" y="90" width="12" height="2" fill="#f59e0b"/>
        <rect x="35" y="96" width="40" height="1" fill="#999"/>
      </svg>
    )
  },
  { 
    id: 'template7', 
    name: 'Fresh', 
    isPremium: false, 
    description: 'Template segar warna hijau',
    preview: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="white"/>
        <rect x="0" y="0" width="120" height="40" fill="#10b981"/>
        <circle cx="60" cy="20" r="12" fill="rgba(255,255,255,0.3)"/>
        <rect x="20" y="50" width="80" height="3" fill="#10b981"/>
        <rect x="20" y="60" width="60" height="2" fill="#666"/>
        <rect x="20" y="68" width="40" height="2" fill="#666"/>
        <rect x="20" y="80" width="80" height="1" fill="#e5e5e5"/>
        <rect x="20" y="90" width="15" height="2" fill="#10b981"/>
        <rect x="20" y="96" width="50" height="1" fill="#999"/>
        <rect x="20" y="105" width="50" height="1" fill="#e5e5e5"/>
        <rect x="20" y="115" width="15" height="2" fill="#10b981"/>
        <rect x="20" y="121" width="40" height="1" fill="#999"/>
      </svg>
    )
  },
  { 
    id: 'template8', 
    name: 'Clean', 
    isPremium: false, 
    description: 'Template bersih dan modern',
    preview: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="#f8fafc"/>
        <rect x="0" y="0" width="120" height="25" fill="#1e293b"/>
        <rect x="15" y="35" width="90" height="3" fill="#1e293b"/>
        <rect x="15" y="45" width="50" height="2" fill="#64748b"/>
        <rect x="15" y="55" width="70" height="1" fill="#e2e8f0"/>
        <rect x="15" y="65" width="15" height="2" fill="#1e293b"/>
        <rect x="15" y="72" width="60" height="1" fill="#94a3b8"/>
        <rect x="15" y="80" width="40" height="1" fill="#94a3b8"/>
        <rect x="15" y="88" width="90" height="1" fill="#e2e8f0"/>
        <rect x="15" y="98" width="15" height="2" fill="#1e293b"/>
        <rect x="15" y="105" width="50" height="1" fill="#94a3b8"/>
        <rect x="15" y="113" width="60" height="1" fill="#94a3b8"/>
      </svg>
    )
  },
];

export default function TemplateSelection() {
  const navigate = useNavigate();
  const { dispatch } = useCV();

  const handleSelectTemplate = (templateId) => {
    dispatch({ type: 'SELECT_TEMPLATE', payload: templateId });
    navigate('/preview');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pilih Template CV</h1>
          <p className="text-gray-600">Pilih template yang lo mau</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {templates.map((template) => (
            <Card
              key={template.id}
              onClick={() => handleSelectTemplate(template.id)}
              className="cursor-pointer hover:scale-105 transition-transform p-3"
            >
              <div className="aspect-[3/4] bg-white rounded mb-3 flex items-center justify-center border border-gray-200 shadow-sm overflow-hidden">
                {template.preview}
              </div>
              <div className="mb-1">
                <h3 className="font-semibold text-gray-900">{template.name}</h3>
              </div>
              <p className="text-gray-500 text-xs">{template.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}