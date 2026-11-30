import { DM_Mono, Poppins } from "next/font/google";

export const poppins = Poppins({
    subsets: ['latin'],
    weight: ['300', '500', '700']
});

export const dmMono = DM_Mono({
    subsets: ['latin'],
    weight: ['400', '500'],
    variable: '--font-dm-mono',
});
