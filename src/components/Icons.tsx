import React from 'react';
import {
  Truck,
  Package,
  Warehouse,
  Key,
  Globe,
  Zap,
  Award,
  Shield,
  Cpu,
  Leaf,
  Calendar,
  MapPin,
  User,
  Clock,
  Phone,
  Mail,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Check,
  Menu,
  X,
  Star,
  CheckCircle,
  TrendingUp,
  AlertCircle,
  Info,
  FileText,
  Search,
  Navigation,
  ExternalLink,
  ShieldCheck,
  Lock,
  Building
} from 'lucide-react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  className?: string;
  size?: number | string;
}

export const LucideIcon: React.FC<IconProps> = ({ name, className = '', size = 24, ...props }) => {
  const iconMap: Record<string, React.ComponentType<any>> = {
    Truck,
    Package,
    Warehouse,
    Key,
    Globe,
    Zap,
    Award,
    Shield,
    Cpu,
    Leaf,
    Calendar,
    MapPin,
    User,
    Clock,
    Phone,
    Mail,
    ArrowRight,
    ChevronRight,
    ChevronDown,
    Check,
    Menu,
    X,
    Star,
    CheckCircle,
    TrendingUp,
    AlertCircle,
    Info,
    FileText,
    Search,
    Navigation,
    ExternalLink,
    ShieldCheck,
    Lock,
    Building
  };

  const IconComponent = iconMap[name] || HelpCircleFallback;

  return <IconComponent className={className} size={size} {...props} />;
};

const HelpCircleFallback: React.FC<any> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
