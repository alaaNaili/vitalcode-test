import UserCard from '@/components/UserCard';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <UserCard 
        name="Alaa Naili" 
        email="alaanaili.pro@gmail.com" 
      />
    </main>
  );
}