import Link from 'next/link';
import NavLinks from './NavLinks';
import { auth, signOut } from '@/auth';
import { LogIn, LogOut } from 'lucide-react';

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-bold">Emmanuel Ndogo</div>
        
        <nav className="flex items-center gap-6">
          <NavLinks />
          
          {/* Desktop Auth Button */}
          <div className="hidden md:block">
            {session?.user ? (
              <form action={async () => {
                'use server';
                await signOut({ redirectTo: '/' });
              }}>
                <button className="flex items-center gap-2 bg-red-500 text-white px-4 py-1.5 rounded-md font-bold hover:bg-red-600 transition">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 bg-yellow-400 text-blue-900 px-4 py-1.5 rounded-md font-bold hover:bg-yellow-300 transition"
              >
                <LogIn className="w-4 h-4" /> Sign In
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}