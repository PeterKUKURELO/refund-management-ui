import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

interface NavbarProps {
  onCreateRefund?: () => void;
  showBackButton?: boolean;
}

export function Navbar({ onCreateRefund, showBackButton }: NavbarProps) {
  return (
    <nav className="bg-[#14141A] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {showBackButton && (
              <Link
                to="/"
                className="flex items-center gap-2 text-[#A0A0B0] hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
            )}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#17C3A5] rounded-lg flex items-center justify-center">
                <span className="text-[#0B0B0F] font-bold text-lg">J</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-white">Joinnus</h1>
                <p className="text-xs text-[#A0A0B0]">Refund Management</p>
              </div>
            </div>
          </div>
          
          {onCreateRefund && (
            <button
              onClick={onCreateRefund}
              className="
                px-4 py-2 bg-[#17C3A5] text-[#0B0B0F] rounded-lg
                font-medium transition-all hover:bg-[#15B497]
                hover:shadow-lg hover:shadow-[#17C3A5]/20
                active:scale-95
              "
            >
              Create Refund
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
