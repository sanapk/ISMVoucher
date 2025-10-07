import { useState } from 'react';
import { FileText } from 'lucide-react';
import { Donation } from '../types';

interface DonationFormProps {
  onSubmit: (donation: Omit<Donation, 'id' | 'created_at' | 'certificate_generated'>) => void;
}

export const DonationForm = ({ onSubmit }: DonationFormProps) => {
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState('');
  const [donationDate, setDonationDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!donorName.trim() || !amount || parseFloat(amount) <= 0) {
      alert('Please fill all fields correctly');
      return;
    }

    onSubmit({
      donor_name: donorName.trim(),
      amount: parseFloat(amount),
      donation_date: donationDate,
    });

    setDonorName('');
    setAmount('');
    setDonationDate(new Date().toISOString().split('T')[0]);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-8 h-8 text-emerald-600" />
        <h2 className="text-2xl font-bold text-gray-800">Generate Donation Certificate</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="donorName" className="block text-sm font-medium text-gray-700 mb-2">
            Donor's Full Name *
          </label>
          <input
            type="text"
            id="donorName"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="Enter donor's full name"
            required
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
            Donation Amount (₹) *
          </label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="Enter amount in rupees"
            min="1"
            step="0.01"
            required
          />
        </div>

        <div>
          <label htmlFor="donationDate" className="block text-sm font-medium text-gray-700 mb-2">
            Date of Donation *
          </label>
          <input
            type="date"
            id="donationDate"
            value={donationDate}
            onChange={(e) => setDonationDate(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
        >
          Generate Certificate
        </button>
      </form>
    </div>
  );
};
