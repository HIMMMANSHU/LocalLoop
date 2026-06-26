import type { SVGProps } from "react";

function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

export function HomeIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M3 10.8 12 3l9 7.8v9.1a1.1 1.1 0 0 1-1.1 1.1H4.1A1.1 1.1 0 0 1 3 19.9z" /><path d="M9 21v-7h6v7" /></Icon>;
}

export function PinIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><circle cx="12" cy="11" r="3" /><path d="M20 11c0 5-8 10-8 10S4 16 4 11a8 8 0 1 1 16 0Z" /></Icon>;
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>;
}

export function GroupsIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></Icon>;
}

export function WrenchIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M14.7 6.3a4 4 0 0 0-5-5l2.1 2.1-8.4 8.4-2.1-2.1a4 4 0 0 0 5 5l8.4-8.4Z" /><path d="m13 11 8 8-2 2-8-8" /></Icon>;
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></Icon>;
}

export function MessageIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /></Icon>;
}

export function BookmarkIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M6 3h12v18l-6-4-6 4z" /></Icon>;
}

export function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="m9 18 6-6-6-6" /></Icon>;
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="m5 12 4 4L19 6" /></Icon>;
}

export function LockIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></Icon>;
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>;
}

export function UserIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Icon>;
}

export function LogoutIcon(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M10 17l5-5-5-5M15 12H3" /><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" /></Icon>;
}
