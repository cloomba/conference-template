import { describe, expect, it } from 'vitest'

import { eventPageUrl, openCallUrl, withAccount, withoutApproximatePin } from '../src/cloomba'

describe('withAccount', () => {
    it('keeps a typed-in credit as it is', () => {
        const credit = { hash: 'a', name: 'Robin Otter', image_url: 'https://cdn.example.com/robin.jpg', user: null }
        expect(withAccount(credit)).toEqual({ ...credit, username: null })
    })

    it('takes the name and photo of the linked account when the credit has none of its own', () => {
        const credit = {
            hash: 'b',
            name: null,
            image_url: null,
            user: {
                username: 'wren',
                display_name: 'Wren Finch',
                avatar: { url: 'https://cdn.example.com/wren.jpg' },
            },
        }
        expect(withAccount(credit)).toMatchObject({
            name: 'Wren Finch',
            image_url: 'https://cdn.example.com/wren.jpg',
            username: 'wren',
        })
    })

    it('prefers what the organizer typed over the account', () => {
        const credit = {
            name: 'W. Finch',
            image_url: null,
            user: { username: 'wren', display_name: 'Wren Finch', avatar: null },
        }
        expect(withAccount(credit)).toMatchObject({ name: 'W. Finch', image_url: null, username: 'wren' })
    })
})

describe('withoutApproximatePin', () => {
    const place = { name: null, city: 'Košice', lat: 48.72, lng: 21.26 }

    it('keeps the coordinates of a venue the event shows', () => {
        const event = { exact_location: true, location: place }
        expect(withoutApproximatePin(event)).toBe(event)
    })

    it('drops the coordinates of a hidden venue: they are approximate', () => {
        expect(withoutApproximatePin({ exact_location: false, location: place }).location).toEqual({
            name: null,
            city: 'Košice',
            lat: null,
            lng: null,
        })
    })
})

describe('links to Cloomba', () => {
    it('builds the event page and the call for papers page', () => {
        expect(eventPageUrl('https://cloomba.com', 'fauna-forum')).toBe('https://cloomba.com/e/fauna-forum')
        expect(openCallUrl('https://cloomba.com', 'fauna', 'c1')).toBe('https://cloomba.com/c/fauna/cfp/c1')
    })
})
