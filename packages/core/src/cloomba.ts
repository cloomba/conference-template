// What a reader of the Cloomba API works out for itself. The API answers what the app
// shows on the same screen and names things by slug, username or hash, so the two things a
// site needs on top are here, pure and framework-free.

// A credit — a speaker, a host, a sponsor — or a session's speaker, as the API sends it.
// @cloomba/client's `Credit` and `SessionSpeaker` are structural supersets.
export interface WireCredit {
    name: string | null
    image_url: string | null
    user: { username: string; display_name: string | null; avatar: { url: string } | null } | null
}

// The name and photo a visitor sees. An organizer lists a person either by typing them in
// or by linking their Cloomba account; a linked credit may have no name or photo of its own,
// and then they are the account's. Pages read one shape whichever way it was done.
export const withAccount = <T extends WireCredit>(credit: T): T & { username: string | null } => ({
    ...credit,
    name: credit.name ?? credit.user?.display_name ?? null,
    image_url: credit.image_url ?? credit.user?.avatar?.url ?? null,
    username: credit.user?.username ?? null,
})

// The slice of an event `withoutApproximatePin` needs.
export interface WirePlace {
    exact_location: boolean
    location: { lat?: number | null; lng?: number | null }
}

// On an event whose organizer hides the exact location, the API gives a reader who is not a
// guest approximate coordinates, and says so with `exact_location: false`. A site must not
// publish an approximate pin as the venue (a map link, structured data), so they are dropped.
export const withoutApproximatePin = <T extends WirePlace>(event: T): T =>
    event.exact_location ? event : { ...event, location: { ...event.location, lat: null, lng: null } }

// An event's own page on Cloomba. `origin` is the site's Cloomba origin (`api.embed_origin`).
export const eventPageUrl = (origin: string, slug: string): string => `${origin}/e/${encodeURIComponent(slug)}`

// The page of a community's call for papers.
export const openCallUrl = (origin: string, communitySlug: string, ref: string): string =>
    `${origin}/c/${encodeURIComponent(communitySlug)}/cfp/${encodeURIComponent(ref)}`
