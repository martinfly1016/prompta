import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { mergeGuideDates } from './guide-merge'

describe('mergeGuideDates', () => {
  it('keeps DB-only guides and adds static guides missing from the DB list', () => {
    const dbDate = new Date('2026-01-02T00:00:00.000Z')
    const merged = mergeGuideDates(
      [{ slug: 'db-only-guide', updatedAt: dbDate }],
      [{ slug: 'static-guide' }],
    )
    const slugs = merged.map(row => row.slug).sort()
    assert.deepEqual(slugs, ['db-only-guide', 'static-guide'])
    const dbRow = merged.find(row => row.slug === 'db-only-guide')
    assert.equal(dbRow?.updatedAt.toISOString(), dbDate.toISOString())
  })

  it('lets a DB date win when the same slug exists in static guides', () => {
    const dbDate = new Date('2026-03-04T00:00:00.000Z')
    const merged = mergeGuideDates(
      [{ slug: 'shared-guide', updatedAt: dbDate }],
      [{ slug: 'shared-guide' }],
    )
    assert.equal(merged.length, 1)
    assert.equal(merged[0]?.updatedAt.toISOString(), dbDate.toISOString())
  })
})
