import EditDoctorForm from '../components/EditDoctorForm';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditDoctorPage({ params }: PageProps) {
  const { id: rawId } = await params;
  const id = rawId?.trim();
  
  console.log('Server component doctor ID:', id);
  console.log('Raw ID:', JSON.stringify(rawId));
  console.log('ID length:', id?.length);
  
  if (!id) {
    return <div className="text-red-600">Invalid doctor ID</div>;
  }
  
  return <EditDoctorForm doctorId={id} />;
}