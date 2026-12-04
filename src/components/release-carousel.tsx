'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'react-feather';

import TracksClient from '@/components/tracks-client';
import type { Release } from '@/types/all';

type Props = {
    releases: Release[];
};

export default function ReleaseCarousel({ releases }: Props) {
    const [releaseIndex, setReleaseIndex] = useState(0);
    const release = releases[releaseIndex] ?? releases[0];
    const canNavigate = releases.length > 1;

    function moveRelease(offset: number) {
        setReleaseIndex((index) => (index + offset + releases.length) % releases.length);
    }

    return (
        <article className="release-carousel" aria-label="Music releases" aria-roledescription="carousel">
            <div className="release-heading">
                {canNavigate && (
                    <button
                        type="button"
                        className="release-chevron release-chevron--previous"
                        aria-label="Previous release"
                        onClick={() => moveRelease(-1)}
                    >
                        <ChevronLeft aria-hidden="true" />
                    </button>
                )}
                <h2 aria-live="polite">{release?.title ?? 'Music'}</h2>
                {canNavigate && (
                    <button
                        type="button"
                        className="release-chevron release-chevron--next"
                        aria-label="Next release"
                        onClick={() => moveRelease(1)}
                    >
                        <ChevronRight aria-hidden="true" />
                    </button>
                )}
            </div>

            {release?.cover && (
                <Image src={release.cover} alt="" width={320} height={320} className="cover" unoptimized />
            )}

            <p>
                {release?.description && <>{release.description}{' '}</>}
            </p>

            {release && release.tracks?.length > 0 && (
                <TracksClient
                    key={release.id}
                    section={release}
                    showTitle={false}
                    scrollable={release.tracks.length > 10}
                />
            )}
        </article>
    );
}
