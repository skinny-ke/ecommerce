// frontend/src/components/layout/Navbar.tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { UserRole } from '@prisma/client'; // Import UserRole from Prisma Client

export const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const role = localStorage.getItem('userRole') as UserRole | null;
    setIsLoggedIn(!!token);
    setUserRole(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userRole');
    setIsLoggedIn(false);
    setUserRole(null);
    router.push('/login');
  };

  return (
    <nav className="bg-dark text-light p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center flex-wrap">
        <Link href="/" className="text-2xl font-bold text-primary hover:text-emerald-300 transition-colors">
          Murimi-Wholesalers
        </Link>

        <div className="flex items-center space-x-4">
          <Link href="/products" className="hover:text-primary transition-colors">
            Products
          </Link>
          {userRole === UserRole.CUSTOMER && (
            <Link href="/cart" className="hover:text-primary transition-colors">
              Cart
            </Link>
          )}
          {userRole === UserRole.SUPPLIER && (
            <Link href="/supplier/dashboard" className="hover:text-primary transition-colors">
              Supplier Portal
            </Link>
          )}
          {userRole === UserRole.EMPLOYEE && (
            <Link href="/employee/pos" className="hover:text-primary transition-colors">
              POS
            </Link>
          )}
          {userRole === UserRole.ADMIN && (
            <Link href="/admin/dashboard" className="hover:text-primary transition-colors">
              Admin Dashboard
            </Link>
          )}

          {isLoggedIn ? (
            <>
              <Link href="/profile" className="hover:text-primary transition-colors">
                Profile
              </Link>
              <Button onClick={handleLogout} variant="destructive">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" passHref>
                <Button variant="outline" className="text-light border-light hover:bg-light hover:text-dark">
                  Login
                </Button>
              </Link>
              <Link href="/register" passHref>
                <Button>
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
