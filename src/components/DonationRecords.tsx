import { Download, Calendar, IndianRupee, Trash2 } from 'lucide-react';
import { Donation, CertificateConfig } from '../types';
import { generateCertificate } from '../utils/pdfGenerator';

interface DonationRecordsProps {
  donations: Donation[];
  config: CertificateConfig;
  onDelete: (id: string) => void; // Pass the delete handler from App
}

export const DonationRecords = ({ donations, config, onDelete }: DonationRecordsProps) => {
  const handleDownload = (donation: Donation) => {
    const pdf = generateCertificate(
      donation.donor_name,
      donation.amount,
      donation.donation_date,
      config
    );
    pdf.save(
      `Certificate_${donation.donor_name.replace(/\s+/g, '_')}_${donation.donation_date}.pdf`
    );
  };

  if (donations.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Past Donation Records</h2>
        <div className="text-center py-12 text-gray-500">
          <p>No donation records yet. Create your first certificate above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Past Donation Records</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Donor Name</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Created</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation) => (
              <tr
                key={donation.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-4 text-gray-800 font-medium">{donation.donor_name}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-1 text-gray-800">
                    <IndianRupee className="w-4 h-4" />
                    <span>{donation.amount.toLocaleString('en-IN')}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(donation.donation_date).toLocaleDateString('en-IN')}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-gray-600 text-sm">
                  {new Date(donation.created_at).toLocaleString('en-IN')}
                </td>
                <td className="py-4 px-4 text-center flex justify-center gap-2">
                  {/* Download button */}
                  <button
                    onClick={() => handleDownload(donation)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors shadow-sm hover:shadow-md"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>

                  {/* Delete button with confirmation */}
                  <button
                    onClick={() => {
                      const confirmDelete = window.confirm(
                        'Are you sure you want to delete this donation record? This action cannot be undone.'
                      );
                      if (confirmDelete) onDelete(donation.id);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors shadow-sm hover:shadow-md"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>Total Records: {donations.length}</span>
          <span>
            Total Amount: ₹
            {donations.reduce((sum, d) => sum + d.amount, 0).toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  );
};
