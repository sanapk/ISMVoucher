import { useState, useEffect } from 'react';
import { DonationForm } from './components/DonationForm';
import { DonationRecords } from './components/DonationRecords';
import { CertificateSettings } from './components/CertificateSettings';
import { Donation, CertificateConfig } from './types';
import { generateCertificate } from './utils/pdfGenerator';

const DEFAULT_CONFIG: CertificateConfig = {
  organizationName: 'Your Organization',
  signatureName: 'Authorized Person',
  primaryColor: '#059669',
  secondaryColor: '#10b981',
};

function App() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [config, setConfig] = useState<CertificateConfig>(DEFAULT_CONFIG);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Load saved donations and config from localStorage
  useEffect(() => {
    const savedDonations = localStorage.getItem('donations');
    const savedConfig = localStorage.getItem('certificateConfig');

    if (savedDonations) setDonations(JSON.parse(savedDonations));
    if (savedConfig) setConfig(JSON.parse(savedConfig));
  }, []);

  // Update config
  const handleConfigChange = (newConfig: CertificateConfig) => {
    setConfig(newConfig);
    localStorage.setItem('certificateConfig', JSON.stringify(newConfig));
  };

  // Handle new donation submission
  const handleDonationSubmit = async (
    donationData: Omit<Donation, 'id' | 'created_at' | 'certificate_generated'>
  ) => {
    const newDonation: Donation = {
      id: crypto.randomUUID(),
      ...donationData,
      created_at: new Date().toISOString(),
      certificate_generated: true,
    };

    try {
      // Generate PDF certificate immediately
      const pdf = await generateCertificate(
        newDonation.donor_name,
        newDonation.amount,
        newDonation.donation_date,
        config
      );
      pdf.save(
        `Certificate_${newDonation.donor_name.replace(/\s+/g, '_')}_${newDonation.donation_date}.pdf`
      );

      // Update donations state and localStorage
      const updatedDonations = [newDonation, ...donations];
      setDonations(updatedDonations);
      localStorage.setItem('donations', JSON.stringify(updatedDonations));
    } catch (error) {
      console.error('Failed to generate certificate:', error);
      alert('Error generating certificate. Check console for details.');
    }
  };

  // Handle delete donation
  const handleDeleteDonation = (id: string) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this donation record? This action cannot be undone.'
    );
    if (!confirmDelete) return;

    const updatedDonations = donations.filter((d) => d.id !== id);
    setDonations(updatedDonations);
    localStorage.setItem('donations', JSON.stringify(updatedDonations));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Donation Certificate Generator</h1>
          <p className="text-gray-600 text-lg">Generate professional donation certificates instantly</p>
        </header>

        {/* Donation Form & Certificate Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <DonationForm onSubmit={handleDonationSubmit} />
          <CertificateSettings
            config={config}
            onConfigChange={handleConfigChange}
            isOpen={settingsOpen}
            onToggle={() => setSettingsOpen(!settingsOpen)}
          />
        </div>

        {/* Donation Records */}
        <DonationRecords
          donations={donations}
          config={config}
          onDelete={handleDeleteDonation}
        />
      </div>
    </div>
  );
}

export default App;



