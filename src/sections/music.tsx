import type { JSX } from 'react';

import ReleaseCarousel from '@/components/release-carousel';
import { API_URL } from '@/lib/api';
import type { Release } from '@/types/all';

import './_scss/music.scss';

async function getReleases(): Promise<Release[]> {
    try {
        const response = await fetch(API_URL + '/releases', {
            next: { revalidate: 300 },
        });

        if (!response.ok) {
            throw new Error('Releases endpoint returned ' + response.status);
        }

        const releases: unknown = await response.json();

        return Array.isArray(releases) ? releases : [];
    } catch (error) {
        console.error('Failed to load releases', error);

        return [];
    }
}

export default async function Music(): Promise<JSX.Element> {
    const releases = await getReleases();

    return (
        <section id="music">
            <ReleaseCarousel releases={releases} />
        </section>
    );
}
