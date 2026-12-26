/**
 * Optional music tracks (maps to logical `MusicTrack` table in 05_DATABASE_SCHEMA.md).
 * Kept empty until approved audio files are supplied.
 * Audio must NEVER autoplay.
 *
 * Expected shape:
 * {
 *   track_id: 'track-01',
 *   title: 'Celebration Track Title',
 *   audio_url: '/audio/track-01.mp3',
 *   display_order: 1,
 *   is_active: true,
 * }
 */
export const musicTracks = [];
