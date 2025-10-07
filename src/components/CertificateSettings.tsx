import { Settings } from 'lucide-react';
import { CertificateConfig } from '../types';

interface CertificateSettingsProps {
  config: CertificateConfig;
  onConfigChange: (config: CertificateConfig) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const CertificateSettings = ({ config, onConfigChange, isOpen, onToggle }: CertificateSettingsProps) => {
  const handleChange = (field: keyof CertificateConfig, value: string) => {
    onConfigChange({ ...config, [field]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Settings className="w-6 h-6 text-gray-600" />
          <h2 className="text-xl font-bold text-gray-800">Certificate Settings</h2>
        </div>
        <span className="text-gray-400">{isOpen ? '▼' : '▶'}</span>
      </button>

      {isOpen && (
        <div className="p-6 pt-0 space-y-4 border-t border-gray-100">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Organization Name
            </label>
            <input
              type="text"
              value={config.organizationName}
              onChange={(e) => handleChange('organizationName', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="Your Organization Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Signature Name
            </label>
            <input
              type="text"
              value={config.signatureName}
              onChange={(e) => handleChange('signatureName', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="Authorized Person Name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.primaryColor}
                  onChange={(e) => handleChange('primaryColor', e.target.value)}
                  className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={config.primaryColor}
                  onChange={(e) => handleChange('primaryColor', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="#000000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secondary Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.secondaryColor}
                  onChange={(e) => handleChange('secondaryColor', e.target.value)}
                  className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={config.secondaryColor}
                  onChange={(e) => handleChange('secondaryColor', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="#666666"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
            <p className="font-medium mb-1">Preview:</p>
            <p>These settings will be applied to all generated certificates.</p>
          </div>
        </div>
      )}
    </div>
  );
};
