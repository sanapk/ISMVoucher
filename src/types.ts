export interface Donation {
  id: string;
  donor_name: string;
  amount: number;
  donation_date: string;
  created_at: string;
  certificate_generated: boolean;
}

export interface CertificateConfig {
  organizationName: string;
  organizationLogo?: string;
  signatureName: string;
  primaryColor: string;
  secondaryColor: string;
}
