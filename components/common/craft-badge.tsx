'use client'

interface CraftBadgeProps {
    children: React.ReactNode; /* The content to display inside the badge */
    variant?: 'default' | 'primary' | 'secondary'; /* The variant of the badge */
}

export default function CraftBadge( { children, variant = 'default' }: CraftBadgeProps) {

    const variantClasses = {
        default: 'bg-gray-200 text-gray-800',
        primary: 'bg-primary text-white',
        secondary: 'bg-secondary text-white',
    }

    return (
        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${variantClasses[variant]}`}>
            {children}
        </span>
    )

}