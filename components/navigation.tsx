'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navigation() {
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-500 text-sm"
            >
              {t('nav.payment')}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-500 text-sm"
            >
              {t('nav.verify')}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-500 text-sm"
            >
              {t('nav.feedback')}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-blue-500 text-sm flex items-center gap-1"
                >
                  {t('nav.apply')}
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>For NOC Issued Vehicle</DropdownMenuItem>
                <DropdownMenuItem>For Temporary Registered Issued Vehicle</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-blue-500 text-sm flex items-center gap-1"
                >
                  {t('nav.admin')}
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Appointment Login</DropdownMenuItem>
                <DropdownMenuItem>HelpDesk Login</DropdownMenuItem>
                <DropdownMenuItem>RTO Login for configuration</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-white hover:bg-blue-500 text-sm justify-start"
            >
              {t('nav.payment')}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-white hover:bg-blue-500 text-sm justify-start"
            >
              {t('nav.verify')}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-white hover:bg-blue-500 text-sm justify-start"
            >
              {t('nav.feedback')}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-white hover:bg-blue-500 text-sm justify-start"
            >
              {t('nav.apply')}
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
