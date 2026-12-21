import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 40 42"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
        >
            <path
                d="M20 3.5 6.5 9.2v10.1c0 8.4 5.6 16.1 13.5 18.7 7.9-2.6 13.5-10.3 13.5-18.7V9.2L20 3.5Z"
                fill="currentColor"
                opacity="0.18"
            />
            <path
                d="M20 3.5 6.5 9.2v10.1c0 8.4 5.6 16.1 13.5 18.7 7.9-2.6 13.5-10.3 13.5-18.7V9.2L20 3.5Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
            />
            <path
                d="M20 27.4s-6.2-3.7-6.2-8c0-2.2 1.7-3.8 3.7-3.8 1.2 0 2.2.6 2.5 1.5.3-.9 1.3-1.5 2.5-1.5 2 0 3.7 1.6 3.7 3.8 0 4.3-6.2 8-6.2 8Z"
                fill="currentColor"
            />
        </svg>
    );
}
