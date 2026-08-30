import type { Metadata } from 'next';
import ReportFlow from './ReportFlow';

export const metadata: Metadata = {
  title: 'Report Crime',
  description:
    'File a cyber crime complaint on the National Cyber Crime Reporting Portal — women and children related crime, financial fraud or other cyber crime.',
};

export default function ReportCrimePage() {
  return <ReportFlow />;
}
